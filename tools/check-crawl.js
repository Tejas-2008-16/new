/* check-crawl.js — Zero-dependency robots.txt, sitemap.xml, ads.txt & IndexNow checker */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const errors = [];

const robots = fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8');
if (!/Sitemap:\s*https:\/\/www\.calculatorship\.in\/sitemap\.xml/i.test(robots)) {
  errors.push('robots.txt missing Sitemap: https://www.calculatorship.in/sitemap.xml');
}

const sitemap = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
if (sitemap.includes('/404')) errors.push('sitemap.xml must not include /404');

const adsPublic = fs.readFileSync(path.join(PUBLIC_DIR, 'ads.txt'));
const adsOld = fs.readFileSync(path.join(ROOT, '_workspace', 'old-site', 'ads.txt'));
if (!adsPublic.equals(adsOld)) errors.push('public/ads.txt differs from _workspace/old-site/ads.txt');

if (!fs.existsSync(path.join(PUBLIC_DIR, 'c41c09e2f8a44b199d7a3c5e81f2d6b4.txt'))) {
  errors.push('Missing IndexNow key file c41c09e2f8a44b199d7a3c5e81f2d6b4.txt');
}

if (errors.length > 0) {
  console.error('Crawl check failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}

console.log('check-crawl: robots.txt, sitemap.xml, ads.txt, and IndexNow key file passed.');
