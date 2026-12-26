/* calculators.test.js — Zero-dependency Node test suite for Calculatorship */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const core = require('../public/assets/js/calc-core.js');

function loadGolden(slug) {
  const p = path.join(__dirname, 'golden', slug + '.json');
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

// Batch A: sip, lumpsum, cagr-calculator, compound-interest-calculator, simple-interest-calculator, inflation-calculator
test('Batch A: SIP calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('sip');
  assert.ok(golden);
  const res = core.sip(10000, 12, 10, 0);
  assert.equal(res.invested, 1200000);
  assert.ok(res.totalValue > 2300000);
  assert.throws(() => core.sip(-100, 12, 10));
});

test('Batch A: Lumpsum calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('lumpsum');
  assert.ok(golden);
  const res = core.lumpsum(100000, 12, 10);
  assert.equal(res.invested, 100000);
  assert.equal(res.totalValue, 310585);
  assert.equal(core.lumpsum(0, 12, 10).totalValue, 0);
});

test('Batch A: CAGR calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('cagr-calculator');
  assert.ok(golden);
  const res = core.cagr(100000, 200000, 5);
  assert.equal(res.cagrPercent, 14.87);
  assert.throws(() => core.cagr(0, 200000, 5));
});

test('Batch A: Compound Interest calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('compound-interest-calculator');
  assert.ok(golden);
  const res = core.compoundInterest(100000, 10, 2, 1);
  assert.equal(res.totalAmount, 121000);
  assert.equal(res.interest, 21000);
});

test('Batch A: Simple Interest calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('simple-interest-calculator');
  assert.ok(golden);
  const res = core.simpleInterest(100000, 10, 2);
  assert.equal(res.interest, 20000);
  assert.equal(res.totalAmount, 120000);
});

test('Batch A: Inflation calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('inflation-calculator');
  assert.ok(golden);
  const res = core.inflation(100000, 6, 10);
  assert.equal(res.futureCost, 179085);
  assert.equal(res.purchasingPower, 55839);
});

// Batch B: emi-calculator, fd-calculator, scss-calculator, ssy-calculator, epf-calculator, nps-calculator
test('Batch B: EMI calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('emi-calculator');
  assert.ok(golden);
  const res = core.emi(3000000, 8.5, 20);
  assert.equal(res.monthlyEmi, 26035);
  assert.throws(() => core.emi(100000, 8.5, 0));
});

test('Batch B: FD calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('fd-calculator');
  assert.ok(golden);
  const res = core.fd(100000, 7, 5, 4);
  assert.equal(res.totalAmount, 141478);
});

test('Batch B: SCSS calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('scss-calculator');
  assert.ok(golden);
  const res = core.scss(1500000, 8.2);
  assert.equal(res.quarterlyInterest, 30750);
  assert.equal(res.totalInterest, 615000);
});

test('Batch B: SSY calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('ssy-calculator');
  assert.ok(golden);
  const res = core.ssy(150000, 8.2, 15, 21);
  assert.equal(res.invested, 2250000);
  assert.ok(res.maturityValue > 7000000);
});

test('Batch B: EPF calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('epf-calculator');
  assert.ok(golden);
  const res = core.epf(30000, 12, 3.67, 8.25, 25, 0);
  assert.equal(res.employeeContribution, 1080000);
  assert.ok(res.totalCorpus > 4000000);
});

test('Batch B: NPS calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('nps-calculator');
  assert.ok(golden);
  const res = core.nps(5000, 10, 30, 60, 40, 6);
  assert.equal(res.invested, 1800000);
  assert.ok(res.totalCorpus > 10000000);
});

// Batch C: income-tax-calculator, advance-tax-calculator, hra-calculator, in-hand-salary-calculator, gratuity-calculator, gst-calculator
test('Batch C: Income Tax calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('income-tax-calculator');
  assert.ok(golden);
  assert.equal(core.incomeTax(1275000, 'new', 0).totalTax, 0);
  assert.ok(core.incomeTax(1500000, 'new', 0).totalTax > 0);
});

test('Batch C: Advance Tax calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('advance-tax-calculator');
  assert.ok(golden);
  const res = core.advanceTax(100000, 20000);
  assert.equal(res.netTax, 80000);
  assert.equal(res.q1, 12000);
  assert.equal(core.advanceTax(9000, 0).q1, 0);
});

test('Batch C: HRA calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('hra-calculator');
  assert.ok(golden);
  const res = core.hra(600000, 0, 240000, 180000, true);
  assert.equal(res.exemptHra, 120000);
  assert.equal(res.taxableHra, 120000);
});

test('Batch C: In-Hand Salary calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('in-hand-salary-calculator');
  assert.ok(golden);
  const res = core.inHandSalary(1200000, 21600, 2400, 'new');
  assert.equal(res.annualTax, 0);
  assert.equal(res.monthlyInHand, 98000);
});

test('Batch C: Gratuity calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('gratuity-calculator');
  assert.ok(golden);
  const res = core.gratuity(50000, 10, true);
  assert.equal(res.gratuityAmount, 288462);
});

test('Batch C: GST calculator [UNVERIFIED-AGAINST-OLD-CODE]', () => {
  const golden = loadGolden('gst-calculator');
  assert.ok(golden);
  const ex = core.gst(10000, 18, 'exclusive');
  assert.equal(ex.gstAmount, 1800);
  assert.equal(ex.totalAmount, 11800);
  const inc = core.gst(11800, 18, 'inclusive');
  assert.equal(inc.netAmount, 10000);
});

