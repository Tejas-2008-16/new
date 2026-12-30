#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const checkOnly = process.argv.includes('--check');

const CALC_PAGES = [
  'index.html',
  'lumpsum.html',
  'cagr-calculator.html',
  'compound-interest-calculator.html',
  'simple-interest-calculator.html',
  'inflation-calculator.html',
  'emi-calculator.html',
  'fd-calculator.html',
  'scss-calculator.html',
  'ssy-calculator.html',
  'epf-calculator.html',
  'nps-calculator.html',
  'income-tax-calculator.html',
  'advance-tax-calculator.html',
  'hra-calculator.html',
  'in-hand-salary-calculator.html',
  'gratuity-calculator.html',
  'gst-calculator.html'
];

const BEGIN_MARKER = '<!-- BEGIN generated: default result -->';
const END_MARKER = '<!-- END generated -->';

if (checkOnly) {
  let failed = 0;
  for (const file of CALC_PAGES) {
    const html = fs.readFileSync(path.join(PUBLIC_DIR, file), 'utf8');
    const bIdx = html.indexOf(BEGIN_MARKER);
    const eIdx = html.indexOf(END_MARKER, bIdx);
    if (bIdx === -1 || eIdx === -1) {
      console.error(`FAIL: ${file} missing pre-rendered default result markers.`);
      failed++;
      continue;
    }
    const inner = html.slice(bIdx + BEGIN_MARKER.length, eIdx).trim();
    if (!inner || inner.length < 20) {
      console.error(`FAIL: ${file} has empty pre-rendered default result.`);
      failed++;
    }
  }
  if (failed > 0) process.exit(1);
  console.log(`prerender-defaults --check: ${CALC_PAGES.length} calculator pages passed.`);
  process.exit(0);
}

// Generate mode: uses Playwright from _workspace/browser-test
const { chromium } = require(path.join(ROOT, '_workspace', 'browser-test', 'node_modules', 'playwright'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let filePath = path.join(PUBLIC_DIR, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        if (fs.existsSync(filePath + '.html')) filePath += '.html';
        else { res.writeHead(404); res.end('Not found'); return; }
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

(async () => {
  const { server, port } = await startServer();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let updated = 0;

  try {
    for (const file of CALC_PAGES) {
      await page.goto(`http://127.0.0.1:${port}/${file}`, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => {
        const el = document.getElementById('calc-results');
        return el && el.innerHTML.trim().length > 0;
      }, { timeout: 10000 });
      const rendered = await page.evaluate(() => document.getElementById('calc-results').innerHTML);

      const fullPath = path.join(PUBLIC_DIR, file);
      let html = fs.readFileSync(fullPath, 'utf8');
      const block = `${BEGIN_MARKER}${rendered}${END_MARKER}`;
      const existingRe = /<div id="calc-results"([^>]*)>[\s\S]*?<\/div>/i;
      // Match the exact #calc-results container (which may contain nested divs if already pre-rendered)
      const markerRe = new RegExp(`${BEGIN_MARKER}[\\s\\S]*?${END_MARKER}`);
      if (markerRe.test(html)) {
        html = html.replace(markerRe, block);
      } else {
        html = html.replace(/<div id="calc-results"([^>]*)><\/div>/i, `<div id="calc-results"$1>${block}</div>`);
      }
      fs.writeFileSync(fullPath, html, 'utf8');
      updated++;
      console.log(`Pre-rendered: ${file}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
  console.log(`Done: ${updated}/${CALC_PAGES.length} calculator pages pre-rendered.`);
})();
