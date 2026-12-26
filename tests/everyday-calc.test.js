/* everyday-calc.test.js — Unit & regression tests for Age, Discount, Fuel Cost, and Date Difference calculators */
const test = require('node:test');
const assert = require('node:assert/strict');
const calc = require('../public/assets/js/everyday-calc.js');

test('Age: normal calculation matches worked example (2000-01-15 to 2026-12-22)', () => {
  const res = calc.calculateAge('2000-01-15', '2026-12-22');
  assert.equal(res.years, 26);
  assert.equal(res.months, 11);
  assert.equal(res.days, 7);
  assert.equal(res.totalDays, 9838);
  assert.equal(res.nextBirthday, '2027-01-15');
  assert.equal(res.daysUntilNextBirthday, 24);
  assert.equal(res.nextBirthdayAdjustedLeapDay, false);
});

test('Age: leap-year birthday (29 Feb 2000) in non-leap and leap years', () => {
  const inNonLeap = calc.calculateAge('2000-02-29', '2025-03-01');
  assert.equal(inNonLeap.years, 25);
  assert.equal(inNonLeap.nextBirthday, '2026-02-28');
  assert.equal(inNonLeap.nextBirthdayAdjustedLeapDay, true);

  const beforeLeap = calc.calculateAge('2000-02-29', '2028-01-10');
  assert.equal(beforeLeap.nextBirthday, '2028-02-29');
  assert.equal(beforeLeap.nextBirthdayAdjustedLeapDay, false);
});

test('Age: rejects future DOB and invalid calendar dates', () => {
  assert.throws(() => calc.calculateAge('2030-01-01', '2026-12-22'), /cannot be later/);
  assert.throws(() => calc.calculateAge('2023-02-29', '2026-12-22'), /valid date of birth/);
  assert.throws(() => calc.calculateAge('', '2026-12-22'), /valid date of birth/);
});

test('Discount: single and stacked sequential discounts', () => {
  const single = calc.calculateDiscount(2000, 20, 0);
  assert.equal(single.firstDiscount, 400);
  assert.equal(single.totalSavings, 400);
  assert.equal(single.finalPrice, 1600);
  assert.equal(single.effectiveDiscountPercent, 20);

  const stacked = calc.calculateDiscount(2000, 20, 10);
  assert.equal(stacked.firstDiscount, 400);
  assert.equal(stacked.priceAfterFirst, 1600);
  assert.equal(stacked.secondDiscount, 160);
  assert.equal(stacked.totalSavings, 560);
  assert.equal(stacked.finalPrice, 1440);
  assert.equal(stacked.effectiveDiscountPercent, 28);
});

test('Discount: decimal percentages and invalid inputs', () => {
  const dec = calc.calculateDiscount(999, 12.5, 0);
  assert.equal(dec.firstDiscount, 124.88);
  assert.equal(dec.finalPrice, 874.13);
  assert.throws(() => calc.calculateDiscount(-10, 10, 0), /non-negative/);
  assert.throws(() => calc.calculateDiscount(100, 101, 0), /between 0 and 100/);
  assert.throws(() => calc.calculateDiscount(100, -5, 0), /between 0 and 100/);
  assert.throws(() => calc.calculateDiscount(100, 10, 150), /between 0 and 100/);
});

test('Fuel Cost: one-way, round-trip, and validation', () => {
  const oneWay = calc.calculateFuelCost(150, 15, 100, false);
  assert.equal(oneWay.totalDistance, 150);
  assert.equal(oneWay.fuelRequiredLitres, 10);
  assert.equal(oneWay.totalCost, 1000);
  assert.equal(oneWay.costPerKm, 6.67);

  const roundTrip = calc.calculateFuelCost(150, 15, 100, true);
  assert.equal(roundTrip.totalDistance, 300);
  assert.equal(roundTrip.fuelRequiredLitres, 20);
  assert.equal(roundTrip.totalCost, 2000);
  assert.equal(roundTrip.costPerKm, 6.67);

  assert.throws(() => calc.calculateFuelCost(0, 15, 100, false), /greater than zero/);
  assert.throws(() => calc.calculateFuelCost(100, 0, 100, false), /greater than zero/);
  assert.throws(() => calc.calculateFuelCost(100, 15, -5, false), /greater than zero/);
});

