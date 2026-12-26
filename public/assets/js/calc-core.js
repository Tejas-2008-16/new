/* calc-core.js — Pure, documented math functions for 19 core Calculatorship calculators (plus standalone gold-jewellery-calc.js = 20 total) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./rates.js'));
  } else {
    root.CalculatorshipCore = factory(root.CalculatorshipRates || {});
  }
}(typeof self !== 'undefined' ? self : this, function (rates) {
  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function round0(n) {
    return Math.round(n);
  }

  function assertPositive(val, name) {
    if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) {
      throw new Error(name + ' must be a non-negative number');
    }
  }

  /**
   * 1. SIP Calculator (beginning-of-period monthly annuity, optional annual step-up)
   */
  function sip(monthlyInvestment, annualRate, years, stepUpPercent) {
    assertPositive(monthlyInvestment, 'Monthly investment');
    assertPositive(annualRate, 'Annual rate');
    assertPositive(years, 'Years');
    var stepUp = Number.isFinite(stepUpPercent) ? stepUpPercent : 0;
    var r = annualRate / 12 / 100;
    var months = Math.round(years * 12);
    var invested = 0;
    var corpus = 0;
    var currentMonthly = monthlyInvestment;

    for (var m = 1; m <= months; m++) {
      if (m > 1 && (m - 1) % 12 === 0 && stepUp > 0) {
        currentMonthly = currentMonthly * (1 + stepUp / 100);
      }
      invested += currentMonthly;
      corpus = (corpus + currentMonthly) * (1 + r);
    }
    return {
      invested: round0(invested),
      returns: round0(corpus - invested),
      totalValue: round0(corpus)
    };
  }

  /**
   * 2. Lumpsum Calculator
   */
  function lumpsum(principal, annualRate, years) {
    assertPositive(principal, 'Principal');
    assertPositive(annualRate, 'Annual rate');
    assertPositive(years, 'Years');
    var totalValue = principal * Math.pow(1 + annualRate / 100, years);
    return {
      invested: round0(principal),
      returns: round0(totalValue - principal),
      totalValue: round0(totalValue)
    };
  }

  /**
   * 3. CAGR Calculator
   */
  function cagr(initialValue, finalValue, years) {
    if (initialValue <= 0 || finalValue <= 0 || years <= 0) {
      throw new Error('Initial value, final value, and years must be greater than zero');
    }
    var rate = (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100;
    return {
      cagrPercent: round2(rate),
      absoluteReturn: round0(finalValue - initialValue)
    };
  }

  /**
   * 4. Compound Interest Calculator
   */
  function compoundInterest(principal, annualRate, years, frequency) {
    assertPositive(principal, 'Principal');
    assertPositive(annualRate, 'Annual rate');
    assertPositive(years, 'Years');
    var n = frequency || 1;
    var amount = principal * Math.pow(1 + annualRate / (100 * n), n * years);
    return {
      principal: round0(principal),
      interest: round0(amount - principal),
      totalAmount: round0(amount)
    };
  }

  /**
   * 5. Simple Interest Calculator
   */
  function simpleInterest(principal, annualRate, years) {
    assertPositive(principal, 'Principal');
    assertPositive(annualRate, 'Annual rate');
    assertPositive(years, 'Years');
    var interest = (principal * annualRate * years) / 100;
    return {
      principal: round0(principal),
      interest: round0(interest),
      totalAmount: round0(principal + interest)
    };
  }

  /**
   * 6. Inflation Calculator
   */
  function inflation(amount, annualRate, years) {
    assertPositive(amount, 'Amount');
    assertPositive(annualRate, 'Annual rate');
    assertPositive(years, 'Years');
    var futureCost = amount * Math.pow(1 + annualRate / 100, years);
    var purchasingPower = amount / Math.pow(1 + annualRate / 100, years);
    return {
      presentValue: round0(amount),
      futureCost: round0(futureCost),
      purchasingPower: round0(purchasingPower)
    };
  }

  /**
   * 7. EMI Calculator
   */
  function emi(principal, annualRate, years) {
    assertPositive(principal, 'Loan amount');
    assertPositive(annualRate, 'Interest rate');
    if (years <= 0) throw new Error('Tenure must be greater than zero');
    var months = Math.round(years * 12);
    var r = annualRate / 12 / 100;
    var monthlyEmi = r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    var totalPayment = monthlyEmi * months;
    return {
      monthlyEmi: round0(monthlyEmi),
      principal: round0(principal),
      totalInterest: round0(totalPayment - principal),
      totalPayment: round0(totalPayment)
    };
  }

  /**
   * 8. FD Calculator (quarterly compounding default)
   */
  function fd(principal, annualRate, years, frequency) {
    return compoundInterest(principal, annualRate, years, frequency || 4);
  }

  /**
   * 9. SCSS Calculator (5-year tenure, quarterly payout)
   */
  function scss(deposit, annualRate) {
    assertPositive(deposit, 'Deposit');
    var rate = Number.isFinite(annualRate) ? annualRate : (rates.scssInterestRate ? rates.scssInterestRate.value : 8.2);
    var quarterlyInterest = (deposit * rate) / 100 / 4;
    var totalInterest = quarterlyInterest * 20;
    return {
      deposit: round0(deposit),
      quarterlyInterest: round0(quarterlyInterest),
      totalInterest: round0(totalInterest),
      maturityValue: round0(deposit + totalInterest)
    };
  }

  /**
   * 10. SSY Calculator (15 years deposit, 21 years maturity)
   */
  function ssy(yearlyDeposit, annualRate, depositYears, maturityYears) {
    assertPositive(yearlyDeposit, 'Yearly deposit');
    var rate = (Number.isFinite(annualRate) ? annualRate : (rates.ssyInterestRate ? rates.ssyInterestRate.value : 8.2)) / 100;
    var depYears = depositYears || 15;
    var matYears = maturityYears || 21;
    var balance = 0;
    var invested = 0;
    for (var y = 1; y <= matYears; y++) {
      if (y <= depYears) {
        balance += yearlyDeposit;
        invested += yearlyDeposit;
      }
      balance = balance * (1 + rate);
    }
    return {
      invested: round0(invested),
      interest: round0(balance - invested),
      maturityValue: round0(balance)
    };
  }

  /**
   * 11. EPF Calculator (Employees' Provident Funds Scheme, 2026, G.S.R. 525(E) dated 29 June 2026, Para 42(1)(a)(iii):
   * contributions earn interest from 1st day of the month succeeding the month of credit; credited annually)
   */
  function epf(basicMonthly, employeePct, employerPct, annualRate, years, salaryGrowth, openingBalance) {
    assertPositive(basicMonthly, 'Basic salary');
    var empPct = Number.isFinite(employeePct) ? employeePct : 12;
    var erPct = Number.isFinite(employerPct) ? employerPct : 3.67;
    var rate = (Number.isFinite(annualRate) ? annualRate : (rates.epfInterestRate ? rates.epfInterestRate.value : 8.25)) / 100;
    var yrs = years || 25;
    var growth = (Number.isFinite(salaryGrowth) ? salaryGrowth : 0) / 100;
    var balance = Number.isFinite(openingBalance) && openingBalance > 0 ? openingBalance : 0;
    var totalEmployee = 0;
    var totalEmployer = 0;
    var salary = basicMonthly;
    var monthlyRate = rate / 12;

    for (var y = 1; y <= yrs; y++) {
      var monthlyEmp = salary * (empPct / 100);
      var monthlyEr = salary * (erPct / 100);
      var yearInterest = 0;
      for (var m = 1; m <= 12; m++) {
        // Para 42(1)(a)(iii) of EPF Scheme, 2026 (G.S.R. 525(E)): interest accrues on the balance existing before this month's credit;
        // current month's contribution begins earning interest from the 1st of the succeeding month.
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

  /**
   * 12. NPS Calculator
   */
  function nps(monthlyContribution, annualRate, currentAge, retirementAge, annuityPct, annuityRate) {
    assertPositive(monthlyContribution, 'Monthly contribution');
    var retAge = retirementAge || 60;
    var years = Math.max(1, retAge - currentAge);
    var sipRes = sip(monthlyContribution, annualRate, years, 0);
    var annPct = Number.isFinite(annuityPct) ? annuityPct : 40;
    var annRate = Number.isFinite(annuityRate) ? annuityRate : 6;
    var annuityCorpus = sipRes.totalValue * (annPct / 100);
    var lumpSum = sipRes.totalValue - annuityCorpus;
    var monthlyPension = (annuityCorpus * (annRate / 100)) / 12;
    return {
      invested: sipRes.invested,
      totalCorpus: sipRes.totalValue,
      lumpSum: round0(lumpSum),
      annuityCorpus: round0(annuityCorpus),
      monthlyPension: round0(monthlyPension)
    };
  }

  function computeSlabTax(income, slabs) {
    var tax = 0;
    var prev = 0;
    for (var i = 0; i < slabs.length; i++) {
      var cap = slabs[i][0];
      var rate = slabs[i][1];
      if (income > prev) {
        tax += (Math.min(income, cap) - prev) * rate;
        prev = cap;
      }
    }
    return tax;
  }

  function getSurchargeRate(income, isNewRegime) {
    if (income <= 5000000) return 0;
    if (income <= 10000000) return 0.10;
    if (income <= 20000000) return 0.15;
    if (income <= 50000000) return 0.25;
    return isNewRegime ? 0.25 : 0.37;
  }

  function computeSurchargeWithMarginalRelief(income, baseTax, slabs, isNewRegime) {
    var sRate = getSurchargeRate(income, isNewRegime);
    if (sRate === 0) return 0;
    var surcharge = baseTax * sRate;
    var thresholds = isNewRegime ? [5000000, 10000000, 20000000] : [5000000, 10000000, 20000000, 50000000];
    var threshold = 0;
    for (var i = 0; i < thresholds.length; i++) {
      if (income > thresholds[i]) threshold = thresholds[i];
    }
    if (threshold > 0) {
      var taxAtT = computeSlabTax(threshold, slabs);
      var surAtT = taxAtT * getSurchargeRate(threshold, isNewRegime);
      var totalAtT = taxAtT + surAtT;
      var maxTotal = totalAtT + (income - threshold);
      if (baseTax + surcharge > maxTotal) {
        surcharge = Math.max(0, maxTotal - baseTax);
      }
    }
    return surcharge;
  }

  /**
   * 13. Income Tax Calculator (FY 2026-27 under Income-tax Act, 2025)
   * Order: Slab tax -> Section 156 rebate & marginal relief (erstwhile Sec 87A) -> Surcharge & marginal relief -> 4% Cess.
   * Limitation: Models ordinary slab-rate income for resident individuals only; excludes special-rate income (e.g., equity STCG/LTCG).
   */
  function incomeTax(annualIncome, regime, deductions) {
    assertPositive(annualIncome, 'Annual income');
    var reg = regime === 'old' ? 'old' : 'new';
    var stdDed = reg === 'new' ? (rates.newRegimeStdDeduction ? rates.newRegimeStdDeduction.value : 75000) : 50000;
    var extraDed = reg === 'old' ? (deductions || 0) : 0;
    var taxable = Math.max(0, annualIncome - stdDed - extraDed);
    var slabs = reg === 'new'
      ? (rates.newRegimeSlabs ? rates.newRegimeSlabs.value : [
          [400000, 0], [800000, 0.05], [1200000, 0.10],
          [1600000, 0.15], [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]
        ])
      : [[250000, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]];

    var tax = computeSlabTax(taxable, slabs);
    if (reg === 'new') {
      var rebateLimit = rates.newRegimeRebateLimit ? rates.newRegimeRebateLimit.value : 1200000;
      if (taxable <= rebateLimit) {
        tax = 0;
      } else if (tax > taxable - rebateLimit) {
        // Section 156 marginal relief (erstwhile Sec 87A): tax cannot exceed income above ₹12,00,000
        tax = taxable - rebateLimit;
      }
    } else if (taxable <= 500000) {
      tax = 0;
    }

    var surcharge = computeSurchargeWithMarginalRelief(taxable, tax, slabs, reg === 'new');
    var cess = (tax + surcharge) * (rates.healthEducationCess ? rates.healthEducationCess.value : 0.04);
    var totalTax = round0(tax + surcharge + cess);
    return {
      taxableIncome: round0(taxable),
      baseTax: round0(tax),
      surcharge: round0(surcharge),
      cess: round0(cess),
      totalTax: totalTax,
      takeHome: round0(annualIncome - totalTax)
    };
  }

  /**
   * 14. Advance Tax Calculator (15%, 45%, 75%, 100% cumulative instalments)
   */
  function advanceTax(estimatedTaxLiability, tdsDeducted) {
    assertPositive(estimatedTaxLiability, 'Estimated tax liability');
    var netTax = Math.max(0, estimatedTaxLiability - (tdsDeducted || 0));
    if (netTax < 10000) {
      return { netTax: round0(netTax), q1: 0, q2: 0, q3: 0, q4: 0 };
    }
    return {
      netTax: round0(netTax),
      q1: round0(netTax * 0.15),
      q2: round0(netTax * 0.30),
      q3: round0(netTax * 0.30),
      q4: round0(netTax * 0.25)
    };
  }

  /**
   * 15. HRA Calculator (Section 10(13A))
   */
  function hra(basicSalary, da, hraReceived, rentPaid, isMetro) {
    assertPositive(basicSalary, 'Basic salary');
    assertPositive(hraReceived, 'HRA received');
    assertPositive(rentPaid, 'Rent paid');
    var salary = basicSalary + (da || 0);
    var cond1 = hraReceived;
    var cond2 = Math.max(0, rentPaid - 0.10 * salary);
    var cond3 = (isMetro ? 0.50 : 0.40) * salary;
    var exempt = Math.min(cond1, cond2, cond3);
    return {
      exemptHra: round0(exempt),
      taxableHra: round0(Math.max(0, hraReceived - exempt))
    };
  }

  /**
   * 16. In-Hand Salary Calculator (separates optional employer PF from gross taxable salary)
   */
  function inHandSalary(annualCtc, epfAnnual, professionalTax, regime, employerPfAnnual) {
    assertPositive(annualCtc, 'Annual CTC');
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

  /**
   * 17. Gratuity Calculator (Payment of Gratuity Act, 1972: >6 months rounds up; exactly 6 months does NOT)
   */
  function gratuity(lastDrawnBasicPlusDa, yearsOfService, coveredUnderAct) {
    assertPositive(lastDrawnBasicPlusDa, 'Last drawn salary');
    assertPositive(yearsOfService, 'Years of service');
    var covered = coveredUnderAct !== false;
    var whole = Math.floor(yearsOfService);
    var frac = yearsOfService - whole;
    var yrs = covered ? (frac > 0.5 + 1e-9 ? whole + 1 : whole) : whole;
    var divisor = covered ? 26 : 30;
    var amount = (lastDrawnBasicPlusDa * 15 * yrs) / divisor;
    return {
      gratuityAmount: round0(amount),
      yearsCounted: yrs
    };
  }

  /**
   * 18. GST Calculator
   */
  function gst(amount, gstRate, mode) {
    assertPositive(amount, 'Amount');
    assertPositive(gstRate, 'GST rate');
    if (mode === 'inclusive') {
      var base = amount / (1 + gstRate / 100);
      var gstAmt = amount - base;
      return {
        netAmount: round2(base),
        gstAmount: round2(gstAmt),
        cgst: round2(gstAmt / 2),
        sgst: round2(gstAmt / 2),
        totalAmount: round2(amount)
      };
    }
    var gstExclusive = (amount * gstRate) / 100;
    return {
      netAmount: round2(amount),
      gstAmount: round2(gstExclusive),
      cgst: round2(gstExclusive / 2),
      sgst: round2(gstExclusive / 2),
      totalAmount: round2(amount + gstExclusive)
    };
  }

  /**
   * 19. Percentage Calculator
   * Modes: 'of' (X% of Y), 'whatPercent' (X is what % of Y), 'change' (% change from X to Y), 'marks' (marks X out of Y)
   */
  function percentage(a, b, mode) {
    if (typeof a !== 'number' || !Number.isFinite(a)) throw new Error('First value must be a valid number');
    if (typeof b !== 'number' || !Number.isFinite(b)) throw new Error('Second value must be a valid number');
    if (mode === 'of') {
      var val = (a / 100) * b;
      return { result: round2(val), unit: '', summary: a + '% of ' + b + ' = ' + round2(val) };
    }
    if (mode === 'whatPercent') {
      if (b === 0) throw new Error('Total value (Y) cannot be zero');
      var pct = (a / b) * 100;
      return { result: round2(pct), unit: '%', summary: a + ' is ' + round2(pct) + '% of ' + b };
    }
    if (mode === 'change') {
      if (a === 0) throw new Error('Initial value cannot be zero');
      var diff = b - a;
      var chg = (diff / a) * 100;
      return { result: round2(chg), diff: round2(diff), unit: '%', summary: (chg >= 0 ? 'Increase of ' : 'Decrease of ') + Math.abs(round2(chg)) + '%' };
    }
    if (mode === 'marks') {
      if (b <= 0) throw new Error('Maximum marks must be greater than zero');
      if (a < 0) throw new Error('Marks obtained cannot be negative');
      var mpct = (a / b) * 100;
      return { result: round2(mpct), unit: '%', summary: a + ' / ' + b + ' = ' + round2(mpct) + '%' };
    }
    throw new Error('Invalid percentage mode');
  }

  return {
    sip: sip,
    lumpsum: lumpsum,
    cagr: cagr,
    compoundInterest: compoundInterest,
    simpleInterest: simpleInterest,
    inflation: inflation,
    emi: emi,
    fd: fd,
    scss: scss,
    ssy: ssy,
    epf: epf,
    nps: nps,
    incomeTax: incomeTax,
    advanceTax: advanceTax,
    hra: hra,
    inHandSalary: inHandSalary,
    gratuity: gratuity,
    gst: gst,
    percentage: percentage
  };
}));
