/* nav-and-redirects.test.js — Regression tests for 24-calculator strip active states and Post Office article URL redirect */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

const CALC_PAGES = [
  ['calculators.html', '/calculators'],
  ['index.html', '/'],
  ['lumpsum.html', '/lumpsum'],
  ['cagr-calculator.html', '/cagr-calculator'],
  ['compound-interest-calculator.html', '/compound-interest-calculator'],
  ['simple-interest-calculator.html', '/simple-interest-calculator'],
  ['inflation-calculator.html', '/inflation-calculator'],
  ['emi-calculator.html', '/emi-calculator'],
  ['fd-calculator.html', '/fd-calculator'],
  ['scss-calculator.html', '/scss-calculator'],
  ['ssy-calculator.html', '/ssy-calculator'],
  ['epf-calculator.html', '/epf-calculator'],
  ['nps-calculator.html', '/nps-calculator'],
  ['income-tax-calculator.html', '/income-tax-calculator'],
  ['advance-tax-calculator.html', '/advance-tax-calculator'],
  ['hra-calculator.html', '/hra-calculator'],
  ['in-hand-salary-calculator.html', '/in-hand-salary-calculator'],
  ['gratuity-calculator.html', '/gratuity-calculator'],
  ['gst-calculator.html', '/gst-calculator'],
  ['percentage-calculator.html', '/percentage-calculator'],
  ['gold-jewellery-price-calculator.html', '/gold-jewellery-price-calculator'],
  ['age-calculator.html', '/age-calculator'],
  ['discount-calculator.html', '/discount-calculator'],
  ['fuel-cost-calculator.html', '/fuel-cost-calculator'],
  ['date-difference-calculator.html', '/date-difference-calculator']
];

test('All 24 calculator pages + hub contain all 25 strip links with exact single active state', () => {
  const expectedHrefs = CALC_PAGES.map(([, href]) => href);

  for (const [file, expectedActive] of CALC_PAGES) {
    const html = fs.readFileSync(path.join(PUBLIC, file), 'utf8');
    const stripMatch = html.match(/<nav\s+class="calc-strip"[\s\S]*?<\/nav>/);
    assert.ok(stripMatch, `${file}: missing .calc-strip nav`);
    const strip = stripMatch[0];

    const anchors = [...strip.matchAll(/<a\s+([^>]+)>/g)].map(m => m[1]);
    assert.equal(anchors.length, 25, `${file}: expected 25 strip links, got ${anchors.length}`);

    const hrefs = anchors.map(a => (a.match(/href="([^"]+)"/) || [])[1]);
    assert.deepEqual(hrefs, expectedHrefs, `${file}: strip link set/order mismatch`);

    const activeAnchors = anchors.filter(a => /\bis-active\b/.test(a));
    assert.equal(activeAnchors.length, 1, `${file}: expected exactly 1 .is-active link, got ${activeAnchors.length}`);

    const ariaCurrentAnchors = anchors.filter(a => /aria-current="page"/.test(a));
    assert.equal(ariaCurrentAnchors.length, 1, `${file}: expected exactly 1 aria-current="page" link`);

    const activeHref = (activeAnchors[0].match(/href="([^"]+)"/) || [])[1];
    assert.equal(activeHref, expectedActive, `${file}: active href mismatch`);
    assert.equal(ariaCurrentAnchors[0], activeAnchors[0], `${file}: is-active and aria-current must be on same link`);
  }
});

test('Retired article URLs redirect to /blog and leave no stale internal references', () => {
  // The five articles replaced in the December 2026 content update.
  const RETIRED = [
    'how-to-calculate-percentage',
    'how-to-calculate-gold-jewellery-price',
    'how-to-calculate-gst-from-total-bill-amount',
    'how-to-calculate-post-office-time-deposit-interest-and-maturity',
    'how-to-calculate-fuel-cost-for-a-trip'
  ];

  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const redirects = vercel.redirects || [];

  for (const slug of RETIRED) {
    assert.equal(fs.existsSync(path.join(PUBLIC, `${slug}.html`)), false,
      `${slug}.html should be removed`);
    const redir = redirects.find(r => r.source === `/${slug}`);
    assert.ok(redir, `vercel.json missing redirect for /${slug}`);
    assert.equal(redir.destination, '/blog');
    assert.equal(redir.permanent, true);
  }

  // The old Post Office short URL should also land on the blog now.
  const legacy = redirects.find(r => r.source === '/post-office-time-deposit-calculator');
  assert.ok(legacy, 'vercel.json missing the legacy Post Office redirect');
  assert.equal(legacy.destination, '/blog');

  const filesToCheck = fs.readdirSync(PUBLIC).filter(f => f.endsWith('.html') || f === 'sitemap.xml' || f === 'llms.txt');
  for (const f of filesToCheck) {
    const content = fs.readFileSync(path.join(PUBLIC, f), 'utf8');
    for (const slug of RETIRED) {
      assert.equal(content.includes(slug), false, `${f}: still contains retired slug ${slug}`);
    }
  }
});
