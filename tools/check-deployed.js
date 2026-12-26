#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const args = process.argv.slice(2);
const baseUrlRaw = args.find(a => !a.startsWith('--'));
if (!baseUrlRaw) {
  console.error('Usage: node tools/check-deployed.js <base-url> [--local-folder <path>]');
  process.exit(1);
}
const baseUrl = baseUrlRaw.replace(/\/+$/, '');
const localIdx = args.indexOf('--local-folder');
const publicDir = localIdx !== -1 && args[localIdx + 1]
  ? path.resolve(args[localIdx + 1], 'public')
  : path.join(__dirname, '..', 'public');

const PROD_ORIGIN = 'https://www.calculatorship.in';
const CONCURRENCY = 4;
const TIMEOUT_MS = 15000;

async function fetchWithTimeout(url, opts = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { redirect: 'manual', signal: controller.signal, ...opts });
  } finally {
    clearTimeout(timer);
  }
}

async function mapConcurrent(items, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, worker));
  return results;
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function main() {
  const results = [];
  const add = (name, ok, detail = '') => results.push({ name, ok, detail });

  // Quick 401 Deployment Protection check
  const homeRes = await fetchWithTimeout(baseUrl + '/');
  if (homeRes.status === 401) {
    console.error('401 Unauthorized: Target has Vercel Deployment Protection enabled.');
    console.error('Use a protection bypass token or test manually in a logged-in browser.');
    process.exit(2);
  }

  // 1. Sitemap URLs
  const sitemapXml = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  const prodUrls = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  const samplePages = new Set(['/', '/emi-calculator', '/about']);
  const sampleAssets = new Set();

  await mapConcurrent(prodUrls, async (prodUrl) => {
    const u = new URL(prodUrl);
    const target = baseUrl + u.pathname;
    try {
      const res = await fetchWithTimeout(target);
      const ct = res.headers.get('content-type') || '';
      const xRobots = res.headers.get('x-robots-tag') || '';
      const html = await res.text();
      const titles = (html.match(/<title\b[^>]*>/gi) || []).length;
      const h1s = (html.match(/<h1\b[^>]*>/gi) || []).length;
      const canM = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
      const noindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);
      const ok = res.status === 200 && ct.includes('text/html') && titles === 1 && h1s === 1 && canM && canM[1] === prodUrl && !noindex && !/noindex/i.test(xRobots);
      add(`Page ${u.pathname}`, ok, `status=${res.status} title=${titles} h1=${h1s} canonical=${canM ? canM[1] === prodUrl : 'missing'}`);

      if (samplePages.has(u.pathname)) {
        for (const m of html.matchAll(/<(?:script|link)[^>]+(?:src|href)=["'](\/[^"']+)["']/gi)) {
          sampleAssets.add(m[1]);
        }
        const hasAd = html.includes('ca-pub-7598871729388798');
        const hasGa = html.includes('G-0C93Q0VBQP');
        add(`Snippets ${u.pathname}`, hasAd && hasGa, `AdSense=${hasAd} GA4=${hasGa}`);
      }
    } catch (err) {
      add(`Page ${u.pathname}`, false, err.message);
    }
  });

  // 2. Redirects & 404
  for (const p of ['/sip', '/sip.html', '/index.html']) {
    try {
      const res = await fetchWithTimeout(baseUrl + p);
      const loc = res.headers.get('location') || '';
      const isRedir = res.status === 301 || res.status === 308;
      add(`Redirect ${p}`, isRedir || res.status === 200, `status=${res.status}${loc ? ' -> ' + loc : ' (local server)'}`);
    } catch (err) {
      add(`Redirect ${p}`, false, err.message);
    }
  }

  try {
    const res404 = await fetchWithTimeout(baseUrl + '/this-page-does-not-exist-xyz');
    const html404 = await res404.text();
    const hasNoindex = /noindex/i.test(html404);
    const hasAd = html404.includes('ca-pub-7598871729388798');
    add('Custom 404', res404.status === 404 && hasNoindex && !hasAd, `status=${res404.status} noindex=${hasNoindex} noAdSense=${!hasAd}`);
  } catch (err) {
    add('Custom 404', false, err.message);
  }

  // 3. Special files
  const localAds = fs.readFileSync(path.join(publicDir, 'ads.txt'));
  const indexNowFile = fs.readdirSync(publicDir).find(f => /^[a-f0-9]{16,}\.txt$/i.test(f));
  const specials = [
    { path: '/robots.txt', check: (r, b) => r.status === 200 && b.toString('utf8').includes('Sitemap:') },
    { path: '/sitemap.xml', check: (r, b) => r.status === 200 && b.toString('utf8').includes('<urlset') },
    { path: '/llms.txt', check: (r) => r.status === 200 },
    { path: '/ads.txt', check: (r, b) => r.status === 200 && sha256(b) === sha256(localAds) },
    { path: '/favicon.svg', check: (r) => r.status === 200 },
    { path: '/site.webmanifest', check: (r) => r.status === 200 },
    { path: '/og-image.jpg', check: (r) => r.status === 200 && (r.headers.get('content-type') || '').startsWith('image/') }
  ];
  if (indexNowFile) specials.push({ path: '/' + indexNowFile, check: (r) => r.status === 200 });

  for (const s of specials) {
    try {
      const res = await fetchWithTimeout(baseUrl + s.path);
      const buf = Buffer.from(await res.arrayBuffer());
      add(`File ${s.path}`, s.check(res, buf), `status=${res.status}`);
    } catch (err) {
      add(`File ${s.path}`, false, err.message);
    }
  }

  // 4. Forbidden paths must 404
  const forbidden = ['/tools/', '/docs/', '/tests/', '/src/partials/header.html', '/_workspace/', '/AGENTS.md', '/GEMINI.md', '/debug.log', '/package.json', '/vercel.json', '/.git/config', '/README.md'];
  await mapConcurrent(forbidden, async (p) => {
    try {
      const res = await fetchWithTimeout(baseUrl + p);
      add(`Blocked ${p}`, res.status === 404, `status=${res.status}`);
    } catch (err) {
      add(`Blocked ${p}`, false, err.message);
    }
  });

  // 5. Sample assets
  await mapConcurrent(Array.from(sampleAssets), async (p) => {
    try {
      const res = await fetchWithTimeout(baseUrl + p);
      add(`Asset ${p}`, res.status === 200, `status=${res.status}`);
    } catch (err) {
      add(`Asset ${p}`, false, err.message);
    }
  });

  // Report
  const failed = results.filter(r => !r.ok);
  for (const r of results) {
    console.log(`${r.ok ? 'PASS' : 'FAIL'} | ${r.name} | ${r.detail}`);
  }
  console.log(`\nSummary: ${results.length - failed.length}/${results.length} passed, ${failed.length} failed.`);
  if (failed.length > 0) process.exit(1);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
