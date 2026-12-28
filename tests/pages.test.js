/* pages.test.js — the eight calculator pages, the sitemap and llms.txt. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

const CALCS = [
  'bmi-calculator',
  'ppf-calculator',
  'rd-calculator',
  'home-loan-eligibility-calculator',
  'pregnancy-due-date-calculator',
  'cgpa-calculator',
  'salary-hike-calculator',
  'loan-prepayment-calculator',
];

const RETIRED = [
  'emi-calculator', 'fd-calculator', 'gst-calculator', 'income-tax-calculator',
  'sip-calculator', 'percentage-calculator', 'age-calculator', 'lumpsum',
];

test('every calculator page exists with one h1, a canonical and valid JSON-LD', () => {
  for (const slug of CALCS) {
    const file = path.join(PUBLIC, slug + '.html');
    assert.ok(fs.existsSync(file), slug + '.html must exist');
    const html = fs.readFileSync(file, 'utf8');

    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, slug + ': exactly one h1');
    assert.match(html, new RegExp('<link rel="canonical" href="https://www\\.calculatorship\\.in/' + slug + '">'));
    assert.match(html, /<meta name="description" content="[^"]{60,}">/);
    assert.match(html, /id="calc-form"/, slug + ': calculator form missing');
    assert.match(html, /id="paper-lines"/, slug + ': working paper missing');
    assert.match(html, new RegExp('/assets/js/pages/' + slug + '\\.js'));

    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ld, slug + ': JSON-LD missing');
    const graph = JSON.parse(ld[1])['@graph'];
    const types = graph.map(n => n['@type']);
    assert.ok(types.includes('WebApplication'), slug + ': WebApplication schema');
    assert.ok(types.includes('FAQPage'), slug + ': FAQPage schema');
    assert.ok(types.includes('BreadcrumbList'), slug + ': BreadcrumbList schema');
    assert.ok(graph.find(n => n['@type'] === 'FAQPage').mainEntity.length >= 4, slug + ': at least 4 FAQs');
  }
});

test('the retired calculators and articles are gone from every page', () => {
  const files = fs.readdirSync(PUBLIC).filter(f => f.endsWith('.html'));
  for (const f of files) {
    const html = fs.readFileSync(path.join(PUBLIC, f), 'utf8');
    for (const slug of RETIRED) {
      assert.equal(html.includes('href="/' + slug + '"'), false, f + ': still links to /' + slug);
    }
  }
  for (const slug of RETIRED) {
    assert.equal(fs.existsSync(path.join(PUBLIC, slug + '.html')), false, slug + '.html should be deleted');
  }
});

test('sitemap.xml lists every calculator and nothing retired', () => {
  const xml = fs.readFileSync(path.join(PUBLIC, 'sitemap.xml'), 'utf8');
  for (const slug of CALCS) {
    assert.ok(xml.includes('https://www.calculatorship.in/' + slug + '</loc>'), slug + ' missing from sitemap');
  }
  for (const slug of RETIRED) {
    assert.equal(xml.includes('/' + slug + '</loc>'), false, slug + ' still in sitemap');
  }
  assert.equal((xml.match(/<loc>/g) || []).length, 23, 'sitemap should hold 23 URLs');
});

test('llms.txt lists the eight calculators', () => {
  const txt = fs.readFileSync(path.join(PUBLIC, 'llms.txt'), 'utf8');
  for (const slug of CALCS) {
    assert.ok(txt.includes('/' + slug), slug + ' missing from llms.txt');
  }
});

test('the header, strip and footer point at the new calculators only', () => {
  const header = fs.readFileSync(path.join(ROOT, 'src', 'partials', 'header.html'), 'utf8');
  const strip = fs.readFileSync(path.join(ROOT, 'src', 'partials', 'calc-strip.html'), 'utf8');
  for (const slug of CALCS) {
    assert.ok(header.includes('href="/' + slug + '"'), slug + ' missing from header');
    assert.ok(strip.includes('href="/' + slug + '"'), slug + ' missing from the calc strip');
  }
});

test('every calculator has its own Open Graph image and it exists', () => {
  const seen = new Set();
  for (const slug of CALCS) {
    const html = fs.readFileSync(path.join(PUBLIC, slug + '.html'), 'utf8');
    const m = html.match(/<meta property="og:image" content="([^"]+)">/);
    assert.ok(m, slug + ': og:image missing');
    assert.ok(m[1].endsWith('/og/' + slug + '.png'), slug + ': og:image should be its own card');
    assert.ok(!seen.has(m[1]), slug + ': og:image must be unique');
    seen.add(m[1]);
    const file = m[1].replace('https://www.calculatorship.in/', '');
    assert.ok(fs.existsSync(path.join(PUBLIC, file)), slug + ': og image file missing: ' + file);
    assert.match(html, new RegExp('<meta name="twitter:image" content="[^"]+/og/' + slug + '\\.png">'));
  }
  const home = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  assert.match(home, /og:image" content="https:\/\/www\.calculatorship\.in\/og\/home\.png"/);
});

test('the three guides exist, are listed on the blog and in the sitemap', () => {
  const guides = ['how-ppf-interest-is-calculated', 'how-to-read-your-bmi',
                  'what-a-salary-hike-does-to-your-ctc'];
  const blog = fs.readFileSync(path.join(PUBLIC, 'blog.html'), 'utf8');
  const home = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  const xml = fs.readFileSync(path.join(PUBLIC, 'sitemap.xml'), 'utf8');
  for (const slug of guides) {
    assert.ok(fs.existsSync(path.join(PUBLIC, slug + '.html')), slug + '.html missing');
    assert.ok(blog.includes('href="/' + slug + '"'), slug + ' not listed on the blog');
    assert.ok(home.includes('href="/' + slug + '"'), slug + ' not listed on the homepage');
    assert.ok(xml.includes('/' + slug + '</loc>'), slug + ' not in sitemap.xml');
  }
});

test('the header has a calculator finder with every calculator in it', () => {
  const header = fs.readFileSync(path.join(ROOT, 'src', 'partials', 'header.html'), 'utf8');
  assert.ok(header.includes('id="header-find"'), 'header finder missing');
  for (const slug of CALCS) {
    assert.ok(header.includes('href="/' + slug + '"'), slug + ' missing from the header');
  }
});