test('Date Difference: leap year exclusive vs inclusive and reverse order', () => {
  const ex = calc.calculateDateDifference('2024-01-01', '2024-12-31', false);
  assert.equal(ex.totalDays, 365);
  assert.equal(ex.years, 0);
  assert.equal(ex.months, 11);
  assert.equal(ex.days, 30);
  assert.equal(ex.weeks, 52);
  assert.equal(ex.remainingDays, 1);
  assert.equal(ex.reversed, false);

  const inc = calc.calculateDateDifference('2024-01-01', '2024-12-31', true);
  assert.equal(inc.totalDays, 366);
  assert.equal(inc.years, 1);
  assert.equal(inc.months, 0);
  assert.equal(inc.days, 0);
  assert.equal(inc.weeks, 52);
  assert.equal(inc.remainingDays, 2);

  const rev = calc.calculateDateDifference('2024-12-31', '2024-01-01', false);
  assert.equal(rev.totalDays, 365);
  assert.equal(rev.reversed, true);

  assert.throws(() => calc.calculateDateDifference('2025-02-29', '2025-03-01', false), /valid start date/);
  assert.throws(() => calc.calculateDateDifference('2024-01-01', 'invalid', false), /valid end date/);
});

test('Date Difference & Age: month-end and leap-year boundary regression (I-01)', () => {
  // 1. 2025-01-31 to 2025-03-01 (non-leap year; previously returned 0y 1m -2d)
  const r1 = calc.calculateDateDifference('2025-01-31', '2025-03-01', false);
  assert.deepEqual(
    { y: r1.years, m: r1.months, d: r1.days, total: r1.totalDays },
    { y: 0, m: 1, d: 1, total: 29 }
  );

  // 2. 2025-01-31 to 2025-02-28 (clamped month-end)
  const r2 = calc.calculateDateDifference('2025-01-31', '2025-02-28', false);
  assert.deepEqual(
    { y: r2.years, m: r2.months, d: r2.days, total: r2.totalDays },
    { y: 0, m: 1, d: 0, total: 28 }
  );

  // 3. 2024-01-31 to 2024-03-01 (leap year)
  const r3 = calc.calculateDateDifference('2024-01-31', '2024-03-01', false);
  assert.deepEqual(
    { y: r3.years, m: r3.months, d: r3.days, total: r3.totalDays },
    { y: 0, m: 1, d: 1, total: 30 }
  );

  // 4. 2024-02-29 to 2025-03-01 (leap day across non-leap year)
  const r4 = calc.calculateDateDifference('2024-02-29', '2025-03-01', false);
  assert.deepEqual(
    { y: r4.years, m: r4.months, d: r4.days, total: r4.totalDays },
    { y: 1, m: 0, d: 1, total: 366 }
  );

  // 5. Reverse order
  const r5 = calc.calculateDateDifference('2025-03-01', '2025-01-31', false);
  assert.equal(r5.reversed, true);
  assert.deepEqual(
    { y: r5.years, m: r5.months, d: r5.days, total: r5.totalDays },
    { y: 0, m: 1, d: 1, total: 29 }
  );

  // 6. Inclusive vs exclusive on 2025-01-31 to 2025-03-01
  const r6 = calc.calculateDateDifference('2025-01-31', '2025-03-01', true);
  assert.deepEqual(
    { y: r6.years, m: r6.months, d: r6.days, total: r6.totalDays },
    { y: 0, m: 1, d: 2, total: 30 }
  );

  // 7. Same-day exclusive and inclusive
  const r7Ex = calc.calculateDateDifference('2026-12-22', '2026-12-22', false);
  assert.deepEqual({ y: r7Ex.years, m: r7Ex.months, d: r7Ex.days, total: r7Ex.totalDays }, { y: 0, m: 0, d: 0, total: 0 });
  const r7In = calc.calculateDateDifference('2026-12-22', '2026-12-22', true);
  assert.deepEqual({ y: r7In.years, m: r7In.months, d: r7In.days, total: r7In.totalDays }, { y: 0, m: 0, d: 1, total: 1 });

  // Age calculator parity (no negative days)
  const age = calc.calculateAge('2025-01-31', '2025-03-01');
  assert.deepEqual({ y: age.years, m: age.months, d: age.days, total: age.totalDays }, { y: 0, m: 1, d: 1, total: 29 });
});
