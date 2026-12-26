// check-site.js — Validates HTML, SEO, snippets, assets, and sitemap consistency in public/
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OLD_DIR = path.join(ROOT, '_workspace', 'old-site');
const errors = [];
const warnings = [];

const htmlFiles = fs.readdirSync(PUBLIC_DIR).filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html').sort();
const sitemapXml = fs.existsSync(path.join(PUBLIC_DIR, 'sitemap.xml'))
  ? fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8')
  : '';

for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(PUBLIC_DIR, f), 'utf8');
  if (!/<html[^>]*lang=["']en-IN["']/i.test(html)) errors.push(`${f}: missing lang="en-IN"`);
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${f}: missing <title>`);
  if (!/<meta[^>]*name=["']description["'][^>]*>/i.test(html)) errors.push(`${f}: missing meta description`);
  if (!/<meta[^>]*name=["']viewport["'][^>]*>/i.test(html)) errors.push(`${f}: missing viewport`);
  const canMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  if (!canMatch) errors.push(`${f}: missing canonical`);
  else {
    if (!canMatch[1].startsWith('https://www.calculatorship.in')) errors.push(`${f}: canonical not on https://www.calculatorship.in`);
    if (canMatch[1].endsWith('.html')) errors.push(`${f}: canonical ends in .html`);
  }
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) errors.push(`${f}: expected 1 <h1>, found ${h1Count}`);
  if (!/property=["']og:title["']/i.test(html)) errors.push(`${f}: missing og:title`);
  if (!/name=["']twitter:card["']/i.test(html)) errors.push(`${f}: missing twitter:card`);
  if (!html.includes('G-0C93Q0VBQP')) errors.push(`${f}: missing GA4 snippet`);
  if (!html.includes('wI-yq01MPBD-S1JZtupXa2CAdSvWceD5Kv0FvPJFDM8')) errors.push(`${f}: missing GSC verification`);
  if (html.includes('TODO:')) warnings.push(`${f}: contains TODO:`);

  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${f}: invalid JSON-LD (${e.message})`); }
  }

  for (const m of html.matchAll(/(?:href|src)=["'](\/[^"'#?]+)["']/gi)) {
    const p = m[1];
    const target = p === '/' ? path.join(PUBLIC_DIR, 'index.html') : path.join(PUBLIC_DIR, p);
    const exists = fs.existsSync(target) || fs.existsSync(target + '.html');
    if (!exists) errors.push(`${f}: broken internal path ${p}`);
  }

  const isNoindex = /<meta[^>]*name=["']robots["'][^>]*noindex/i.test(html);
  if (!isNoindex && f !== '404.html' && canMatch && !sitemapXml.includes(`<loc>${canMatch[1]}</loc>`)) {
    errors.push(`${f}: indexable page missing from sitemap.xml`);
  }
}

const adsPath = path.join(PUBLIC_DIR, 'ads.txt');
const cfgPath = path.join(__dirname, 'site.config.json');
if (!fs.existsSync(adsPath)) errors.push('Missing public/ads.txt');
else {
  const adsContent = fs.readFileSync(adsPath, 'utf8').trim();
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  const pubId = String(cfg.adsenseClient || '').replace(/^ca-/, '');
  const expectedLine = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0`;
  if (!pubId || !adsContent.includes(expectedLine)) {
    errors.push(`public/ads.txt does not contain expected AdSense record for ${pubId}`);
  }
}

const robotsTxt = fs.existsSync(path.join(PUBLIC_DIR, 'robots.txt')) ? fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8') : '';
if (!robotsTxt.includes('Sitemap: https://www.calculatorship.in/sitemap.xml')) errors.push('robots.txt missing Sitemap line');

const requiredAssets = ['c41c09e2f8a44b199d7a3c5e81f2d6b4.txt', 'favicon.ico', 'favicon.svg', 'logo.svg', 'og-image.jpg', 'site.webmanifest', 'llms.txt'];
for (const a of requiredAssets) {
  if (!fs.existsSync(path.join(PUBLIC_DIR, a))) errors.push(`Missing required asset: public/${a}`);
}

for (const w of warnings) process.stdout.write(`WARN: ${w}\n`);
if (errors.length > 0) {
  for (const e of errors) process.stderr.write(`ERROR: ${e}\n`);
  process.exit(1);
}
process.stdout.write(`check-site: OK (${htmlFiles.length} HTML files, ${warnings.length} warning(s))\n`);
