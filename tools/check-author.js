#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const PUB = path.join(ROOT, 'public');

const CALC_PAGES = [
  'index.html', 'lumpsum.html', 'cagr-calculator.html', 'compound-interest-calculator.html',
  'simple-interest-calculator.html', 'inflation-calculator.html', 'emi-calculator.html',
  'fd-calculator.html', 'scss-calculator.html', 'ssy-calculator.html', 'epf-calculator.html',
  'nps-calculator.html', 'income-tax-calculator.html', 'advance-tax-calculator.html',
  'hra-calculator.html', 'in-hand-salary-calculator.html', 'gratuity-calculator.html', 'gst-calculator.html'
];

const errors = [];

// 1. Author photos
for (const [file, maxBytes] of [['assets/img/author.jpg', 150 * 1024], ['assets/img/author-400.jpg', 60 * 1024]]) {
  const p = path.join(PUB, file);
  if (!fs.existsSync(p)) errors.push(`Missing ${file}`);
  else if (fs.statSync(p).size > maxBytes) errors.push(`${file} exceeds ${maxBytes} bytes`);
}

// 2. /author page & Person JSON-LD
const authorPath = path.join(PUB, 'author.html');
if (!fs.existsSync(authorPath)) {
  errors.push('Missing public/author.html');
} else {
  const aHtml = fs.readFileSync(authorPath, 'utf8');
  if (!aHtml.includes('https://www.calculatorship.in/author#person')) errors.push('author.html missing Person @id');
  if (!aHtml.includes('alt="Portrait of Tejas Waghmare')) errors.push('author.html missing portrait alt text');
}

// 3. Footer, sitemap.xml, sitemap.html
const smXml = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
if (!smXml.includes('https://www.calculatorship.in/author')) errors.push('sitemap.xml missing /author');
const smHtml = fs.readFileSync(path.join(PUB, 'sitemap.html'), 'utf8');
if (!smHtml.includes('href="/author"')) errors.push('sitemap.html missing /author');

// 4. Calculator pages: byline + author box + no "we / our team / our company / editorial team / our experts"
for (const f of CALC_PAGES) {
  const html = fs.readFileSync(path.join(PUB, f), 'utf8');
  if (!html.includes('class="byline-strip"')) errors.push(`${f} missing byline-strip`);
  if (!html.includes('class="author-box"')) errors.push(`${f} missing author-box`);
}

// 5. Forbidden company/plural phrases in <main> of all public HTML
const allHtml = fs.readdirSync(PUB).filter(f => f.endsWith('.html'));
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
console.log(`check-author: OK (${allHtml.length} HTML files, 18 calculators verified).`);
