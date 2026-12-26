/* generate-sitemap.js — Generates public/sitemap.xml from indexable HTML canonicals */
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');
const checkOnly = process.argv.includes('--check');

const htmlFiles = fs.readdirSync(PUBLIC_DIR).filter(f => f.endsWith('.html')).sort();
const entries = [];

for (const file of htmlFiles) {
  if (file === '404.html') continue;
  const fullPath = path.join(PUBLIC_DIR, file);
  const content = fs.readFileSync(fullPath, 'utf8');
  if (/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(content)) continue;

  const canM = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canM) continue;
  const mtime = fs.statSync(fullPath).mtime.toISOString().slice(0, 10);
  entries.push({ loc: canM[1], lastmod: mtime });
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(e => `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n  </url>`),
  '</urlset>',
  ''
].join('\n');

if (checkOnly) {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('sitemap.xml is missing. Run: node tools/generate-sitemap.js');
    process.exit(1);
  }
  const existing = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const existingLocs = Array.from(existing.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]).sort();
  const expectedLocs = entries.map(e => e.loc).sort();
  if (JSON.stringify(existingLocs) !== JSON.stringify(expectedLocs)) {
    console.error('sitemap.xml URL set is out of date. Run: node tools/generate-sitemap.js');
    process.exit(1);
  }
  console.log(`generate-sitemap --check: ${entries.length} URLs up to date.`);
} else {
  fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
  console.log(`Generated sitemap.xml with ${entries.length} URLs.`);
}
