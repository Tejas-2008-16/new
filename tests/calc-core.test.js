/* calc-core.test.js — the maths behind the eight Calculatorship calculators.
   Every expected number here was worked out by hand from the formula on the
   calculator page, so a change to the formula fails the test. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const core = require('../public/assets/js/calc-core.js');

test('bmi: 170 cm, 65 kg is 22.5 and in the normal band', () => {
  const r = core.bmi(170, 65);
  assert.equal(r.bmi, 22.5);
  assert.equal(r.category, 'Normal weight');
  assert.equal(r.healthyMin, 53.5);
  assert.equal(r.healthyMax, 72.0);
});

test('bmi: category boundaries and invalid input', () => {
  assert.equal(core.bmi(170, 50).category, 'Underweight');   // 17.3
  assert.equal(core.bmi(170, 80).category, 'Overweight');    // 27.7
  assert.equal(core.bmi(170, 95).category, 'Obese');         // 32.9
  assert.throws(() => core.bmi(0, 65), /height/i);
  assert.throws(() => core.bmi(170, 0), /weight/i);
});

test('ppf: ₹1,50,000 a year at 7.1% for 15 years', () => {
  const r = core.ppf(150000, 7.1, 15);
  assert.equal(r.maturity, 4068209);
  assert.equal(r.invested, 2250000);
  assert.equal(r.interest, 1818209);
});

test('ppf: one year of deposit earns one year of interest', () => {
  // (0 + 150000) × 1.071 = 160650
  assert.equal(core.ppf(150000, 7.1, 1).maturity, 160650);
  assert.throws(() => core.ppf(0, 7.1, 15), /deposit/i);
});

test('rd: ₹5,000 a month for 3 years at 7%', () => {
  const r = core.rd(5000, 7, 36);
  assert.equal(r.maturity, 200686);
  assert.equal(r.invested, 180000);
  assert.equal(r.interest, 20686);
});

test('rd: zero rate returns exactly what was deposited', () => {
  const r = core.rd(5000, 0, 36);
  assert.equal(r.maturity, 180000);
  assert.equal(r.interest, 0);
});

test('home loan eligibility: ₹80,000 income, 50% FOIR, 8.5%, 20 years', () => {
  const r = core.homeLoanEligibility(80000, 0, 8.5, 20, 50);
  assert.equal(r.maxEmi, 40000);
  assert.equal(r.loan, 4609234);
  assert.equal(r.totalInterest, 4990766);
});

test('home loan eligibility: existing EMIs eat into the budget', () => {
  const r = core.homeLoanEligibility(80000, 20000, 8.5, 20, 50);
  assert.equal(r.maxEmi, 20000);
  assert.ok(r.loan < 4609234 && r.loan > 2200000);
  const none = core.homeLoanEligibility(80000, 50000, 8.5, 20, 50);
  assert.equal(none.loan, 0);
});

test('pregnancy due date: 1 November 2026 with a 28-day cycle', () => {
  const r = core.pregnancyDueDate('2026-11-01', 28);
  assert.equal(r.dueDate.toISOString().slice(0, 10), '2027-08-08');
});

test('pregnancy due date: a longer cycle moves the date later', () => {
  const r = core.pregnancyDueDate('2026-11-01', 32);
  assert.equal(r.dueDate.toISOString().slice(0, 10), '2027-08-12');
  assert.throws(() => core.pregnancyDueDate('not-a-date', 28), /last period/i);
});

test('cgpa: 8.2 × 9.5 = 77.9%', () => {
  const r = core.cgpaToPercentage(8.2, 9.5);
  assert.equal(r.percentage, 77.9);
  assert.equal(r.grade, 'B+ / Very good');
  assert.throws(() => core.cgpaToPercentage(11, 9.5), /between 0 and 10/i);
});

test('salary hike: 15% on ₹12,00,000', () => {
  const r = core.salaryHike(1200000, 15);
  assert.equal(r.hikeAmount, 180000);
  assert.equal(r.newCtc, 1380000);
  assert.equal(r.monthlyNow, 100000);
  assert.equal(r.monthlyNew, 115000);
  assert.equal(r.monthlyIncrease, 15000);
});

test('loan prepayment: ₹2,000 extra on ₹30 lakh at 8.5% for 20 years', () => {
  const r = core.loanPrepayment(3000000, 8.5, 20, 2000);
  assert.equal(r.emi, 26035);
  assert.equal(r.newMonths, 202);
  assert.equal(r.monthsSaved, 38);
  assert.equal(r.interestSaved, 613186);
  assert.equal(r.newInterest, 2635142);
  assert.equal(r.baseInterest, 3248327);
});

test('loan prepayment: no extra payment saves nothing', () => {
  const r = core.loanPrepayment(3000000, 8.5, 20, 0);
  assert.equal(r.monthsSaved, 0);
  assert.equal(r.interestSaved, 0);
  assert.equal(r.newMonths, 240);
});

test('sip: ₹10,000 a month at 12% for 10 years', () => {
  const r = core.sip(10000, 12, 10, 0);
  assert.equal(r.invested, 1200000);
  assert.equal(r.totalValue, 2323391);
  assert.equal(r.returns, 1123391);
});

test('sip: a 10% annual step-up puts more in and grows more', () => {
  const plain = core.sip(10000, 12, 10, 0);
  const stepped = core.sip(10000, 12, 10, 10);
  assert.ok(stepped.invested > plain.invested);
  assert.ok(stepped.totalValue > plain.totalValue);
  assert.equal(stepped.invested, 1912491);
  assert.equal(stepped.totalValue, 3374326);
});

test('lumpsum: ₹1,00,000 at 12% for 10 years', () => {
  const r = core.lumpsum(100000, 12, 10);
  assert.equal(r.totalValue, 310585);
  assert.equal(r.returns, 210585);
});

test('cagr: ₹1,00,000 to ₹2,00,000 in 5 years', () => {
  const r = core.cagr(100000, 200000, 5);
  assert.equal(r.cagrPercent, 14.87);
  assert.equal(r.absoluteReturn, 100000);
  assert.ok(core.cagr(100000, 80000, 3).cagrPercent < 0);
});

test('compound interest: frequency changes the total', () => {
  assert.equal(core.compoundInterest(100000, 10, 2, 1).totalAmount, 121000);
  assert.equal(core.compoundInterest(100000, 10, 2, 4).totalAmount, 121840);
  assert.equal(core.compoundInterest(100000, 10, 2, 12).totalAmount, 122039);
});

test('simple interest: ₹1,00,000 at 10% for 2 years', () => {
  const r = core.simpleInterest(100000, 10, 2);
  assert.equal(r.interest, 20000);
  assert.equal(r.totalAmount, 120000);
});

test('emi: ₹30,00,000 at 8.5% for 20 years', () => {
  const r = core.emi(3000000, 8.5, 20);
  assert.equal(r.monthlyEmi, 26035);
  assert.equal(r.totalInterest, 3248327);
  assert.equal(r.months, 240);
});

test('fd: ₹1,00,000 at 7% for 5 years, compounded quarterly', () => {
  const r = core.fd(100000, 7, 5);
  assert.equal(r.totalAmount, 141478);
  assert.equal(r.interest, 41478);
});

test('epf: ₹30,000 basic for 25 years', () => {
  const r = core.epf(30000, 12, 3.67, 8.25, 25, 0, 0);
  assert.equal(r.totalCorpus, 4439495);
  assert.ok(r.employeeContribution > r.employerContribution);
});

test('income tax: new regime at ₹15,00,000 is ₹97,500; ₹12,00,000 is nil', () => {
  assert.equal(core.incomeTax(1500000, 'new', 0).totalTax, 97500);
  assert.equal(core.incomeTax(1200000, 'new', 0).totalTax, 0);
  assert.ok(core.incomeTax(1500000, 'old', 200000).totalTax < core.incomeTax(1500000, 'old', 0).totalTax);
});

test('in-hand salary: ₹12,00,000 CTC, EPF 21,600, PT 2,400, new regime', () => {
  const r = core.inHandSalary(1200000, 21600, 2400, 'new', 0);
  assert.equal(r.annualInHand, 1176000);
  assert.equal(r.monthlyInHand, 98000);
});

test('gst: exclusive and inclusive at 18%', () => {
  const ex = core.gst(10000, 18, 'exclusive');
  assert.equal(ex.gstAmount, 1800);
  assert.equal(ex.totalAmount, 11800);
  assert.equal(ex.cgst, 900);
  const inc = core.gst(11800, 18, 'inclusive');
  assert.equal(inc.netAmount, 10000);
  assert.equal(inc.gstAmount, 1800);
});

test('percentage: of, whatPercent, change and marks', () => {
  assert.equal(core.percentage(15, 2000, 'of').result, 300);
  assert.equal(core.percentage(50, 200, 'whatPercent').result, 25);
  assert.equal(core.percentage(100, 120, 'change').result, 20);
  assert.equal(core.percentage(320, 400, 'marks').result, 80);
});

test('age: 15 August 2000 on 30 December 2026', () => {
  const r = core.calculateAge('2000-08-15', '2026-12-30');
  assert.equal(r.years, 26);
  assert.equal(r.months, 4);
  assert.equal(r.days, 15);
  assert.equal(r.totalDays, 9633);
  assert.equal(r.daysUntilNextBirthday, 228);
});

test('discount: 20% then 10% on ₹2,000 is 28%, not 30%', () => {
  const r = core.discount(2000, 20, 10);
  assert.equal(r.finalPrice, 1440);
  assert.equal(r.totalSavings, 560);
  assert.equal(r.effectiveDiscountPercent, 28);
});

test('fuel cost: 150 km each way at 15 km/L and ₹100/L', () => {
  const r = core.fuelCost(150, 15, 100, true);
  assert.equal(r.totalDistance, 300);
  assert.equal(r.fuelRequiredLitres, 20);
  assert.equal(r.totalCost, 2000);
  assert.equal(r.costPerKm, 6.67);
});

test('date difference: 1 January to 31 December 2024', () => {
  const ex = core.dateDifference('2024-01-01', '2024-12-31', false);
  assert.equal(ex.totalDays, 365);
  assert.equal(ex.weeks, 52);
  const inc = core.dateDifference('2024-01-01', '2024-12-31', true);
  assert.equal(inc.totalDays, 366);
  assert.equal(core.dateDifference('2024-12-31', '2024-01-01', false).reversed, true);
});

test('swp: ₹10,00,000 at 8% with ₹10,000 a month for 10 years', () => {
  const r = core.swp(1000000, 10000, 8, 10);
  assert.equal(r.totalWithdrawn, 1200000);
  assert.equal(r.finalValue, 390180);
  assert.equal(r.ended, false);
});

test('swp: a withdrawal larger than the corpus ends the plan early', () => {
  const r = core.swp(100000, 20000, 0, 5);
  assert.equal(r.ended, true);
  assert.ok(r.monthsLasted < 60);
});

test('goal: ₹1,00,00,000 in 15 years at 12% needs about ₹19,819 a month', () => {
  const r = core.goal(10000000, 12, 15);
  assert.equal(r.monthlySip, 19819);
  assert.equal(r.invested, 3567352);
});
