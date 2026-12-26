/* compliance-followup.test.js — Regression tests for GST paise display & gratuity service-period boundaries */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const core = require('../public/assets/js/calc-core.js');

function loadCalcUI() {
  const code = fs.readFileSync(path.join(__dirname, '..', 'public', 'assets', 'js', 'calc-ui.js'), 'utf8');
  const ctx = { Intl, Math, Number, URLSearchParams, window: {} };
  ctx.globalThis = ctx;
  vm.runInNewContext(code, ctx);
  return ctx.window.CalculatorshipUI;
}

test('GST paise-level precision and formatting for ₹10,000 at 0.25%', () => {
  const ui = loadCalcUI();
  const res = core.gst(10000, 0.25, 'exclusive');
  assert.equal(res.netAmount, 10000);
  assert.equal(res.cgst, 12.5);
  assert.equal(res.sgst, 12.5);
  assert.equal(res.gstAmount, 25);
  assert.equal(res.totalAmount, 10025);
  assert.equal(res.cgst + res.sgst, res.gstAmount);
  assert.equal(res.netAmount + res.gstAmount, res.totalAmount);

  // Paise formatter preserves .50/.00 so CGST + SGST visibly reconcile to Total GST
  assert.equal(ui.formatINRPaise(res.netAmount), '₹10,000.00');
  assert.equal(ui.formatINRPaise(res.cgst), '₹12.50');
  assert.equal(ui.formatINRPaise(res.sgst), '₹12.50');
  assert.equal(ui.formatINRPaise(res.gstAmount), '₹25.00');
  assert.equal(ui.formatINRPaise(res.totalAmount), '₹10,025.00');

  // Default formatINR used by unrelated calculators stays integer-rounded
  assert.equal(ui.formatINR(10000), '₹10,000');
  assert.equal(ui.formatINR(12.5), '₹13');
});

test('GST other rates calculate without regression', () => {
  const rates = [
    [0, 0, 10000],
    [3, 300, 10300],
    [5, 500, 10500],
    [12, 1200, 11200],
    [18, 1800, 11800],
    [28, 2800, 12800],
    [40, 4000, 14000],
    [7.5, 750, 10750]
  ];
  for (const [rate, expectedGst, expectedTotal] of rates) {
    const ex = core.gst(10000, rate, 'exclusive');
    assert.equal(ex.gstAmount, expectedGst, `rate ${rate}% exclusive GST`);
    assert.equal(ex.cgst + ex.sgst, ex.gstAmount, `rate ${rate}% CGST+SGST reconciliation`);
    assert.equal(ex.totalAmount, expectedTotal, `rate ${rate}% exclusive total`);
  }
});

test('Gratuity preserves calculation and rounding below, at, and above 5 years', () => {
  assert.deepEqual(core.gratuity(50000, 4 + 5 / 12, true), { yearsCounted: 4, gratuityAmount: 115385 });
  assert.deepEqual(core.gratuity(50000, 4.5, true), { yearsCounted: 4, gratuityAmount: 115385 });
  assert.deepEqual(core.gratuity(50000, 4 + 7 / 12, true), { yearsCounted: 5, gratuityAmount: 144231 });
  assert.deepEqual(core.gratuity(50000, 5, true), { yearsCounted: 5, gratuityAmount: 144231 });
  assert.deepEqual(core.gratuity(50000, 5.5, true), { yearsCounted: 5, gratuityAmount: 144231 });
  assert.deepEqual(core.gratuity(50000, 5 + 7 / 12, true), { yearsCounted: 6, gratuityAmount: 173077 });
  assert.deepEqual(core.gratuity(50000, 10, true), { yearsCounted: 10, gratuityAmount: 288462 });
});
