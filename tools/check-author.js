#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const PUB = path.join(ROOT, 'public');

const CALC_PAGES = fs.readdirSync(PUB)
  .filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html')
  .filter((f) => f.includes('-calculator') || f === 'lumpsum.html');

const errors = [];

// 1. Author photos
for (const [file, maxBytes] of [['assets/img/author.jpg', 150 * 1024], ['assets/img/author-400.jpg', 60 * 1024]]) {
  const p = path.join(PUB, file);
  if (!fs.existsSync(p)) errors.push(`Missing ${file}`);
  else if (fs.statSync(p).size > maxBytes) errors.push(`${file} exceeds ${maxBytes} bytes`);
}

// 2. The about page names the creator and carries the portrait
const aboutPath = path.join(PUB, 'about.html');
if (!fs.existsSync(aboutPath)) {
  errors.push('Missing public/about.html');
} else {
  const aHtml = fs.readFileSync(aboutPath, 'utf8');
  if (!aHtml.includes('Tejas Waghmare')) errors.push('about.html does not name the creator');
  if (!aHtml.includes('alt="Portrait of Tejas Waghmare')) errors.push('about.html missing portrait alt text');
}

// 3. sitemap.xml and sitemap.html list the about page
const smXml = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
if (!smXml.includes('https://www.calculatorship.in/about')) errors.push('sitemap.xml missing /about');
const smHtml = fs.readFileSync(path.join(PUB, 'sitemap.html'), 'utf8');
if (!smHtml.includes('href="/about"')) errors.push('sitemap.html missing /about');

// 4. Calculator pages: byline + author box + no "we / our team / our company / editorial team / our experts"
for (const f of CALC_PAGES) {
  const html = fs.readFileSync(path.join(PUB, f), 'utf8');
  if (!html.includes('class="byline-strip"')) errors.push(`${f} missing byline-strip`);
  if (!html.includes('class="author-box"')) errors.push(`${f} missing author-box`);
}

// 5. Forbidden company/plural phrases in <main> of all public HTML
const allHtml = fs.readdirSync(PUB).filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html');
const badRe = /\b(our team|our company|editorial team|our experts)\b/i;
for (const f of allHtml) {
  const html = fs.readFileSync(path.join(PUB, f), 'utf8');
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  if (m && badRe.test(m[0])) {
    errors.push(`${f} contains forbidden company/team phrasing`);
  }
}

if (errors.length) {
  console.error('check-author FAILED:\n' + errors.map(e => '- ' + e).join('\n'));
  process.exit(1);
}
console.log(`check-author: OK (${allHtml.length} HTML files, ${CALC_PAGES.length} calculator pages verified).`);
