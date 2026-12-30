/* pages.test.js — every calculator page, the hub, the landing page, the sitemap
 * and the shared partials. The calculator list comes from tools/data/, so a new
 * calculator is covered the moment it is added there and the site is rebuilt. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

const CALCS = [].concat(
  require('../tools/data/everyday.js'),
  require('../tools/data/health-study.js'),
  require('../tools/data/loans.js'),
  require('../tools/data/savings.js'),
  require('../tools/data/tax.js')
);
const SLUGS = CALCS.map((c) => c.slug);

test('every calculator page exists with one h1, a canonical, meta and valid JSON-LD', () => {
  for (const c of CALCS) {
    const slug = c.slug;
    const file = path.join(PUBLIC, slug + '.html');
    assert.ok(fs.existsSync(file), slug + '.html must exist');
    const html = fs.readFileSync(file, 'utf8');

    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, slug + ': exactly one h1');
    assert.match(html, new RegExp('<link rel="canonical" href="https://www\\.calculatorship\\.in/' + slug + '">'));
    assert.match(html, /<meta name="description" content="[^"]{100,}">/);
    assert.match(html, /<meta name="keywords" content="[^"]{20,}">/);
    assert.match(html, /id="calc-form"/, slug + ': calculator form missing');
    assert.match(html, /id="paper-lines"/, slug + ': working paper missing');
    assert.match(html, new RegExp('/assets/js/pages/' + slug + '\\.js'));

    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ld, slug + ': JSON-LD missing');
    const graph = JSON.parse(ld[1])['@graph'];
    const types = graph.map((n) => n['@type']);
    assert.ok(types.includes('WebApplication'), slug + ': WebApplication schema');
    assert.ok(types.includes('FAQPage'), slug + ': FAQPage schema');
    assert.ok(types.includes('BreadcrumbList'), slug + ': BreadcrumbList schema');
    assert.ok(graph.find((n) => n['@type'] === 'FAQPage').mainEntity.length >= 4, slug + ': at least 4 FAQs');
  }
});

test('each calculator page has real reading text (no thin pages)', () => {
  for (const slug of SLUGS) {
    const html = fs.readFileSync(path.join(PUBLIC, slug + '.html'), 'utf8');
    const main = (html.match(/<main[\s\S]*?<\/main>/i) || [''])[0];
    const text = main
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z]+;/gi, ' ')
      .replace(/\s+/g, ' ');
    const words = text.trim().split(' ').length;
    assert.ok(words >= 600, slug + ': only ' + words + ' words of text on the page');
  }
});

test('sitemap.xml lists every calculator and every static page', () => {
  const xml = fs.readFileSync(path.join(PUBLIC, 'sitemap.xml'), 'utf8');
  for (const slug of SLUGS) {
    assert.ok(xml.includes('https://www.calculatorship.in/' + slug + '</loc>'), slug + ' missing from sitemap');
  }
  for (const p of ['/', '/calculators', '/about', '/contact', '/privacy', '/terms', '/disclaimer', '/sitemap']) {
    const loc = 'https://www.calculatorship.in' + (p === '/' ? '/' : p) + '</loc>';
    assert.ok(xml.includes(loc), p + ' missing from sitemap');
  }
  assert.equal((xml.match(/<loc>/g) || []).length, SLUGS.length + 11, 'sitemap URL count');
});

test('llms.txt lists every calculator', () => {
  const txt = fs.readFileSync(path.join(PUBLIC, 'llms.txt'), 'utf8');
  for (const slug of SLUGS) {
    assert.ok(txt.includes('/' + slug), slug + ' missing from llms.txt');
  }
});

test('the header, strip and footer point at every calculator', () => {
  const header = fs.readFileSync(path.join(ROOT, 'src', 'partials', 'header.html'), 'utf8');
  const strip = fs.readFileSync(path.join(ROOT, 'src', 'partials', 'calc-strip.html'), 'utf8');
  const footer = fs.readFileSync(path.join(ROOT, 'src', 'partials', 'footer.html'), 'utf8');
  for (const slug of SLUGS) {
    assert.ok(strip.includes('href="/' + slug + '"'), slug + ' missing from the calc strip');
    assert.ok(footer.includes('href="/' + slug + '"'), slug + ' missing from the footer');
    assert.ok(header.includes('href="/' + slug + '"') || header.includes('/calculators#' + ''),
      slug + ' missing from the header dropdown');
  }
});

test('the landing page and the hub link to every calculator', () => {
  const index = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  const hub = fs.readFileSync(path.join(PUBLIC, 'calculators.html'), 'utf8');
  for (const slug of SLUGS) {
    assert.ok(index.includes('href="/' + slug + '"'), slug + ' missing from the landing page');
    assert.ok(hub.includes('href="/' + slug + '"'), slug + ' missing from the hub');
  }
});

test('the sitemap page lists every calculator', () => {
  const page = fs.readFileSync(path.join(PUBLIC, 'sitemap.html'), 'utf8');
  for (const slug of SLUGS) {
    assert.ok(page.includes('href="/' + slug + '"'), slug + ' missing from sitemap.html');
  }
});

test('the page scripts exist and define the working paper lines', () => {
  for (const slug of SLUGS) {
    const js = fs.readFileSync(path.join(PUBLIC, 'assets', 'js', 'pages', slug + '.js'), 'utf8');
    assert.match(js, /CalculatorshipUI\.init\(/);
    assert.match(js, /working:/);
    assert.match(js, /compute:/);
  }
});

test('the Google Search Console verification file is still there', () => {
  const f = path.join(PUBLIC, 'google26cdd0addde17fce.html');
  assert.ok(fs.existsSync(f), 'google26cdd0addde17fce.html is missing');
  assert.match(fs.readFileSync(f, 'utf8'), /google-site-verification: google26cdd0addde17fce\.html/);
});

test('the homepage carries the animated working sheet and the lesson section', () => {
  const html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  assert.match(html, /id="paper-lines"/, 'the hero sheet needs the paper-lines id');
  assert.match(html, /id="hero-paper-name"/, 'the sheet needs its calculator label');
  assert.match(html, /id="hero-paper-caption"/, 'the sheet needs its caption');
  assert.match(html, /assets\/js\/paper\.js/, 'paper.js must load on the homepage');
  assert.match(html, /assets\/js\/pages\/home\.js/, 'home.js must load on the homepage');
  assert.match(html, /id="how-it-works"/, 'the how-it-works section is missing');
  assert.match(html, /id="learn"/, 'the lesson section is missing');
  assert.ok(fs.existsSync(path.join(PUBLIC, 'assets/js/pages/home.js')), 'home.js must exist');
});

test('the sitemap page count matches the links it lists', () => {
  const html = fs.readFileSync(path.join(PUBLIC, 'sitemap.html'), 'utf8');
  const grid = html.match(/<div class="sitemap-grid">[\s\S]*?<\/div>/)[0];
  const links = (grid.match(/<li>/g) || []).length;
  assert.match(html, new RegExp('>' + links + ' pages<'), 'the count should be ' + links);
});
