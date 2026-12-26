const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const calc = require('../public/assets/js/everyday-calc.js');

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

const KEYWORD_MAP = [
  ['index.html', 'SIP calculator'],
  ['lumpsum.html', 'lumpsum calculator'],
  ['cagr-calculator.html', 'CAGR calculator'],
  ['compound-interest-calculator.html', 'compound interest calculator'],
  ['simple-interest-calculator.html', 'simple interest calculator'],
  ['inflation-calculator.html', 'inflation calculator'],
  ['emi-calculator.html', 'EMI calculator'],
  ['fd-calculator.html', 'FD calculator'],
  ['scss-calculator.html', 'SCSS calculator'],
  ['ssy-calculator.html', 'SSY calculator'],
  ['epf-calculator.html', 'EPF calculator'],
  ['nps-calculator.html', 'NPS calculator'],
  ['income-tax-calculator.html', 'income tax calculator'],
  ['advance-tax-calculator.html', 'advance tax calculator'],
  ['hra-calculator.html', 'HRA calculator'],
  ['in-hand-salary-calculator.html', 'in-hand salary calculator'],
  ['gratuity-calculator.html', 'gratuity calculator'],
  ['gst-calculator.html', 'GST calculator'],
  ['percentage-calculator.html', 'percentage calculator'],
  ['gold-jewellery-price-calculator.html', 'gold jewellery price calculator'],
  ['age-calculator.html', 'age calculator'],
  ['discount-calculator.html', 'discount calculator'],
  ['fuel-cost-calculator.html', 'fuel cost calculator'],
  ['date-difference-calculator.html', 'date difference calculator'],
  ['how-much-loan-does-an-emi-support.html', 'how much loan'],
  ['loan-prepayment-savings.html', 'loan prepayment'],
  ['what-a-salary-hike-means-in-hand.html', 'salary hike'],
  ['step-up-sip-explained.html', 'step-up sip'],
  ['how-to-calculate-age.html', 'how to calculate age']
];

test('Fuel Cost Calculator validates invalid distance, mileage, and fuel price', () => {
  assert.throws(() => calc.calculateFuelCost(0, 15, 100, false), /Distance/);
  assert.throws(() => calc.calculateFuelCost(-10, 15, 100, false), /Distance/);
  assert.throws(() => calc.calculateFuelCost(NaN, 15, 100, false), /Distance/);
  assert.throws(() => calc.calculateFuelCost(100, 0, 100, false), /mileage/i);
  assert.throws(() => calc.calculateFuelCost(100, -5, 100, false), /mileage/i);
  assert.throws(() => calc.calculateFuelCost(100, 15, 0, false), /Fuel price/);
  assert.throws(() => calc.calculateFuelCost(100, 15, -1, false), /Fuel price/);
});

test('Fuel Cost Calculator computes accurate one-way, round-trip, and diesel examples', () => {
  const ex1 = calc.calculateFuelCost(200, 20, 100, false);
  assert.deepEqual(ex1, {
    totalDistance: 200,
    fuelRequiredLitres: 10,
    totalCost: 1000,
    costPerKm: 5,
    isRoundTrip: false
  });

  const roundTrip = calc.calculateFuelCost(150, 15, 100, true);
  assert.deepEqual(roundTrip, {
    totalDistance: 300,
    fuelRequiredLitres: 20,
    totalCost: 2000,
    costPerKm: 6.67,
    isRoundTrip: true
  });

  const ex2 = calc.calculateFuelCost(420, 14, 102, false);
  assert.equal(ex2.fuelRequiredLitres, 30);
  assert.equal(ex2.totalCost, 3060);
  assert.equal(ex2.costPerKm, 7.29);

  const diesel = calc.calculateFuelCost(360, 18, 90, false);
  assert.equal(diesel.fuelRequiredLitres, 20);
  assert.equal(diesel.totalCost, 1800);
  assert.equal(diesel.costPerKm, 5);
});

test('Fuel Cost Calculator mileage comparison values match 10/15/20 km/L', () => {
  const c10 = calc.calculateFuelCost(150, 10, 100, true);
  const c15 = calc.calculateFuelCost(150, 15, 100, true);
  const c20 = calc.calculateFuelCost(150, 20, 100, true);
  assert.equal(c10.fuelRequiredLitres, 30);
  assert.equal(c10.totalCost, 3000);
  assert.equal(c15.fuelRequiredLitres, 20);
  assert.equal(c15.totalCost, 2000);
  assert.equal(c20.fuelRequiredLitres, 15);
  assert.equal(c20.totalCost, 1500);
});

