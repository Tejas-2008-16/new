/* nav-and-redirects.test.js — retired URLs must land on a live page. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
const redirects = vercel.redirects || [];

const CLOSE = {
  'emi-calculator': '/home-loan-eligibility-calculator',
  'fd-calculator': '/rd-calculator',
  'in-hand-salary-calculator': '/salary-hike-calculator',
  'epf-calculator': '/ppf-calculator',
};

const RETIRED = [
  'lumpsum', 'cagr-calculator', 'compound-interest-calculator', 'simple-interest-calculator',
  'inflation-calculator', 'scss-calculator', 'ssy-calculator', 'nps-calculator',
  'income-tax-calculator', 'advance-tax-calculator', 'hra-calculator', 'gratuity-calculator',
  'gst-calculator', 'percentage-calculator', 'gold-jewellery-price-calculator',
  'age-calculator', 'discount-calculator', 'fuel-cost-calculator', 'date-difference-calculator',
  'blog', 'how-to-calculate-percentage', 'how-to-calculate-gold-jewellery-price',
  'how-to-calculate-gst-from-total-bill-amount',
  'how-to-calculate-post-office-time-deposit-interest-and-maturity',
  'how-to-calculate-fuel-cost-for-a-trip',
];

test('every retired URL redirects to a page that exists', () => {
  for (const slug of RETIRED) {
    const r = redirects.find(x => x.source === '/' + slug);
    assert.ok(r, 'no redirect for /' + slug);
    const target = CLOSE[slug] || '/calculators';
    assert.equal(r.destination, target, slug + ' should go to ' + target);
    assert.equal(r.permanent, true);
    const file = target === '/calculators' ? 'calculators.html' : target.slice(1) + '.html';
    assert.ok(fs.existsSync(path.join(PUBLIC, file)), 'redirect target ' + target + ' must exist');
  }
});

test('no page links to a file that is not there', () => {
  const pages = fs.readdirSync(PUBLIC).filter(f => f.endsWith('.html'));
  for (const p of pages) {
    const html = fs.readFileSync(path.join(PUBLIC, p), 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) {
      const url = m[1];
      const target = url === '/' ? 'index.html' : url.slice(1);
      const exists = fs.existsSync(path.join(PUBLIC, target)) ||
                     fs.existsSync(path.join(PUBLIC, target + '.html'));
      assert.ok(exists, p + ' links to missing ' + url);
    }
  }
});