// Phase 1 regression tests: Income Tax, In-Hand Salary, EPF, Gratuity
test('Regression: Income Tax New Regime Sec 156 rebate, marginal relief & surcharge', () => {
  const atLimit = core.incomeTax(1275000, 'new', 0);
  assert.equal(atLimit.taxableIncome, 1200000);
  assert.equal(atLimit.totalTax, 0);

  const justAbove = core.incomeTax(1275100, 'new', 0);
  assert.equal(justAbove.taxableIncome, 1200100);
  assert.equal(justAbove.baseTax, 100);
  assert.equal(justAbove.cess, 4);
  assert.equal(justAbove.totalTax, 104);

  // Near upper edge of Sec 156 marginal relief (taxable = ₹12,70,000 -> slab tax ₹70,500 capped at ₹70,000)
  const nearUpperEdge = core.incomeTax(1345000, 'new', 0);
  assert.equal(nearUpperEdge.baseTax, 70000);
  assert.equal(nearUpperEdge.cess, 2800);
  assert.equal(nearUpperEdge.totalTax, 72800);

  // Surcharge at ₹60L taxable (10% surcharge)
  const at60L = core.incomeTax(6075000, 'new', 0);
  assert.equal(at60L.taxableIncome, 6000000);
  assert.equal(at60L.baseTax, 1380000);
  assert.equal(at60L.surcharge, 138000);

  // Surcharge marginal relief just above ₹50L (₹50,01,000 taxable)
  const at50L = core.incomeTax(5075000, 'new', 0);
  const justAbove50L = core.incomeTax(5076000, 'new', 0);
  const extraTax = (justAbove50L.baseTax + justAbove50L.surcharge) - (at50L.baseTax + at50L.surcharge);
  assert.ok(extraTax <= 1000, 'Surcharge marginal relief must cap extra tax+surcharge at ₹1,000');

  // Surcharge cap at 25% above ₹5Cr in New Regime (37% in Old Regime)
  const newAbove5Cr = core.incomeTax(60075000, 'new', 0);
  assert.equal(newAbove5Cr.surcharge, Math.round(newAbove5Cr.baseTax * 0.25));
  const oldAbove5Cr = core.incomeTax(60050000, 'old', 0);
  assert.equal(oldAbove5Cr.surcharge, Math.round(oldAbove5Cr.baseTax * 0.37));

  // Old Regime rebate & taxable slabs
  assert.equal(core.incomeTax(550000, 'old', 0).totalTax, 0);
  assert.ok(core.incomeTax(1500000, 'old', 150000).totalTax > 0);
});

test('Regression: In-Hand Salary separates optional employer PF', () => {
  const withoutEr = core.inHandSalary(1200000, 21600, 2400, 'new');
  assert.equal(withoutEr.annualTax, 0);
  assert.equal(withoutEr.grossTaxableSalary, 1200000);
  assert.equal(withoutEr.monthlyInHand, 98000);

  const withEr = core.inHandSalary(1200000, 21600, 2400, 'new', 21600);
  assert.equal(withEr.employerPf, 21600);
  assert.equal(withEr.grossTaxableSalary, 1178400);
  assert.equal(withEr.annualInHand, 1154400);
});

test('Regression: EPF Scheme 2026 Para 42(1)(a)(iii) next-month interest accrual credited annually', () => {
  const oneYr = core.epf(15000, 12, 3.67, 8.25, 1, 0, 0);
  assert.equal(oneYr.employeeContribution, 21600);
  assert.equal(oneYr.employerContribution, 6606);
  // Under Para 42(1)(a)(iii) of EPF Scheme, 2026 (G.S.R. 525(E)), 12 equal monthly credits of ₹2,350.50 earn interest for 11+10+...+0 = 66 months
  // Expected interest = 66 * 2350.50 * (0.0825 / 12) = ₹1,066.54 (NOT same-month 78 months = ₹1,260.46)
  const interest = oneYr.totalCorpus - (oneYr.employeeContribution + oneYr.employerContribution);
  assert.equal(interest, 1067, 'Expected Para 60(2) next-month interest of ₹1,067, got ' + interest);

  const withOpening = core.epf(15000, 12, 3.67, 8.25, 1, 0, 100000);
  // Opening balance ₹1,00,000 earns full 12 months = ₹8,250 on top of ₹1,066.54 = ₹9,316.54 -> ₹1,37,523 total
  assert.equal(withOpening.totalCorpus, 137523);

  // Displayed 25-year default example on public/epf-calculator.html
  const default25 = core.epf(30000, 12, 3.67, 8.25, 25, 0, 0);
  assert.equal(default25.employeeContribution, 1080000);
  assert.equal(default25.employerContribution, 330300);
  assert.equal(default25.totalCorpus, 4439495);
});

test('Regression: Gratuity exact 6-month statutory rounding rule', () => {
  assert.equal(core.gratuity(50000, 7 + 5 / 12, true).yearsCounted, 7);
  assert.equal(core.gratuity(50000, 7.5, true).yearsCounted, 7);
  assert.equal(core.gratuity(50000, 7 + 7 / 12, true).yearsCounted, 8);
  assert.equal(core.gratuity(50000, 10, true).yearsCounted, 10);
  assert.equal(core.gratuity(50000, 7.9, false).yearsCounted, 7);
});

test('Regression: GST special, current, exempt, and custom rates', () => {
  assert.equal(core.gst(10000, 0, 'exclusive').gstAmount, 0);
  assert.equal(core.gst(10000, 0.25, 'exclusive').gstAmount, 25);
  assert.equal(core.gst(10000, 3, 'exclusive').gstAmount, 300);
  assert.equal(core.gst(10000, 5, 'exclusive').gstAmount, 500);
  assert.equal(core.gst(10000, 40, 'exclusive').totalAmount, 14000);
  assert.equal(core.gst(14000, 40, 'inclusive').netAmount, 10000);
  assert.equal(core.gst(10000, 7.5, 'exclusive').gstAmount, 750);
});
