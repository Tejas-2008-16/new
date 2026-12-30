/* nav-and-redirects.test.js — every old URL redirects to a page that exists,
 * and no page links to a file that is not there. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
const redirects = vercel.redirects || [];

/* The old calculator URLs and the page each one now lands on. */
const OLD = {
  '/sip': '/sip-calculator',
  '/step-up': '/step-up-sip-calculator',
  '/swp': '/swp-calculator',
  '/goal': '/goal-calculator',
  '/scss-calculator': '/fd-calculator',
  '/ssy-calculator': '/ppf-calculator',
  '/nps-calculator': '/ppf-calculator',
  '/advance-tax-calculator': '/income-tax-calculator',
  '/hra-calculator': '/income-tax-calculator',
  '/gratuity-calculator': '/in-hand-salary-calculator',
  '/inflation-calculator': '/calculators',
  '/gold-jewellery-price-calculator': '/calculators',
  '/blog': '/calculators',
  '/how-to-calculate-percentage': '/percentage-calculator',
  '/how-to-calculate-gst-from-total-bill-amount': '/gst-calculator',
  '/how-to-calculate-fuel-cost-for-a-trip': '/fuel-cost-calculator',
  '/the-power-of-compounding': '/compound-interest-calculator',
  '/rule-of-72-114-144': '/cagr-calculator',
  '/best-date-for-sip-in-india': '/sip-calculator',
  '/swp-systematic-withdrawal-plan-guide': '/swp-calculator',
  '/recurring-deposit-rd-calculator-guide-india': '/rd-calculator',
  '/50000-salary-how-much-save-invest-spend': '/in-hand-salary-calculator',
  '/dividend-income-tax-india-guide': '/income-tax-calculator'
};

test('every old URL redirects to a page that exists', () => {
  for (const [source, target] of Object.entries(OLD)) {
    const r = redirects.find((x) => x.source === source);
    assert.ok(r, 'no redirect for ' + source);
    assert.equal(r.destination, target, source + ' should go to ' + target);
    assert.equal(r.permanent, true);
    const file = target === '/calculators' ? 'calculators.html' : target.slice(1) + '.html';
    assert.ok(fs.existsSync(path.join(PUBLIC, file)), 'redirect target ' + target + ' must exist');
  }
});

test('every redirect in vercel.json points at a real page', () => {
  for (const r of redirects) {
    if (r.source === '/(.*)') continue;                 /* the host redirect */
    if (!r.destination.startsWith('/')) continue;       /* absolute destinations are not used */
    const target = r.destination.split('#')[0];
    const file = target === '/' ? 'index.html' : target.slice(1) + '.html';
    assert.ok(fs.existsSync(path.join(PUBLIC, file)), r.source + ' → ' + r.destination + ' is not a page');
    assert.equal(r.permanent, true, r.source + ' should be a 301');
  }
});

test('no page links to a file that is not there', () => {
  const pages = fs.readdirSync(PUBLIC).filter((f) => f.endsWith('.html'));
  for (const p of pages) {
    const html = fs.readFileSync(path.join(PUBLIC, p), 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) {
      const url = m[1];
      if (url.startsWith('/assets/') || url.endsWith('.xml') || url.endsWith('.txt') || url.endsWith('.ico') || url.endsWith('.svg') || url.endsWith('.jpg') || url.endsWith('.webp') || url.endsWith('.woff2')) {
        assert.ok(fs.existsSync(path.join(PUBLIC, url.slice(1))), p + ' links to missing file ' + url);
        continue;
      }
      const target = url === '/' ? 'index.html' : url.slice(1);
      const exists = fs.existsSync(path.join(PUBLIC, target)) || fs.existsSync(path.join(PUBLIC, target + '.html'));
      assert.ok(exists, p + ' links to missing ' + url);
    }
  }
});
