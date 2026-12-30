/* calc-core.js — the pure maths behind every calculator on the site.
 *
 * No DOM, no formatting, no side effects: each function takes plain numbers
 * and returns a plain object. The page scripts in assets/js/pages/ read the
 * form, call one of these, and render what comes back. Because nothing here
 * touches the page, the same file is imported by the Node tests.
 *
 * Statutory figures (tax slabs, PPF rate, EPF rate) are constants below and
 * are repeated in the page copy with the date they were checked.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CalculatorshipCore = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---- shared helpers -------------------------------------------------- */

  function round0(n) { return Math.round(n); }
  function round1(n) { return Math.round(n * 10) / 10; }
  function round2(n) { return Math.round(n * 100) / 100; }

  function positive(value, name) {
    if (!(value > 0)) throw new Error('Enter ' + name + ' greater than zero.');
    return value;
  }

  /* ---- statutory constants (checked December 2026) ---------------------- */

  var PPF_RATE = 7.1;              /* Ministry of Finance, quarterly notification */
  var EPF_RATE = 8.25;             /* EPFO, FY 2025-26 rate */
  var NEW_STD_DEDUCTION = 75000;   /* FY 2026-27, new regime */
  var NEW_REBATE_LIMIT = 1200000;  /* Section 156, Income-tax Act 2025 */
  var NEW_SLABS = [
    [400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15],
    [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]
  ];
  var OLD_SLABS = [[250000, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]];
  var CESS = 0.04;

  /* ---- 1. SIP ----------------------------------------------------------- */

  function sip(monthly, annualRate, years, stepUpPercent) {
    positive(monthly, 'a monthly investment');
    positive(annualRate, 'an annual rate');
    positive(years, 'a period of years');
    var stepUp = Number.isFinite(stepUpPercent) ? stepUpPercent : 0;
    var r = annualRate / 12 / 100;
    var months = Math.round(years * 12);
    var invested = 0, corpus = 0, current = monthly;

    for (var m = 1; m <= months; m++) {
      if (m > 1 && (m - 1) % 12 === 0 && stepUp > 0) current = current * (1 + stepUp / 100);
      invested += current;
      corpus = (corpus + current) * (1 + r);
    }
    return {
      invested: round0(invested),
      returns: round0(corpus - invested),
      totalValue: round0(corpus)
    };
  }

  /* ---- 2. Lumpsum ------------------------------------------------------- */

  function lumpsum(principal, annualRate, years) {
    positive(principal, 'an investment amount');
    positive(annualRate, 'an annual rate');
    positive(years, 'a period of years');
    var totalValue = principal * Math.pow(1 + annualRate / 100, years);
    return {
      invested: round0(principal),
      returns: round0(totalValue - principal),
      totalValue: round0(totalValue)
    };
  }

  /* ---- 3. CAGR ---------------------------------------------------------- */

  function cagr(initialValue, finalValue, years) {
    positive(initialValue, 'an initial value');
    positive(finalValue, 'a final value');
    positive(years, 'a period of years');
    return {
      cagrPercent: round2((Math.pow(finalValue / initialValue, 1 / years) - 1) * 100),
      absoluteReturn: round0(finalValue - initialValue)
    };
  }

  /* ---- 4. Compound interest --------------------------------------------- */

  function compoundInterest(principal, annualRate, years, frequency) {
    positive(principal, 'a principal amount');
    positive(annualRate, 'an annual rate');
    positive(years, 'a period of years');
    var n = frequency || 1;
    var amount = principal * Math.pow(1 + annualRate / (100 * n), n * years);
    return {
      principal: round0(principal),
      interest: round0(amount - principal),
      totalAmount: round0(amount)
    };
  }

  /* ---- 5. Simple interest ----------------------------------------------- */

  function simpleInterest(principal, annualRate, years) {
    positive(principal, 'a principal amount');
    positive(annualRate, 'an annual rate');
    positive(years, 'a period of years');
    var interest = (principal * annualRate * years) / 100;
    return {
      principal: round0(principal),
      interest: round0(interest),
      totalAmount: round0(principal + interest)
    };
  }

  /* ---- 6. EMI ----------------------------------------------------------- */

  function emi(principal, annualRate, years) {
    positive(principal, 'a loan amount');
    positive(annualRate, 'an interest rate');
    positive(years, 'a tenure of years');
    var r = annualRate / 12 / 100;
    var n = Math.round(years * 12);
    var f = Math.pow(1 + r, n);
    var monthly = principal * r * f / (f - 1);
    return {
      monthlyEmi: round0(monthly),
      principal: round0(principal),
      totalInterest: round0(monthly * n - principal),
      totalPayment: round0(monthly * n),
      months: n
    };
  }

  /* ---- 7. Fixed deposit (quarterly compounding by default) -------------- */

  function fd(principal, annualRate, years, frequency) {
    return compoundInterest(principal, annualRate, years, frequency || 4);
  }

  /* ---- 8. Recurring deposit ---------------------------------------------
     A fixed amount every month, interest compounded quarterly:
       M = P × [(1 + i)^n − 1] ÷ [1 − (1 + i)^(−1/3)]
     where i = annual rate ÷ 400 and n = number of quarters. */

  function rd(monthly, rate, months) {
    positive(monthly, 'a monthly deposit');
    positive(months, 'a tenure of months');
    var invested = monthly * months;
    if (!(rate > 0)) return { maturity: round0(invested), invested: round0(invested), interest: 0, returns: 0 };
    var i = rate / 400;
    var n = months / 3;
    var maturity = monthly * (Math.pow(1 + i, n) - 1) / (1 - Math.pow(1 + i, -1 / 3));
    return {
      maturity: round0(maturity),
      invested: round0(invested),
      interest: round0(maturity - invested),
      returns: round0(maturity - invested)
    };
  }

  /* ---- 9. PPF -----------------------------------------------------------
     Deposit at the start of each year, interest compounded once a year. */

  function ppf(yearly, rate, years) {
    positive(yearly, 'a yearly deposit');
    positive(rate, 'an interest rate');
    positive(years, 'a tenure of years');
    var balance = 0, invested = 0;
    for (var y = 0; y < years; y++) {
      balance = (balance + yearly) * (1 + rate / 100);
      invested += yearly;
    }
    return {
      maturity: round0(balance),
      invested: round0(invested),
      interest: round0(balance - invested),
      returns: round0(balance - invested)
    };
  }

  /* ---- 10. EPF ----------------------------------------------------------
     Employee share and employer share are credited monthly and earn
     interest on the balance before the month's credit (EPF Scheme 2026,
     para 42(1)(a)(iii)); interest is credited once a year. */

  function epf(basicMonthly, employeePct, employerPct, annualRate, years, salaryGrowth, openingBalance) {
    positive(basicMonthly, 'a basic salary');
    var empPct = Number.isFinite(employeePct) ? employeePct : 12;
    var erPct = Number.isFinite(employerPct) ? employerPct : 3.67;
    var rate = (Number.isFinite(annualRate) ? annualRate : EPF_RATE) / 100;
    var yrs = years || 25;
    var growth = (Number.isFinite(salaryGrowth) ? salaryGrowth : 0) / 100;
    var balance = Number.isFinite(openingBalance) && openingBalance > 0 ? openingBalance : 0;
    var totalEmployee = 0, totalEmployer = 0;
    var salary = basicMonthly;
    var monthlyRate = rate / 12;

    for (var y = 1; y <= yrs; y++) {
      var monthlyEmp = salary * (empPct / 100);
      var monthlyEr = salary * (erPct / 100);
      var yearInterest = 0;
      for (var m = 1; m <= 12; m++) {
        yearInterest += balance * monthlyRate;
        balance += monthlyEmp + monthlyEr;
        totalEmployee += monthlyEmp;
        totalEmployer += monthlyEr;
      }
      balance += yearInterest;
      salary = salary * (1 + growth);
    }
    return {
      employeeContribution: round0(totalEmployee),
      employerContribution: round0(totalEmployer),
      totalCorpus: round0(balance)
    };
  }

  /* ---- 11. Income tax ---------------------------------------------------- */

  function slabTax(income, slabs) {
    var tax = 0, prev = 0;
    for (var i = 0; i < slabs.length; i++) {
      var cap = slabs[i][0], rate = slabs[i][1];
      if (income > prev) {
        var slice = Math.min(income, cap) - prev;
        if (slice > 0) tax += slice * rate;
      }
      prev = cap;
      if (income <= cap) break;
    }
    return tax;
  }

  function incomeTax(annualIncome, regime, deductions) {
    positive(annualIncome, 'an annual income');
    var reg = regime === 'old' ? 'old' : 'new';
    var stdDed = reg === 'new' ? NEW_STD_DEDUCTION : 50000;
    var extraDed = reg === 'old' ? (deductions || 0) : 0;
    var taxable = Math.max(0, annualIncome - stdDed - extraDed);
    var slabs = reg === 'new' ? NEW_SLABS : OLD_SLABS;

    var tax = slabTax(taxable, slabs);
    if (reg === 'new') {
      if (taxable <= NEW_REBATE_LIMIT) tax = 0;
      else if (tax > taxable - NEW_REBATE_LIMIT) tax = taxable - NEW_REBATE_LIMIT; /* marginal relief */
    } else if (taxable <= 500000) {
      tax = 0;
    }
    var cess = (tax) * CESS;
    var totalTax = round0(tax + cess);
    return {
      taxableIncome: round0(taxable),
      baseTax: round0(tax),
      cess: round0(cess),
      totalTax: totalTax,
      takeHome: round0(annualIncome - totalTax)
    };
  }

  /* ---- 12. In-hand salary ------------------------------------------------ */

  function inHandSalary(annualCtc, epfAnnual, professionalTax, regime, employerPfAnnual) {
    positive(annualCtc, 'an annual CTC');
    var epfAmt = Number.isFinite(epfAnnual) ? epfAnnual : 21600;
    var ptAmt = Number.isFinite(professionalTax) ? professionalTax : 2400;
    var erPfAmt = Number.isFinite(employerPfAnnual) && employerPfAnnual > 0 ? employerPfAnnual : 0;
    var grossTaxableSalary = Math.max(0, annualCtc - erPfAmt);
    var taxRes = incomeTax(grossTaxableSalary, regime || 'new', 0);
    var annualInHand = Math.max(0, grossTaxableSalary - epfAmt - ptAmt - taxRes.totalTax);
    return {
      annualCtc: round0(annualCtc),
      employerPf: round0(erPfAmt),
      grossTaxableSalary: round0(grossTaxableSalary),
      annualTax: taxRes.totalTax,
      annualInHand: round0(annualInHand),
      monthlyInHand: round0(annualInHand / 12)
    };
  }

  /* ---- 13. GST ----------------------------------------------------------- */

  function gst(amount, gstRate, mode) {
    positive(amount, 'an amount');
    if (!(gstRate >= 0)) throw new Error('Enter a GST rate of zero or more.');
    if (mode === 'inclusive') {
      var base = amount / (1 + gstRate / 100);
      var gstAmt = amount - base;
      return {
        netAmount: round2(base), gstAmount: round2(gstAmt),
        cgst: round2(gstAmt / 2), sgst: round2(gstAmt / 2), totalAmount: round2(amount)
      };
    }
    var exclusive = (amount * gstRate) / 100;
    return {
      netAmount: round2(amount), gstAmount: round2(exclusive),
      cgst: round2(exclusive / 2), sgst: round2(exclusive / 2), totalAmount: round2(amount + exclusive)
    };
  }

  /* ---- 14. Percentage ---------------------------------------------------- */

  function percentage(a, b, mode) {
    if (typeof a !== 'number' || !Number.isFinite(a)) throw new Error('First value must be a valid number');
    if (typeof b !== 'number' || !Number.isFinite(b)) throw new Error('Second value must be a valid number');
    if (mode === 'of') return { result: round2((a / 100) * b), unit: '' };
    if (mode === 'whatPercent') {
      if (b === 0) throw new Error('Total value cannot be zero');
      return { result: round2((a / b) * 100), unit: '%' };
    }
    if (mode === 'change') {
      if (a === 0) throw new Error('Initial value cannot be zero');
      return { result: round2(((b - a) / a) * 100), diff: round2(b - a), unit: '%' };
    }
    if (mode === 'marks') {
      if (b <= 0) throw new Error('Maximum marks must be greater than zero');
      if (a < 0) throw new Error('Marks obtained cannot be negative');
      return { result: round2((a / b) * 100), unit: '%' };
    }
    throw new Error('Invalid percentage mode');
  }

  /* ---- 15. BMI ----------------------------------------------------------- */

  function bmi(heightCm, weightKg) {
    positive(heightCm, 'a height');
    positive(weightKg, 'a weight');
    var m = heightCm / 100;
    var value = weightKg / (m * m);
    return {
      bmi: round1(value),
      category: value < 18.5 ? 'Underweight' : value < 25 ? 'Normal weight' : value < 30 ? 'Overweight' : 'Obese',
      healthyMin: round1(18.5 * m * m),
      healthyMax: round1(24.9 * m * m)
    };
  }

  /* ---- 16. Pregnancy due date (Naegele's rule) --------------------------- */

  function pregnancyDueDate(lmpISO, cycleLength) {
    var lmp = new Date(lmpISO + 'T00:00:00');
    if (isNaN(lmp.getTime())) throw new Error('Enter the first day of your last period.');
    var adjust = (cycleLength || 28) - 28;
    var due = new Date(lmp.getTime());
    due.setDate(due.getDate() + 280 + adjust);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var elapsed = Math.round((today - lmp) / 86400000);
    return {
      dueDate: due,
      daysLeft: Math.round((due - today) / 86400000),
      weeksPregnant: elapsed >= 0 ? Math.floor(elapsed / 7) : 0,
      daysPregnant: elapsed >= 0 ? elapsed % 7 : 0,
      trimester: elapsed < 0 ? '' : elapsed < 91 ? 'First trimester' : elapsed < 182 ? 'Second trimester' : 'Third trimester'
    };
  }

  /* ---- 17. CGPA to percentage -------------------------------------------- */

  function cgpaToPercentage(cgpa, multiplier) {
    if (!(cgpa >= 0 && cgpa <= 10)) throw new Error('CGPA must be between 0 and 10.');
    positive(multiplier, 'a multiplier');
    var p = cgpa * multiplier;
    return {
      percentage: round2(p),
      grade: p >= 90 ? 'A+ / Outstanding' : p >= 80 ? 'A / Excellent' : p >= 70 ? 'B+ / Very good'
        : p >= 60 ? 'B / Good' : p >= 50 ? 'C / Average' : 'D / Below average'
    };
  }

  /* ---- 18. Salary hike ---------------------------------------------------- */

  function salaryHike(ctc, hikePct) {
    positive(ctc, 'a current CTC');
    if (!(hikePct >= 0)) throw new Error('Enter a hike percentage of zero or more.');
    var amount = ctc * hikePct / 100;
    var newCtc = ctc + amount;
    return {
      hikeAmount: round0(amount), newCtc: round0(newCtc),
      monthlyNow: round0(ctc / 12), monthlyNew: round0(newCtc / 12), monthlyIncrease: round0(amount / 12)
    };
  }

  /* ---- 19. Loan prepayment ------------------------------------------------
     No closed formula fits, so the loan is stepped month by month. */

  function loanPrepayment(principal, rate, years, extra) {
    positive(principal, 'a loan amount');
    positive(rate, 'an interest rate');
    positive(years, 'a tenure of years');
    if (!(extra >= 0)) throw new Error('Enter an extra payment of zero or more.');
    var r = rate / 12 / 100;
    var n = Math.round(years * 12);
    var f = Math.pow(1 + r, n);
    var monthly = principal * r * f / (f - 1);
    var baseInterest = monthly * n - principal;
    var pay = monthly + extra;
    var balance = principal, months = 0, interest = 0;
    while (balance > 0.5 && months < n + 1) {
      var monthInterest = balance * r;
      interest += monthInterest;
      balance = balance + monthInterest - pay;
      months++;
    }
    return {
      emi: round0(monthly), newMonths: months, monthsSaved: n - months,
      interestSaved: round0(Math.max(0, baseInterest - interest)),
      newInterest: round0(interest), baseInterest: round0(baseInterest)
    };
  }

  /* ---- 20. Home loan eligibility ------------------------------------------
     FOIR fixes the maximum EMI; the loan is the EMI formula solved for P. */

  function homeLoanEligibility(income, existingEmi, rate, years, foirPct) {
    positive(income, 'a monthly income');
    positive(rate, 'an interest rate');
    positive(years, 'a tenure of years');
    var budget = income * (foirPct / 100) - (existingEmi || 0);
    if (budget <= 0) return { maxEmi: 0, loan: 0, totalInterest: 0, totalPayment: 0 };
    var r = rate / 12 / 100;
    var n = Math.round(years * 12);
    var f = Math.pow(1 + r, n);
    var loan = budget * (f - 1) / (r * f);
    return {
      maxEmi: round0(budget), loan: round0(loan),
      totalPayment: round0(budget * n), totalInterest: round0(budget * n - loan)
    };
  }

  /* ---- 21. SWP ------------------------------------------------------------
     The corpus earns the monthly rate, then the withdrawal is taken out.
     If a withdrawal is larger than the balance left, the plan ends there. */

  function swp(corpus, withdrawal, annualRate, years) {
    positive(corpus, 'a starting corpus');
    positive(withdrawal, 'a monthly withdrawal');
    if (!(annualRate >= 0)) throw new Error('Enter a return rate of zero or more.');
    positive(years, 'a period of years');
    var r = annualRate / 12 / 100;
    var n = Math.round(years * 12);
    var balance = corpus, totalWithdrawn = 0, monthsLasted = 0, ended = false;

    for (var m = 1; m <= n; m++) {
      balance = balance * (1 + r);
      if (balance < withdrawal) { totalWithdrawn += balance; balance = 0; monthsLasted = m; ended = true; break; }
      balance -= withdrawal;
      totalWithdrawn += withdrawal;
      monthsLasted = m;
    }
    return {
      corpus: round0(corpus),
      totalWithdrawn: round0(totalWithdrawn),
      finalValue: round0(balance),
      monthsLasted: monthsLasted,
      ended: ended
    };
  }

  /* ---- 22. Goal-based SIP --------------------------------------------------
     The SIP formula solved for the monthly payment:
       P = FV ÷ [ ((1 + r)^n − 1) ÷ r × (1 + r) ] */

  function goal(target, annualRate, years) {
    positive(target, 'a target amount');
    positive(annualRate, 'an annual rate');
    positive(years, 'a period of years');
    var r = annualRate / 12 / 100;
    var n = Math.round(years * 12);
    var factor = ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    var monthly = target / factor;
    var invested = monthly * n;
    return {
      monthlySip: round0(monthly),
      invested: round0(invested),
      returns: round0(target - invested),
      target: round0(target)
    };
  }

  /* ---- 23. Age ------------------------------------------------------------
     Calendar arithmetic in UTC so time zones cannot shift a birthday. */

  function isLeapYear(y) { return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }

  function daysInMonth(y, m) {
    return [31, isLeapYear(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  }

  function parseISODate(str) {
    if (typeof str !== 'string') return null;
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
    if (!match) return null;
    var y = Number(match[1]), m = Number(match[2]), d = Number(match[3]);
    if (y < 1 || y > 9999 || m < 1 || m > 12) return null;
    if (d < 1 || d > daysInMonth(y, m)) return null;
    return { y: y, m: m, d: d };
  }

  function dayNumber(date) { return Math.floor(Date.UTC(date.y, date.m - 1, date.d) / 86400000); }

  function compareDates(a, b) {
    if (a.y !== b.y) return a.y - b.y;
    if (a.m !== b.m) return a.m - b.m;
    return a.d - b.d;
  }

  function addMonthsClamped(date, totalMonths) {
    var zero = (date.m - 1) + totalMonths;
    var y = date.y + Math.floor(zero / 12);
    var m = (zero % 12) + 1;
    var d = Math.min(date.d, daysInMonth(y, m));
    return { y: y, m: m, d: d };
  }

  function diffCalendarYMD(start, end) {
    var months = (end.y - start.y) * 12 + (end.m - start.m);
    var probe = addMonthsClamped(start, months);
    if (compareDates(probe, end) > 0) { months--; probe = addMonthsClamped(start, months); }
    return { years: Math.floor(months / 12), months: months % 12, days: dayNumber(end) - dayNumber(probe) };
  }

  function birthdayInYear(dob, year) {
    if (dob.m === 2 && dob.d === 29 && !isLeapYear(year)) return { y: year, m: 2, d: 28 };
    return { y: year, m: dob.m, d: dob.d };
  }

  function calculateAge(dobStr, asOfStr) {
    var dob = parseISODate(dobStr);
    if (!dob) throw new Error('Please enter a valid date of birth.');
    var asOf = parseISODate(asOfStr);
    if (!asOf) throw new Error('Please enter a valid "as of" date.');
    if (compareDates(dob, asOf) > 0) throw new Error('Date of birth cannot be later than the selected date.');

    var ymd = diffCalendarYMD(dob, asOf);
    var next = birthdayInYear(dob, asOf.y);
    if (compareDates(next, asOf) <= 0) next = birthdayInYear(dob, asOf.y + 1);
    return {
      years: ymd.years, months: ymd.months, days: ymd.days,
      totalDays: dayNumber(asOf) - dayNumber(dob),
      daysUntilNextBirthday: dayNumber(next) - dayNumber(asOf)
    };
  }

  /* ---- 24. Discount -------------------------------------------------------- */

  function discount(originalPrice, discountPercent, extraDiscountPercent) {
    if (!(originalPrice >= 0)) throw new Error('Original price must be zero or more.');
    if (!(discountPercent >= 0 && discountPercent <= 100)) throw new Error('Discount must be between 0 and 100.');
    var extra = Number.isFinite(extraDiscountPercent) ? extraDiscountPercent : 0;
    if (!(extra >= 0 && extra <= 100)) throw new Error('Additional discount must be between 0 and 100.');
    var first = originalPrice * discountPercent / 100;
    var afterFirst = originalPrice - first;
    var second = afterFirst * extra / 100;
    var finalPrice = afterFirst - second;
    var savings = first + second;
    return {
      originalPrice: round2(originalPrice), firstDiscount: round2(first), priceAfterFirst: round2(afterFirst),
      secondDiscount: round2(second), totalSavings: round2(savings), finalPrice: round2(finalPrice),
      effectiveDiscountPercent: originalPrice > 0 ? round2(savings / originalPrice * 100) : 0
    };
  }

  /* ---- 25. Fuel cost --------------------------------------------------------- */

  function fuelCost(distanceKm, mileageKmPerLitre, fuelPricePerLitre, isRoundTrip) {
    positive(distanceKm, 'a distance');
    positive(mileageKmPerLitre, 'a mileage');
    positive(fuelPricePerLitre, 'a fuel price');
    var totalDistance = isRoundTrip ? distanceKm * 2 : distanceKm;
    var litres = totalDistance / mileageKmPerLitre;
    var cost = litres * fuelPricePerLitre;
    return {
      totalDistance: round2(totalDistance),
      fuelRequiredLitres: round2(litres),
      totalCost: round2(cost),
      costPerKm: round2(cost / totalDistance),
      isRoundTrip: Boolean(isRoundTrip)
    };
  }

  /* ---- 26. Date difference ---------------------------------------------------- */

  function dateDifference(startStr, endStr, inclusive) {
    var start = parseISODate(startStr);
    if (!start) throw new Error('Please enter a valid start date.');
    var end = parseISODate(endStr);
    if (!end) throw new Error('Please enter a valid end date.');
    var reversed = false;
    if (compareDates(start, end) > 0) { var t = start; start = end; end = t; reversed = true; }
    var totalDays = dayNumber(end) - dayNumber(start);
    var effectiveEnd = end;
    if (inclusive) {
      totalDays += 1;
      var nextDay = end.d + 1, nextMonth = end.m, nextYear = end.y;
      if (nextDay > daysInMonth(nextYear, nextMonth)) { nextDay = 1; nextMonth++; if (nextMonth > 12) { nextMonth = 1; nextYear++; } }
      effectiveEnd = { y: nextYear, m: nextMonth, d: nextDay };
    }
    var ymd = diffCalendarYMD(start, effectiveEnd);
    return {
      years: ymd.years, months: ymd.months, days: ymd.days,
      totalDays: totalDays, weeks: Math.floor(totalDays / 7), remainingDays: totalDays % 7,
      inclusive: Boolean(inclusive), reversed: reversed
    };
  }

  /* ---- export --------------------------------------------------------------- */

  return {
    sip: sip, lumpsum: lumpsum, cagr: cagr,
    compoundInterest: compoundInterest, simpleInterest: simpleInterest,
    emi: emi, fd: fd, rd: rd, ppf: ppf, epf: epf,
    incomeTax: incomeTax, inHandSalary: inHandSalary, gst: gst, percentage: percentage,
    bmi: bmi, pregnancyDueDate: pregnancyDueDate, cgpaToPercentage: cgpaToPercentage,
    salaryHike: salaryHike, loanPrepayment: loanPrepayment, homeLoanEligibility: homeLoanEligibility,
    swp: swp, goal: goal,
    calculateAge: calculateAge, discount: discount, fuelCost: fuelCost, dateDifference: dateDifference,
    /* constants, so the pages and tests read the same numbers */
    constants: { PPF_RATE: PPF_RATE, EPF_RATE: EPF_RATE, NEW_STD_DEDUCTION: NEW_STD_DEDUCTION, NEW_REBATE_LIMIT: NEW_REBATE_LIMIT }
  };
}));
