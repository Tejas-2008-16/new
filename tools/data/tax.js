/* tools/data/tax.js — income tax, in-hand salary, EPF, GST, salary hike. */

module.exports = [
  {
    slug: 'income-tax-calculator',
    name: 'Income Tax Calculator',
    group: 'Tax & salary',
    question: 'How much income tax will I pay?',
    title: 'Income Tax Calculator: Old vs New Regime (FY 2026-27)',
    desc: 'Estimate income tax under the new and old regimes for FY 2026-27, with the standard deduction, rebate and 4% cess applied.',
    answer: 'On ₹15,00,000 a year under the new regime, tax is ₹97,500 after the ₹75,000 standard deduction and 4% cess. At ₹12,00,000 taxable income or below the new regime tax is nil.',
    intro: 'This income tax calculator estimates tax for a salaried resident under the new regime (the default) and the old regime, using the FY 2026-27 slabs, the standard deduction, the rebate and the 4% health and education cess.',
    formula: 'Taxable income = annual income − standard deduction − other deductions (old regime only). Tax = slab rate on each slice, minus the rebate, plus 4% cess.',
    formulaNote: 'New regime slabs: nil up to ₹4,00,000, then 5%, 10%, 15%, 20%, 25% and 30% on each slice. Rebate: no tax up to ₹12,00,000 of taxable income under the new regime.',
    howto: [
      'Annual income (₹) — gross salary before deductions.',
      'Regime — new (the default) or old.',
      'Deductions (₹) — only for the old regime: 80C, 80D, HRA exemption and so on. Leave it 0 for the new regime.'
    ],
    example: '₹15,00,000 under the new regime: taxable ₹14,25,000 after the ₹75,000 standard deduction; slab tax ₹93,750; cess ₹3,750; total ₹97,500.',
    readResult: 'Taxable income is what the slabs are applied to. Total tax is the slab tax plus 4% cess. Take-home is the annual income minus that tax — before EPF and professional tax, which the in-hand salary calculator handles.',
    assumptions: [
      'Salaried resident individual below 60, with no capital gains or other special income.',
      'Uses the FY 2026-27 new-regime slabs and the ₹75,000 standard deduction.',
      'Old-regime deductions are whatever you enter — 80C, 80D, HRA and so on.',
      'Surcharge for very high incomes is not modelled.'
    ],
    mistakes: [
      'Comparing the regimes without the old-regime deductions you actually claim.',
      'Forgetting the ₹75,000 standard deduction — it is applied automatically here.',
      'Adding HRA or 80C deductions under the new regime; they are not allowed there.',
      'Using last year\'s slabs.'
    ],
    faqs: [
      ['What are the new regime slabs for FY 2026-27?', 'Nil up to ₹4,00,000; 5% from ₹4,00,000 to ₹8,00,000; 10% to ₹12,00,000; 15% to ₹16,00,000; 20% to ₹20,00,000; 25% to ₹24,00,000; 30% above. A ₹75,000 standard deduction and a rebate up to ₹12,00,000 of taxable income apply.'],
      ['Which regime is better?', 'It depends on your deductions. The new regime has lower slabs; the old regime allows 80C, 80D and HRA. Enter your actual deductions in the old-regime field and compare.'],
      ['Is income up to ₹12,00,000 tax-free?', 'Under the new regime, yes for a salaried person: the ₹75,000 standard deduction takes ₹12,75,000 of salary to ₹12,00,000 taxable, where the rebate applies.'],
      ['Does this include cess?', 'Yes. A 4% health and education cess is added to the tax.'],
      ['Is surcharge included?', 'No. Surcharge applies to very high incomes and is not modelled here.']
    ],
    inputs: [
      { id: 'income', label: 'Annual income (₹)', type: 'number', value: 1500000, min: 100000, step: 50000 },
      { id: 'regime', label: 'Tax regime', type: 'select', value: 'new', options: [['new', 'New regime'], ['old', 'Old regime']] },
      { id: 'deductions', label: 'Deductions, old regime only (₹)', type: 'number', value: 0, min: 0, step: 5000 }
    ],
    compute: function (v) { return core.incomeTax(v.income, v.regime, v.deductions); },
    rows: [['Taxable income', 'taxableIncome', 'money'], ['Tax before cess', 'baseTax', 'money'], ['Cess (4%)', 'cess', 'money'], ['Total tax', 'totalTax', 'money'], ['Take-home for the year', 'takeHome', 'money']],
    working: function (v, o) {
      var std = v.regime === 'new' ? 75000 : 50000;
      return [
        'Income ' + inr(v.income) + ', ' + (v.regime === 'new' ? 'new' : 'old') + ' regime',
        'Taxable = ' + inr(v.income) + ' − ' + inr(std) + ' standard deduction' + (v.regime === 'old' ? ' − ' + inr(v.deductions) + ' deductions' : '') + ' = ' + inr(o.taxableIncome),
        'Slab tax = ' + inr(o.baseTax),
        'Cess 4% = ' + inr(o.cess),
        'Take-home = ' + inr(o.takeHome),
        'Total tax = ' + inr(o.totalTax)
      ];
    },
    related: ['in-hand-salary-calculator', 'epf-calculator', 'gst-calculator']
  },

  {
    slug: 'in-hand-salary-calculator',
    name: 'In-Hand Salary Calculator',
    group: 'Tax & salary',
    question: 'What is my monthly take-home from this CTC?',
    title: 'In-Hand Salary Calculator: CTC to Monthly Take-Home',
    desc: 'Turn an annual CTC into monthly take-home pay after EPF, professional tax and income tax, under the new or old regime.',
    answer: 'A ₹12,00,000 CTC on the new regime, with ₹21,600 of EPF and ₹2,400 of professional tax, leaves about ₹98,000 a month.',
    intro: 'This in-hand salary calculator takes an annual CTC and works out the monthly take-home after the employee EPF contribution, professional tax and income tax.',
    formula: 'Take-home = CTC − employer PF − employee EPF − professional tax − income tax',
    formulaNote: 'The employer\'s PF contribution is part of the CTC but not part of your salary, so it is taken out first. Income tax is worked out on what is left, with the standard deduction.',
    howto: [
      'Annual CTC (₹) — the cost to company on your offer letter.',
      'Employee EPF (₹) — your yearly PF contribution; 12% of basic is the usual.',
      'Professional tax (₹) — the yearly amount your state charges; ₹2,400 is common.',
      'Regime — new or old, for the income tax calculation.',
      'Employer PF (₹) — the employer\'s yearly PF share, if it is inside the CTC.'
    ],
    example: '₹12,00,000 CTC, EPF ₹21,600, professional tax ₹2,400, new regime: tax nil (taxable ₹11,25,000); take-home ₹11,76,000 a year — ₹98,000 a month.',
    readResult: 'Annual take-home is what reaches your bank account over the year. Monthly in-hand is that divided by 12. The tax row shows what the income tax calculation took off.',
    assumptions: [
      'Assumes the whole CTC is fixed pay — no variable bonus or stock.',
      'Assumes you are under 60 and a resident.',
      'Does not model HRA exemption, 80C or other old-regime deductions.'
    ],
    mistakes: [
      'Reading the CTC as your salary. Employer PF and the employer\'s other contributions are inside it.',
      'Forgetting professional tax — a small amount, but it varies by state.',
      'Assuming the new regime allows 80C — it does not.',
      'Comparing two offers on CTC alone instead of take-home.'
    ],
    faqs: [
      ['How is in-hand salary calculated from CTC?', 'Take the CTC, remove the employer\'s PF share, then subtract your EPF contribution, professional tax and income tax. What remains is the annual take-home; divide by 12 for the month.'],
      ['Why is my in-hand lower than CTC ÷ 12?', 'Because the CTC includes the employer\'s PF contribution, and your own EPF, professional tax and income tax come out of the salary.'],
      ['What is the difference between gross salary and CTC?', 'CTC is the total cost to the company, including employer contributions. Gross salary is what is left after those employer contributions are removed.'],
      ['Does this include HRA exemption?', 'No. HRA exemption applies only under the old regime and needs your rent and city — use the HRA calculator for that.'],
      ['Which regime should I pick here?', 'Whichever gives the higher take-home for your numbers. Switch the regime and compare — the new regime is the default for most salaried people.']
    ],
    inputs: [
      { id: 'ctc', label: 'Annual CTC (₹)', type: 'number', value: 1200000, min: 100000, step: 50000 },
      { id: 'epf', label: 'Employee EPF for the year (₹)', type: 'number', value: 21600, min: 0, step: 1200 },
      { id: 'pt', label: 'Professional tax for the year (₹)', type: 'number', value: 2400, min: 0, step: 100 },
      { id: 'regime', label: 'Tax regime', type: 'select', value: 'new', options: [['new', 'New regime'], ['old', 'Old regime']] },
      { id: 'employerPf', label: 'Employer PF inside the CTC (₹)', type: 'number', value: 0, min: 0, step: 1200 }
    ],
    compute: function (v) { return core.inHandSalary(v.ctc, v.epf, v.pt, v.regime, v.employerPf); },
    rows: [['Monthly in-hand', 'monthlyInHand', 'money'], ['Annual in-hand', 'annualInHand', 'money'], ['Income tax', 'annualTax', 'money'], ['Gross taxable salary', 'grossTaxableSalary', 'money']],
    working: function (v, o) {
      return [
        'CTC ' + inr(v.ctc) + ', ' + (v.regime === 'new' ? 'new' : 'old') + ' regime',
        o.employerPf > 0 ? 'Gross taxable salary = ' + inr(v.ctc) + ' − ' + inr(o.employerPf) + ' employer PF = ' + inr(o.grossTaxableSalary) : 'Gross taxable salary = ' + inr(o.grossTaxableSalary),
        'Income tax = ' + inr(o.annualTax),
        'Take-home = ' + inr(o.grossTaxableSalary) + ' − ' + inr(v.epf) + ' EPF − ' + inr(v.pt) + ' PT − ' + inr(o.annualTax) + ' tax',
        'Take-home = ' + inr(o.annualInHand) + ' a year = ' + inr(o.monthlyInHand) + ' a month',
        'Monthly in-hand = ' + inr(o.monthlyInHand)
      ];
    },
    related: ['income-tax-calculator', 'epf-calculator', 'salary-hike-calculator']
  },

  {
    slug: 'epf-calculator',
    name: 'EPF Calculator',
    group: 'Tax & salary',
    question: 'How much will my provident fund be at retirement?',
    title: 'EPF Calculator: Provident Fund Corpus at Retirement',
    desc: 'Estimate your EPF balance from your monthly basic salary, the contribution rates, the interest rate and the years to retirement.',
    answer: 'On a ₹30,000 basic salary at 12% employee and 3.67% employer contribution, at 8.25% for 25 years, the EPF corpus is about ₹44,39,495.',
    intro: 'This EPF calculator projects the Employees\' Provident Fund balance at retirement from your monthly basic salary, the employee and employer contribution rates, the interest rate and the years left.',
    formula: 'Each month the employee share (12% of basic) and the employer share (3.67%) are credited; the balance earns interest monthly at rate ÷ 12, credited once a year.',
    formulaNote: 'The employer\'s 12% goes 8.33% to the pension scheme (EPS) and 3.67% to the provident fund, which is why the employer share here is 3.67%.',
    howto: [
      'Monthly basic salary (₹) — the basic plus DA on which PF is calculated.',
      'Employee contribution (%) — 12% is the statutory rate.',
      'Employer contribution (%) — 3.67% goes to the provident fund; the rest goes to the pension scheme.',
      'Interest rate (% p.a.) — the rate the government notifies for the year, 8.25% currently.',
      'Years to retirement — how long the balance keeps growing.'
    ],
    example: '₹30,000 basic, 12% and 3.67%, 8.25% for 25 years: employee share ₹10,80,000; employer share ₹3,30,300; total corpus ₹44,39,495.',
    readResult: 'Employee contribution is your own share over the years. Employer contribution is the employer\'s. Total corpus is what the account holds at retirement — the sum plus the interest earned on it.',
    assumptions: [
      'Assumes the basic salary stays the same unless you enter a yearly growth rate.',
      'Assumes the interest rate stays fixed at the rate you enter.',
      'Assumes contributions are credited every month of the year.'
    ],
    mistakes: [
      'Calculating PF on the full salary — it is a share of basic plus DA, not of the CTC.',
      'Using 12% for the employer share; only 3.67% goes to the provident fund, the rest to EPS.',
      'Forgetting the opening balance if you have already been working for some years.',
      'Treating the projection as final — the interest rate is notified every year.'
    ],
    faqs: [
      ['How is EPF interest calculated?', 'Interest is credited monthly on the balance existing before that month\'s contribution, and added to the account once a year. The calculator repeats that month by month.'],
      ['What is the EPF interest rate?', 'The government notifies the rate every year. The current notified rate is 8.25%. Enter the rate you want to model.'],
      ['What is the difference between EPF and EPS?', 'Of the employer\'s 12%, 8.33% goes to the Employees\' Pension Scheme and 3.67% to the provident fund. EPS pays a pension; EPF is a lump sum.'],
      ['Can I withdraw the EPF before retirement?', 'Yes, under the rules — for education, marriage, medical treatment, buying a home and other listed purposes. Partial withdrawal rules apply.'],
      ['Is EPF interest taxable?', 'No, if you have worked for five years or more, the interest is exempt. Otherwise it is taxed like salary income.']
    ],
    inputs: [
      { id: 'basic', label: 'Monthly basic salary (₹)', type: 'number', value: 30000, min: 1000, step: 1000 },
      { id: 'employeePct', label: 'Employee contribution (%)', type: 'number', value: 12, min: 1, max: 25, step: 0.5 },
      { id: 'employerPct', label: 'Employer contribution to PF (%)', type: 'number', value: 3.67, min: 1, max: 25, step: 0.01 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 8.25, min: 1, max: 15, step: 0.05 },
      { id: 'years', label: 'Years to retirement', type: 'number', value: 25, min: 1, max: 40, step: 1 }
    ],
    compute: function (v) { return core.epf(v.basic, v.employeePct, v.employerPct, v.rate, v.years, 0, 0); },
    rows: [['Total corpus', 'totalCorpus', 'money'], ['Employee contribution', 'employeeContribution', 'money'], ['Employer contribution', 'employerContribution', 'money']],
    working: function (v, o) {
      return [
        'Basic ' + inr(v.basic) + ' a month, employee ' + v.employeePct + '%, employer ' + v.employerPct + '%, interest ' + v.rate + '%',
        'Each month: employee ' + inr(v.basic * v.employeePct / 100) + ' + employer ' + inr(v.basic * v.employerPct / 100),
        'Balance earns ' + v.rate + '% ÷ 12 a month, credited once a year',
        'Over ' + v.years + ' years: employee ' + inr(o.employeeContribution) + ', employer ' + inr(o.employerContribution),
        'Total corpus = ' + inr(o.totalCorpus)
      ];
    },
    related: ['in-hand-salary-calculator', 'ppf-calculator', 'salary-hike-calculator']
  },

  {
    slug: 'gst-calculator',
    name: 'GST Calculator',
    group: 'Tax & salary',
    question: 'What is the GST on this amount?',
    title: 'GST Calculator: Add or Remove GST with CGST/SGST Split',
    desc: 'Add GST to a price or take it out of an inclusive price, with the CGST and SGST split, at any GST rate.',
    answer: '₹10,000 before 18% GST comes to ₹11,800 — ₹1,800 of GST, split ₹900 CGST and ₹900 SGST.',
    intro: 'This GST calculator adds GST to a price or takes it out of an inclusive price, and shows the CGST and SGST split for an intra-state sale.',
    formula: 'Exclusive: GST = amount × rate ÷ 100; total = amount + GST. Inclusive: base = amount ÷ (1 + rate ÷ 100); GST = amount − base.',
    formulaNote: 'CGST and SGST are each half of the GST on an intra-state sale. For an inter-state sale the whole amount is IGST.',
    howto: [
      'Amount (₹) — the price before GST, or the price including GST.',
      'GST rate (%) — pick the slab that applies: 0.25, 3, 5, 12, 18, 28 or 40.',
      'Mode — add GST to the amount, or remove GST from an inclusive price.'
    ],
    example: '₹10,000 at 18% exclusive: GST ₹1,800; CGST ₹900 and SGST ₹900; total ₹11,800. The same ₹11,800 inclusive gives a base of ₹10,000.',
    readResult: 'Taxable value is the price without GST. GST amount is the tax. CGST and SGST are its two halves. Total is what the invoice shows.',
    assumptions: [
      'Assumes an intra-state sale, so the GST splits equally into CGST and SGST.',
      'Assumes one rate applies to the whole amount.',
      'Does not include cess on specific goods.'
    ],
    mistakes: [
      'Removing GST by subtracting 18% from the inclusive price — the correct sum divides by 1.18.',
      'Using a legacy slab. The current general slabs are 5% and 18%, with 40% on a few de-merit goods.',
      'Forgetting IGST for an inter-state sale: there the whole amount is IGST, not CGST plus SGST.',
      'Charging GST on the pre-discount price when a discount is shown on the invoice.'
    ],
    faqs: [
      ['How do I add GST to a price?', 'Multiply the price by the rate and divide by 100, then add it. ₹10,000 at 18% gives ₹1,800 GST and ₹11,800 total.'],
      ['How do I remove GST from an inclusive price?', 'Divide the inclusive price by (1 + rate ÷ 100). ₹11,800 ÷ 1.18 = ₹10,000, and the GST is the difference, ₹1,800.'],
      ['What are the current GST slabs?', 'After the September 2025 reform the general rates are 5% and 18%, with a 40% rate on a few de-merit goods and special rates of 0.25% and 3% for gold and similar items.'],
      ['What is the difference between CGST, SGST and IGST?', 'On an intra-state sale the GST splits into CGST and SGST, each half. On an inter-state sale the whole amount is IGST.'],
      ['Does this include cess?', 'No. Compensation cess on some goods is separate and is not included.']
    ],
    inputs: [
      { id: 'amount', label: 'Amount (₹)', type: 'number', value: 10000, min: 1, step: 100 },
      { id: 'rate', label: 'GST rate (%)', type: 'select', value: '18', options: [['0.25', '0.25%'], ['3', '3%'], ['5', '5%'], ['12', '12%'], ['18', '18%'], ['28', '28%'], ['40', '40%']] },
      { id: 'mode', label: 'Mode', type: 'select', value: 'exclusive', options: [['exclusive', 'Add GST (price before tax)'], ['inclusive', 'Remove GST (price includes tax)']] }
    ],
    compute: function (v) { return core.gst(v.amount, parseFloat(v.rate), v.mode); },
    rows: [['Total amount', 'totalAmount', 'money'], ['GST', 'gstAmount', 'money'], ['CGST', 'cgst', 'money'], ['SGST', 'sgst', 'money'], ['Taxable value', 'netAmount', 'money']],
    working: function (v, o) {
      var rate = parseFloat(v.rate);
      if (v.mode === 'inclusive') {
        return [
          'Price ' + inr(v.amount) + ' includes ' + rate + '% GST',
          'Base = ' + inr(v.amount) + ' ÷ (1 + ' + rate + ' ÷ 100) = ' + inr(o.netAmount),
          'GST = ' + inr(v.amount) + ' − ' + inr(o.netAmount) + ' = ' + inr(o.gstAmount),
          'CGST ' + inr(o.cgst) + ' + SGST ' + inr(o.sgst),
          'Taxable value = ' + inr(o.netAmount)
        ];
      }
      return [
        'Price ' + inr(v.amount) + ' before ' + rate + '% GST',
        'GST = ' + inr(v.amount) + ' × ' + rate + ' ÷ 100 = ' + inr(o.gstAmount),
        'Total = ' + inr(v.amount) + ' + ' + inr(o.gstAmount) + ' = ' + inr(o.totalAmount),
        'CGST ' + inr(o.cgst) + ' + SGST ' + inr(o.sgst),
        'Total amount = ' + inr(o.totalAmount)
      ];
    },
    related: ['income-tax-calculator', 'discount-calculator', 'percentage-calculator']
  },

  {
    slug: 'salary-hike-calculator',
    name: 'Salary Hike Calculator',
    group: 'Tax & salary',
    question: 'What does a 20% hike do to my salary?',
    title: 'Salary Hike Calculator: New CTC After a Hike',
    desc: 'Work out the new CTC and the monthly increase from your current CTC and a hike percentage — and what a 10%, 20% or 30% hike adds.',
    answer: 'A 20% hike on a ₹8,00,000 CTC adds ₹1,60,000 — the new CTC is ₹9,60,000, or ₹80,000 a month instead of ₹66,667.',
    intro: 'This salary hike calculator takes your current CTC and a hike percentage and returns the amount added, the new CTC and the change in monthly pay.',
    formula: 'Hike amount = current CTC × hike % ÷ 100 · New CTC = current CTC + hike amount · Monthly = CTC ÷ 12',
    formulaNote: 'The monthly figures are the CTC divided by 12 — before tax and EPF, which the in-hand salary calculator handles.',
    howto: [
      'Current CTC (₹) — your annual cost to company today.',
      'Hike (%) — the percentage on the offer letter.'
    ],
    example: '₹8,00,000 with a 20% hike: hike amount ₹1,60,000; new CTC ₹9,60,000; monthly ₹80,000, up from ₹66,667.',
    readResult: 'Hike amount is the rupee increase in the CTC. New CTC is the total after the hike. The monthly figures are the CTC divided by 12 — your in-hand will be lower after tax, EPF and professional tax.',
    assumptions: [
      'Applies the percentage to the whole CTC.',
      'Shows gross CTC figures — tax and deductions are not taken off.',
      'Assumes the hike is a one-time revision.'
    ],
    mistakes: [
      'Comparing a hike on CTC with a hike on the gross salary — they are different bases.',
      'Forgetting that the monthly figure is the CTC divided by 12, not your take-home.',
      'Adding a hike to a CTC that already includes a bonus that will not repeat.',
      'Ignoring how the new CTC affects your income tax slab.'
    ],
    faqs: [
      ['How do I calculate a salary hike?', 'Multiply the current CTC by the hike percentage and divide by 100; add it to the CTC. A 20% hike on ₹8,00,000 adds ₹1,60,000.'],
      ['What is the difference between a hike on CTC and on gross salary?', 'CTC includes the employer\'s PF and other contributions; gross salary does not. The same percentage on a smaller base gives a smaller increase.'],
      ['Is a 20% hike on CTC good?', 'It depends on the role, the industry and what your current CTC includes. Compare the new take-home with the in-hand salary calculator rather than the CTC alone.'],
      ['Does the monthly increase account for tax?', 'No. The monthly figures are the CTC divided by 12. Your take-home will be lower after income tax, EPF and professional tax.'],
      ['What is a hike on the existing salary instead of the CTC?', 'Some employers apply the percentage to the gross salary. Enter the gross salary as the current CTC to see that result.'],
      ['What is a 10% hike on ₹6,00,000?', '₹60,000 — the new CTC is ₹6,60,000, or ₹55,000 a month instead of ₹50,000.']
    ],
    inputs: [
      { id: 'ctc', label: 'Current CTC (₹)', type: 'number', value: 800000, min: 100000, step: 25000 },
      { id: 'hike', label: 'Hike (%)', type: 'number', value: 20, min: 0, max: 200, step: 1 }
    ],
    compute: function (v) { return core.salaryHike(v.ctc, v.hike); },
    rows: [['New CTC', 'newCtc', 'money'], ['Hike amount', 'hikeAmount', 'money'], ['Monthly now', 'monthlyNow', 'money'], ['Monthly after the hike', 'monthlyNew', 'money'], ['Monthly increase', 'monthlyIncrease', 'money']],
    working: function (v, o) {
      return [
        'Current CTC ' + inr(v.ctc) + ' with a ' + v.hike + '% hike',
        'Hike amount = ' + inr(v.ctc) + ' × ' + v.hike + ' ÷ 100 = ' + inr(o.hikeAmount),
        'New CTC = ' + inr(v.ctc) + ' + ' + inr(o.hikeAmount) + ' = ' + inr(o.newCtc),
        'Monthly: ' + inr(o.monthlyNow) + ' → ' + inr(o.monthlyNew),
        'New CTC = ' + inr(o.newCtc)
      ];
    },
    related: ['in-hand-salary-calculator', 'income-tax-calculator', 'epf-calculator']
  }
];
