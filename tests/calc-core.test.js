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
