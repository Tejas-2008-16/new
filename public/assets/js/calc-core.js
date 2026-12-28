/* calc-core.js — the maths behind the eight Calculatorship calculators.
   Every function here is pure: numbers in, numbers out. No DOM and no
   formatting — calc-ui.js turns the numbers into rupees and labels.
   Each function throws a readable Error when an input is out of range. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CalculatorshipCore = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function round0(n) { return Math.round(n); }
  function round1(n) { return Math.round(n * 10) / 10; }
  function round2(n) { return Math.round(n * 100) / 100; }

  /* 1. BMI -----------------------------------------------------------------
     BMI = weight (kg) ÷ height (m)²
     Categories use the WHO cut-offs. The healthy range is the weight that
     would put the same height at BMI 18.5 and 24.9. */
  function bmi(heightCm, weightKg) {
    if (!(heightCm > 0)) throw new Error('Enter a height greater than zero.');
    if (!(weightKg > 0)) throw new Error('Enter a weight greater than zero.');
    var m = heightCm / 100;
    var value = weightKg / (m * m);
    var category = value < 18.5 ? 'Underweight'
      : value < 25 ? 'Normal weight'
      : value < 30 ? 'Overweight' : 'Obese';
    return {
      bmi: round1(value),
      category: category,
      healthyMin: round1(18.5 * m * m),
      healthyMax: round1(24.9 * m * m)
    };
  }

  /* 2. PPF ------------------------------------------------------------------
     The deposit goes in at the start of each year and earns interest at the
     yearly rate, compounded once a year. A loop keeps the order of events
     right: deposit first, then interest. */
  function ppf(yearly, rate, years) {
    if (!(yearly > 0)) throw new Error('Enter a yearly deposit greater than zero.');
    if (!(rate > 0)) throw new Error('Enter an interest rate greater than zero.');
    if (!(years > 0)) throw new Error('Enter a tenure of at least one year.');
    var balance = 0, invested = 0;
    for (var y = 0; y < years; y++) {
      balance = (balance + yearly) * (1 + rate / 100);
      invested += yearly;
    }
    return {
      maturity: round0(balance),
      invested: round0(invested),
      interest: round0(balance - invested),
      returns: round0(balance - invested)   /* alias: lets the shared donut chart draw it */
    };
  }

  /* 3. RD -------------------------------------------------------------------
     Recurring deposit: a fixed amount every month, interest compounded
     quarterly. The standard closed form treats the monthly instalments as
     an annuity that earns the quarterly rate:
       M = P × [(1 + i)^n − 1] ÷ [1 − (1 + i)^(−1/3)]
     where i = annual rate ÷ 400 and n = number of quarters. */
  function rd(monthly, rate, months) {
    if (!(monthly > 0)) throw new Error('Enter a monthly deposit greater than zero.');
    if (!(months > 0)) throw new Error('Enter a tenure of at least one month.');
    var invested = monthly * months;
    if (!(rate > 0)) return { maturity: round0(invested), invested: round0(invested), interest: 0 };
    var i = rate / 400;
    var n = months / 3;
    var maturity = monthly * (Math.pow(1 + i, n) - 1) / (1 - Math.pow(1 + i, -1 / 3));
    return {
      maturity: round0(maturity),
      invested: round0(invested),
      interest: round0(maturity - invested),
      returns: round0(maturity - invested)  /* alias: lets the shared donut chart draw it */
    };
  }

  /* 4. Home loan eligibility ------------------------------------------------
     The lender first fixes how much of your monthly income can go to EMIs
     (the FOIR). That gives a maximum EMI. The loan is then the EMI formula
     solved for the principal:  P = EMI × [(1 + r)^n − 1] ÷ [r × (1 + r)^n] */
  function homeLoanEligibility(income, existingEmi, rate, years, foirPct) {
    if (!(income > 0)) throw new Error('Enter a monthly income greater than zero.');
    if (!(rate > 0)) throw new Error('Enter an interest rate greater than zero.');
    if (!(years > 0)) throw new Error('Enter a tenure of at least one year.');
    var budget = income * (foirPct / 100) - (existingEmi || 0);
    if (budget <= 0) {
      return { maxEmi: 0, loan: 0, totalInterest: 0, totalPayment: 0 };
    }
    var r = rate / 12 / 100;
    var n = Math.round(years * 12);
    var f = Math.pow(1 + r, n);
    var loan = budget * (f - 1) / (r * f);
    return {
      maxEmi: round0(budget),
      loan: round0(loan),
      totalPayment: round0(budget * n),
      totalInterest: round0(budget * n - loan)
    };
  }

  /* 5. Pregnancy due date ---------------------------------------------------
     Naegele's rule: the due date is the first day of the last menstrual
     period plus 280 days. A cycle longer or shorter than 28 days shifts the
     date by the difference. */
  function pregnancyDueDate(lmpISO, cycleLength) {
    var lmp = new Date(lmpISO + 'T00:00:00');
    if (isNaN(lmp.getTime())) throw new Error('Enter the first day of your last period.');
    var adjust = (cycleLength || 28) - 28;
    var due = new Date(lmp.getTime());
    due.setDate(due.getDate() + 280 + adjust);

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var elapsed = Math.round((today - lmp) / 86400000);
    var daysLeft = Math.round((due - today) / 86400000);

    return {
      dueDate: due,
      daysLeft: daysLeft,
      weeksPregnant: elapsed >= 0 ? Math.floor(elapsed / 7) : 0,
      daysPregnant: elapsed >= 0 ? elapsed % 7 : 0,
      trimester: elapsed < 0 ? '' : elapsed < 91 ? 'First trimester'
        : elapsed < 182 ? 'Second trimester' : 'Third trimester',
      conception: new Date(lmp.getTime() + (14 + adjust) * 86400000)
    };
  }

  /* 6. CGPA to percentage ---------------------------------------------------
     The CBSE convention multiplies the CGPA by 9.5. The multiplier is an
     input because universities differ — some use 9.5, some 10, some 9.5
     only for the final result. */
  function cgpaToPercentage(cgpa, multiplier) {
    if (!(cgpa >= 0 && cgpa <= 10)) throw new Error('CGPA must be between 0 and 10.');
    if (!(multiplier > 0)) throw new Error('Enter a multiplier greater than zero.');
    var percentage = cgpa * multiplier;
    return {
      percentage: round2(percentage),
      grade: percentage >= 90 ? 'A+ / Outstanding'
        : percentage >= 80 ? 'A / Excellent'
        : percentage >= 70 ? 'B+ / Very good'
        : percentage >= 60 ? 'B / Good'
        : percentage >= 50 ? 'C / Average' : 'D / Below average'
    };
  }

  /* 7. Salary hike ----------------------------------------------------------
     A hike is a percentage of the CTC. The monthly figure is just the CTC
     divided by 12 — tax is not modelled here. */
  function salaryHike(ctc, hikePct) {
    if (!(ctc > 0)) throw new Error('Enter a current CTC greater than zero.');
    if (!(hikePct >= 0)) throw new Error('Enter a hike percentage of zero or more.');
    var amount = ctc * hikePct / 100;
    var newCtc = ctc + amount;
    return {
      hikeAmount: round0(amount),
      newCtc: round0(newCtc),
      monthlyNow: round0(ctc / 12),
      monthlyNew: round0(newCtc / 12),
      monthlyIncrease: round0(amount / 12)
    };
  }

  /* 8. Loan prepayment -------------------------------------------------------
     No closed formula fits, so the loan is stepped month by month:
     interest = balance × r, then the balance falls by (EMI + extra) − interest. */
  function loanPrepayment(principal, rate, years, extra) {
    if (!(principal > 0)) throw new Error('Enter a loan amount greater than zero.');
    if (!(rate > 0)) throw new Error('Enter an interest rate greater than zero.');
    if (!(years > 0)) throw new Error('Enter a tenure of at least one year.');
    if (!(extra >= 0)) throw new Error('Enter an extra payment of zero or more.');

    var r = rate / 12 / 100;
    var n = Math.round(years * 12);
    var f = Math.pow(1 + r, n);
    var emi = principal * r * f / (f - 1);
    var baseInterest = emi * n - principal;

    var pay = emi + extra;
    var balance = principal, months = 0, interest = 0;
    while (balance > 0.5 && months < n + 1) {
      var monthInterest = balance * r;
      interest += monthInterest;
      balance = balance + monthInterest - pay;
      months++;
    }
    return {
      emi: round0(emi),
      newMonths: months,
      monthsSaved: n - months,
      interestSaved: round0(Math.max(0, baseInterest - interest)),
      newInterest: round0(interest),
      baseInterest: round0(baseInterest)
    };
  }

  return {
    bmi: bmi,
    ppf: ppf,
    rd: rd,
    homeLoanEligibility: homeLoanEligibility,
    pregnancyDueDate: pregnancyDueDate,
    cgpaToPercentage: cgpaToPercentage,
    salaryHike: salaryHike,
    loanPrepayment: loanPrepayment
  };
}));
