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
  ['how-to-calculate-percentage.html', 'how to calculate percentage'],
  ['how-to-calculate-gold-jewellery-price.html', 'how to calculate gold jewellery price'],
  ['how-to-calculate-gst-from-total-bill-amount.html', 'how to calculate GST from a total bill amount'],
  ['how-to-calculate-post-office-time-deposit-interest-and-maturity.html', 'post office time deposit'],
  ['how-to-calculate-fuel-cost-for-a-trip.html', 'how to calculate fuel cost for a trip']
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

test('Fuel cost article HTML, blog link, sitemap, llms.txt, and bidirectional links exist', () => {
  const articlePath = path.join(PUBLIC_DIR, 'how-to-calculate-fuel-cost-for-a-trip.html');
  assert.ok(fs.existsSync(articlePath), 'article HTML must exist');
  const articleHtml = fs.readFileSync(articlePath, 'utf8');
  assert.match(articleHtml, /<link rel="canonical" href="https:\/\/www\.calculatorship\.in\/how-to-calculate-fuel-cost-for-a-trip">/);
  assert.match(articleHtml, /href="\/fuel-cost-calculator"/);
  assert.ok(!/noindex/i.test(articleHtml), 'article must not be noindex');

  // Verify JSON-LD Article + BreadcrumbList
  const ldMatch = articleHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert.ok(ldMatch, 'article must contain JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const graph = ld['@graph'] || [];
  const art = graph.find(n => n['@type'] === 'Article');
  const bc = graph.find(n => n['@type'] === 'BreadcrumbList');
  assert.ok(art, 'must have Article schema');
  assert.ok(bc, 'must have BreadcrumbList schema');
  assert.equal(art.mainEntityOfPage, 'https://www.calculatorship.in/how-to-calculate-fuel-cost-for-a-trip');
  assert.equal(art.datePublished, '2026-12-22');
  assert.equal(art.dateModified, '2026-12-23');

  // Bidirectional link from calculator to article
  const calcHtml = fs.readFileSync(path.join(PUBLIC_DIR, 'fuel-cost-calculator.html'), 'utf8');
  assert.match(calcHtml, /href="\/how-to-calculate-fuel-cost-for-a-trip"/);

  // Blog link & count
  const blogHtml = fs.readFileSync(path.join(PUBLIC_DIR, 'blog.html'), 'utf8');
  assert.match(blogHtml, /href="\/how-to-calculate-fuel-cost-for-a-trip"/);
  assert.match(blogHtml, /5 articles/);

  // Sitemap XML has exactly one entry
  const sitemapXml = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
  const matches = sitemapXml.match(/<loc>https:\/\/www\.calculatorship\.in\/how-to-calculate-fuel-cost-for-a-trip<\/loc>/g) || [];
  assert.equal(matches.length, 1);

  // HTML sitemap and llms.txt
  const sitemapHtml = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.html'), 'utf8');
  assert.match(sitemapHtml, /href="\/how-to-calculate-fuel-cost-for-a-trip"/);
  const llmsTxt = fs.readFileSync(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');
  assert.match(llmsTxt, /https:\/\/www\.calculatorship\.in\/how-to-calculate-fuel-cost-for-a-trip/);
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
