'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const core = require('../public/assets/js/calc-core.js');

const PUB = path.join(__dirname, '..', 'public');
const fmtINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

test('Pilot worked examples match calc-core.js', () => {
  const sip = core.sip(15000, 12, 15, 0);
  const sipHtml = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
  assert.ok(sipHtml.includes(fmtINR(sip.totalValue || sip.corpus || sip.maturity || sip.total)), 'index.html missing engine SIP total');

  const emi = core.emi(3500000, 8.75, 20);
  const emiHtml = fs.readFileSync(path.join(PUB, 'emi-calculator.html'), 'utf8');
  assert.ok(emiHtml.includes(fmtINR(emi.monthlyEmi || emi.emi)), 'emi-calculator.html missing engine EMI');

  const tax = core.incomeTax(1400000, 'new', 'below60', 0, 0, 0, 0);
  const taxHtml = fs.readFileSync(path.join(PUB, 'income-tax-calculator.html'), 'utf8');
  assert.ok(taxHtml.includes(fmtINR(tax.totalTax)), 'income-tax-calculator.html missing engine tax');
});