test('Each article has canonical, schema, blog link, sitemap, llms.txt and a calculator link', () => {
  // slug -> the calculator page that links back to it
  const ARTICLES = [
    ['how-much-loan-does-an-emi-support', 'emi-calculator.html'],
    ['loan-prepayment-savings', 'emi-calculator.html'],
    ['what-a-salary-hike-means-in-hand', 'in-hand-salary-calculator.html'],
    ['step-up-sip-explained', 'index.html'],
    ['how-to-calculate-age', 'age-calculator.html']
  ];

  const blogHtml = fs.readFileSync(path.join(PUBLIC_DIR, 'blog.html'), 'utf8');
  const sitemapXml = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
  const sitemapHtml = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.html'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');

  assert.match(blogHtml, /5 articles/);

  for (const [slug, calcFile] of ARTICLES) {
    const articlePath = path.join(PUBLIC_DIR, `${slug}.html`);
    assert.ok(fs.existsSync(articlePath), `${slug}.html must exist`);
    const articleHtml = fs.readFileSync(articlePath, 'utf8');

    assert.match(articleHtml,
      new RegExp(`<link rel="canonical" href="https://www\\.calculatorship\\.in/${slug}">`));
    assert.ok(!/noindex/i.test(articleHtml), `${slug} must not be noindex`);

    // JSON-LD: Article + BreadcrumbList + FAQPage
    const ldMatch = articleHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(ldMatch, `${slug} must contain JSON-LD`);
    const graph = (JSON.parse(ldMatch[1])['@graph'] || []);
    const art = graph.find(n => n['@type'] === 'Article');
    const bc = graph.find(n => n['@type'] === 'BreadcrumbList');
    const faq = graph.find(n => n['@type'] === 'FAQPage');
    assert.ok(art && bc && faq, `${slug} needs Article, BreadcrumbList and FAQPage schema`);
    assert.equal(art.mainEntityOfPage, `https://www.calculatorship.in/${slug}`);
    assert.equal(art.datePublished, '2026-12-26');
    assert.equal(art.dateModified, '2026-12-26');

    // The calculator page links to the article, and the blog lists it
    const calcHtml = fs.readFileSync(path.join(PUBLIC_DIR, calcFile), 'utf8');
    assert.match(calcHtml, new RegExp(`href="/${slug}"`), `${calcFile} must link to ${slug}`);
    assert.match(blogHtml, new RegExp(`href="/${slug}"`), `blog.html must link to ${slug}`);

    // Sitemap XML has exactly one entry
    const matches = sitemapXml.match(
      new RegExp(`<loc>https://www\\.calculatorship\\.in/${slug}</loc>`, 'g')) || [];
    assert.equal(matches.length, 1, `${slug} must appear once in sitemap.xml`);

    // HTML sitemap and llms.txt
    assert.match(sitemapHtml, new RegExp(`href="/${slug}"`));
    assert.match(llmsTxt, new RegExp(`https://www\\.calculatorship\\.in/${slug}`));
  }
});

test('All 24 calculators and 5 articles have unique keyword-mapped meta descriptions and canonicals', () => {
  const seenDescs = new Set();
  const seenCanonicals = new Set();

  for (const [file, keyword] of KEYWORD_MAP) {
    const html = fs.readFileSync(path.join(PUBLIC_DIR, file), 'utf8');

    const descMatches = [...html.matchAll(/<meta\s+name="description"\s+content="([^"]*)"/gi)].map(m => m[1]);
    assert.equal(descMatches.length, 1, `${file} must have exactly one meta description`);
    const desc = descMatches[0].trim();
    assert.ok(desc.length >= 60, `${file} meta description must be meaningful`);
    assert.ok(!seenDescs.has(desc.toLowerCase()), `${file} meta description must be unique`);
    seenDescs.add(desc.toLowerCase());
    assert.ok(
      desc.toLowerCase().includes(keyword.toLowerCase()),
      `${file} meta description must include keyword "${keyword}"`
    );

    const og = (html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i) || [])[1] || '';
    assert.equal(og, desc, `${file} og:description must match meta description`);

    const tw = (html.match(/<meta\s+name="twitter:description"\s+content="([^"]*)"/i) || [])[1] || '';
    assert.equal(tw, desc, `${file} twitter:description must match meta description`);

    const canMatches = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)].map(m => m[1]);
    assert.equal(canMatches.length, 1, `${file} must have exactly one canonical URL`);
    assert.ok(!seenCanonicals.has(canMatches[0]), `${file} canonical URL must be unique`);
    seenCanonicals.add(canMatches[0]);
  }
});
