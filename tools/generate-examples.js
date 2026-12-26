#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const core = require(path.join(__dirname, '..', 'public', 'assets', 'js', 'calc-core.js'));

const ROOT = path.resolve(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const checkOnly = process.argv.includes('--check');

const fmtINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

const EXAMPLES = {
  'index.html': () => {
    const r = core.sip(15000, 12, 15, 0);
    return `<p><strong>Worked example (engine-computed):</strong> Investing ${fmtINR(15000)}/month for 15 years at 12% p.a. gives a total invested amount of <strong>${fmtINR(r.invested)}</strong>, estimated returns of <strong>${fmtINR(r.returns)}</strong>, and a final corpus of <strong>${fmtINR(r.corpus || r.maturity || r.total)}</strong>.</p>`;
  },
  'emi-calculator.html': () => {
    const r = core.emi(3500000, 8.75, 20);
    return `<p><strong>Worked example (engine-computed):</strong> A loan of ${fmtINR(3500000)} at 8.75% p.a. for 20 years results in a monthly EMI of <strong>${fmtINR(r.emi)}</strong>, total interest of <strong>${fmtINR(r.interest)}</strong>, and total repayment of <strong>${fmtINR(r.total)}</strong>.</p>`;
  },
  'income-tax-calculator.html': () => {
    const r = core.incomeTax(1400000, 'new', 'below60', 0, 0, 0, 0);
    return `<p><strong>Worked example (engine-computed):</strong> On an annual income of ${fmtINR(1400000)} under the New Regime (below 60), taxable income is <strong>${fmtINR(r.taxableIncome)}</strong> and total tax payable (including cess) is <strong>${fmtINR(r.totalTax)}</strong>.</p>`;
  }
};

const BEGIN = '<!-- BEGIN generated: worked-example -->';
const END = '<!-- END generated -->';

let failed = 0;
for (const [file, build] of Object.entries(EXAMPLES)) {
  const p = path.join(PUB, file);
  let html = fs.readFileSync(p, 'utf8');
  const expected = `${BEGIN}${build()}${END}`;
  const re = new RegExp(`${BEGIN}[\\s\\S]*?${END}`);

  if (checkOnly) {
    const m = html.match(re);
    if (!m || m[0] !== expected) {
      console.error(`FAIL: ${file} worked-example is missing or stale.`);
      failed++;
    }
  } else {
    if (re.test(html)) {
      html = html.replace(re, expected);
    } else {
      html = html.replace(/<section class="author-box"/i, `${expected}\n    <section class="author-box"`);
    }
    fs.writeFileSync(p, html, 'utf8');
    console.log(`Updated worked-example in ${file}`);
  }
}

if (checkOnly) {
  if (failed > 0) process.exit(1);
  console.log(`generate-examples --check: ${Object.keys(EXAMPLES).length} pilot pages passed.`);
}
