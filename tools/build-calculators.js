/* build-calculators.js — Generates the 18 calculator HTML pages from structured definitions */
const fs = require('node:fs');
const path = require('node:path');
const core = require('../public/assets/js/calc-core.js');

const CALCS = [
  {
    slug: 'sip',
    name: 'SIP Calculator',
    title: 'SIP Calculator India — Mutual Fund Returns | Calculatorship',
    desc: 'Calculate Systematic Investment Plan (SIP) future value, total invested amount, and estimated returns in India with optional annual step-up.',
    directAnswer: 'A Systematic Investment Plan (SIP) invests a fixed amount every month into a mutual fund. At 12% p.a. expected return over 10 years, a ₹10,000 monthly SIP invests ₹12,00,000 and grows to an estimated ₹23,23,391. Actual mutual fund returns vary with market performance.',
    formula: 'FV = P × [((1 + r)^n − 1) / r] × (1 + r), where P is monthly investment, r is monthly rate (annual rate / 12 / 100), and n is total months.',
    example: () => {
      const r = core.sip(10000, 12, 10, 0);
      return `Investing ₹10,000 per month for 10 years at 12% p.a. results in ₹${r.invested.toLocaleString('en-IN')} invested, ₹${r.returns.toLocaleString('en-IN')} estimated returns, and a total value of ₹${r.totalValue.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Assumes monthly compounding at the start of each month.', 'Returns are illustrative and not guaranteed; equity mutual funds fluctuate with market conditions.', 'Does not deduct expense ratio, exit load, or capital gains tax.'],
    faqs: [
      ['How is SIP return calculated?', 'SIP returns use the beginning-of-period monthly annuity formula, compounding each monthly instalment at the assumed monthly rate.'],
      ['Is SIP return guaranteed?', 'No. Mutual fund returns depend on market performance. The rate entered is an assumed annualised return for estimation.'],
      ['What is a step-up SIP?', 'A step-up SIP increases your monthly contribution by a fixed percentage every year as your income grows.']
    ],
    related: [['/lumpsum', 'Lumpsum Calculator'], ['/cagr-calculator', 'CAGR Calculator'], ['/inflation-calculator', 'Inflation Calculator']],
    inputs: [
      { id: 'monthly', label: 'Monthly Investment (₹)', val: 10000, min: 500, step: 500 },
      { id: 'rate', label: 'Expected Return (% p.a.)', val: 12, min: 1, max: 30, step: 0.5 },
      { id: 'years', label: 'Time Period (Years)', val: 10, min: 1, max: 40, step: 1 },
      { id: 'stepup', label: 'Annual Step-Up (%)', val: 0, min: 0, max: 50, step: 1 }
    ],
    computeExpr: 'core.sip(v.monthly, v.rate, v.years, v.stepup)',
    resultRows: [['Invested Amount', 'invested', true], ['Estimated Returns', 'returns', true], ['Total Value', 'totalValue', true]]
  },
  {
    slug: 'lumpsum',
    name: 'Lumpsum Calculator',
    title: 'Lumpsum Calculator India — Future Value | Calculatorship',
    desc: 'Estimate the future value and wealth gain of a one-time lumpsum mutual fund or equity investment in India using compound growth.',
    directAnswer: 'A lumpsum investment puts a single amount to work at once and compounds annually. Investing ₹1,00,000 for 10 years at 12% p.a. grows to an estimated ₹3,10,585, generating ₹2,10,585 in gains. Actual returns depend on market performance and holding period.',
    formula: 'FV = P × (1 + r)^t, where P is the one-time principal, r is the annual rate of return, and t is the tenure in years.',
    example: () => {
      const r = core.lumpsum(100000, 12, 10);
      return `A one-time investment of ₹1,00,000 for 10 years at 12% p.a. grows to ₹${r.totalValue.toLocaleString('en-IN')} (estimated gain of ₹${r.returns.toLocaleString('en-IN')}).`;
    },
    assumptions: ['Assumes annual compounding at a constant rate.', 'Does not account for capital gains tax, exit loads, or expense ratios.'],
    faqs: [
      ['When is lumpsum better than SIP?', 'Lumpsum suits investors with a large idle corpus and a long horizon, while SIP helps average purchase cost over volatile markets.'],
      ['Does this include tax?', 'No. Long-term or short-term capital gains tax applies separately at redemption.'],
      ['Can I use this for any investment?', 'Yes, it models any one-time investment compounding annually.']
    ],
    related: [['/', 'SIP Calculator'], ['/cagr-calculator', 'CAGR Calculator'], ['/fd-calculator', 'FD Calculator']],
    inputs: [
      { id: 'principal', label: 'One-Time Investment (₹)', val: 100000, min: 1000, step: 1000 },
      { id: 'rate', label: 'Expected Return (% p.a.)', val: 12, min: 1, max: 30, step: 0.5 },
      { id: 'years', label: 'Time Period (Years)', val: 10, min: 1, max: 40, step: 1 }
    ],
    computeExpr: 'core.lumpsum(v.principal, v.rate, v.years)',
    resultRows: [['Invested Amount', 'invested', true], ['Estimated Returns', 'returns', true], ['Total Value', 'totalValue', true]]
  },
  {
    slug: 'cagr-calculator',
    name: 'CAGR Calculator',
    title: 'CAGR Calculator — Compound Annual Growth Rate | Calculatorship',
    desc: 'Calculate Compound Annual Growth Rate (CAGR) and absolute return between your initial and final investment values over any number of years.',
    directAnswer: 'CAGR (Compound Annual Growth Rate) measures the smoothed annual rate at which an investment grows over a multi-year period. If ₹1,00,000 grows to ₹2,00,000 in 5 years, the CAGR is 14.87% per year. It ignores year-to-year volatility.',
    formula: 'CAGR = ((Final Value / Initial Value)^(1 / Years) − 1) × 100.',
    example: () => {
      const r = core.cagr(100000, 200000, 5);
      return `An investment growing from ₹1,00,000 to ₹2,00,000 over 5 years has a CAGR of ${r.cagrPercent}% and an absolute gain of ₹${r.absoluteReturn.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Assumes a single initial investment and single final value with no interim cash flows.', 'Does not reflect interim volatility or drawdowns.'],
    faqs: [
      ['Why use CAGR instead of average return?', 'CAGR accounts for compounding, whereas a simple arithmetic average overstates multi-year growth.'],
      ['Can CAGR be used for SIPs?', 'No. For staggered cash flows like SIPs, use XIRR instead of CAGR.'],
      ['What if final value is less than initial value?', 'The calculator returns a negative CAGR, showing the annualised rate of decline.']
    ],
    related: [['/lumpsum', 'Lumpsum Calculator'], ['/', 'SIP Calculator'], ['/compound-interest-calculator', 'Compound Interest Calculator']],
    inputs: [
      { id: 'initial', label: 'Initial Value (₹)', val: 100000, min: 1, step: 1000 },
      { id: 'final', label: 'Final Value (₹)', val: 200000, min: 1, step: 1000 },
      { id: 'years', label: 'Duration (Years)', val: 5, min: 1, max: 50, step: 1 }
    ],
    computeExpr: 'core.cagr(v.initial, v.final, v.years)',
    resultRows: [['CAGR (%)', 'cagrPercent', false], ['Absolute Return', 'absoluteReturn', true]]
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    title: 'Compound Interest Calculator India | Calculatorship',
    desc: 'Calculate compound interest and total maturity amount with annual, half-yearly, quarterly, or monthly compounding.',
    directAnswer: 'Compound interest earns interest on both the initial principal and accumulated interest from prior periods. At 10% p.a. compounded annually, ₹1,00,000 grows to ₹1,21,000 in 2 years (₹21,000 interest). More frequent compounding increases the effective yield.',
    formula: 'A = P × (1 + r / n)^(n × t), where P is principal, r is annual rate, n is compounding frequency per year, and t is years.',
    example: () => {
      const r = core.compoundInterest(100000, 10, 2, 1);
      return `₹1,00,000 at 10% p.a. compounded annually for 2 years yields ₹${r.interest.toLocaleString('en-IN')} in interest and ₹${r.totalAmount.toLocaleString('en-IN')} total.`;
    },
    assumptions: ['Assumes a fixed interest rate for the entire tenure.', 'Does not deduct TDS or income tax on interest.'],
    faqs: [
      ['How does compounding frequency affect returns?', 'Quarterly or monthly compounding credits interest more often, resulting in a slightly higher maturity amount than annual compounding.'],
      ['Is compound interest used in Indian FDs?', 'Yes, most Indian bank FDs compound interest quarterly.'],
      ['What is the difference from simple interest?', 'Simple interest is calculated only on the original principal, while compound interest earns interest on prior interest.']
    ],
    related: [['/simple-interest-calculator', 'Simple Interest Calculator'], ['/fd-calculator', 'FD Calculator'], ['/lumpsum', 'Lumpsum Calculator']],
    inputs: [
      { id: 'principal', label: 'Principal Amount (₹)', val: 100000, min: 100, step: 1000 },
      { id: 'rate', label: 'Interest Rate (% p.a.)', val: 10, min: 0.5, max: 30, step: 0.5 },
      { id: 'years', label: 'Time Period (Years)', val: 2, min: 1, max: 50, step: 1 },
      { id: 'freq', label: 'Compounding / Year (1, 2, 4, 12)', val: 1, min: 1, max: 12, step: 1 }
    ],
    computeExpr: 'core.compoundInterest(v.principal, v.rate, v.years, v.freq)',
    resultRows: [['Principal', 'principal', true], ['Total Interest', 'interest', true], ['Total Amount', 'totalAmount', true]]
  },
  {
    slug: 'simple-interest-calculator',
    name: 'Simple Interest Calculator',
    title: 'Simple Interest Calculator India | Calculatorship',
    desc: 'Calculate simple interest and total maturity amount quickly for short-term loans, deposits, and educational problems.',
    directAnswer: 'Simple interest is calculated strictly on the original principal without compounding. On ₹1,00,000 at 10% p.a. for 2 years, simple interest is ₹20,000, giving a total amount of ₹1,20,000. It is commonly used for short-term loans and basic interest estimates.',
    formula: 'SI = (P × R × T) / 100, and Total Amount = P + SI.',
    example: () => {
      const r = core.simpleInterest(100000, 10, 2);
      return `₹1,00,000 at 10% p.a. for 2 years earns ₹${r.interest.toLocaleString('en-IN')} in simple interest, totalling ₹${r.totalAmount.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Interest is not reinvested or compounded.', 'Assumes a constant annual interest rate.'],
    faqs: [
      ['Where is simple interest used?', 'It is used in short-term personal loans, car/consumer loans in some cases, and basic financial arithmetic.'],
      ['How is it different from compound interest?', 'Simple interest stays constant every year on the original principal, whereas compound interest grows each period.'],
      ['Does this include taxes?', 'No, any applicable tax on interest is separate.']
    ],
    related: [['/compound-interest-calculator', 'Compound Interest Calculator'], ['/emi-calculator', 'EMI Calculator'], ['/fd-calculator', 'FD Calculator']],
    inputs: [
      { id: 'principal', label: 'Principal Amount (₹)', val: 100000, min: 100, step: 1000 },
      { id: 'rate', label: 'Interest Rate (% p.a.)', val: 10, min: 0.5, max: 30, step: 0.5 },
      { id: 'years', label: 'Time Period (Years)', val: 2, min: 1, max: 50, step: 1 }
    ],
    computeExpr: 'core.simpleInterest(v.principal, v.rate, v.years)',
    resultRows: [['Principal', 'principal', true], ['Simple Interest', 'interest', true], ['Total Amount', 'totalAmount', true]]
  },
  {
    slug: 'inflation-calculator',
    name: 'Inflation Calculator',
    title: 'Inflation Calculator India — Purchasing Power | Calculatorship',
    desc: 'Estimate how inflation increases future living costs and reduces the purchasing power of your money in India over time.',
    directAnswer: 'Inflation erodes purchasing power every year. At 6% annual inflation, an expense of ₹1,00,000 today will cost ₹1,79,085 in 10 years, and ₹1,00,000 held in cash will only buy ₹55,839 worth of goods in today’s terms.',
    formula: 'Future Cost = Present Value × (1 + r)^t; Purchasing Power = Present Value / (1 + r)^t.',
    example: () => {
      const r = core.inflation(100000, 6, 10);
      return `At 6% inflation over 10 years, ₹1,00,000 today will require ₹${r.futureCost.toLocaleString('en-IN')}, while ₹1,00,000 in cash will have ₹${r.purchasingPower.toLocaleString('en-IN')} of today's purchasing power.`;
    },
    assumptions: ['Assumes a constant annual inflation rate over the chosen period.', 'Actual inflation varies across categories such as healthcare, education, and food.'],
    faqs: [
      ['What inflation rate is typical in India?', 'Retail CPI inflation in India has historically ranged around 4% to 7% over long periods, though specific categories like education and healthcare can be higher.'],
      ['Why does inflation matter for retirement?', 'Your retirement corpus must grow faster than inflation to preserve your standard of living.'],
      ['Does this account for taxes?', 'No, it models pure price-level compounding.']
    ],
    related: [['/', 'SIP Calculator'], ['/nps-calculator', 'NPS Calculator'], ['/lumpsum', 'Lumpsum Calculator']],
    inputs: [
      { id: 'amount', label: 'Current Amount / Expense (₹)', val: 100000, min: 100, step: 1000 },
      { id: 'rate', label: 'Annual Inflation Rate (%)', val: 6, min: 1, max: 20, step: 0.5 },
      { id: 'years', label: 'Time Period (Years)', val: 10, min: 1, max: 50, step: 1 }
    ],
    computeExpr: 'core.inflation(v.amount, v.rate, v.years)',
    resultRows: [['Present Value', 'presentValue', true], ['Future Cost', 'futureCost', true], ['Purchasing Power', 'purchasingPower', true]]
  },
  {
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    title: 'EMI Calculator India — Home, Car & Personal Loan | Calculatorship',
    desc: 'Calculate monthly loan EMI, total interest payable, and total repayment for home loans, car loans, and personal loans in India.',
    directAnswer: 'An Equated Monthly Instalment (EMI) is the fixed monthly payment made towards a loan. For a ₹30,00,000 loan at 8.5% p.a. over 20 years, the monthly EMI is ₹26,035, with ₹32,48,327 paid in total interest. Longer tenures lower EMI but raise total interest.',
    formula: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1], where P is loan principal, r is monthly interest rate, and n is tenure in months.',
    example: () => {
      const r = core.emi(3000000, 8.5, 20);
      return `A ₹30,00,000 loan at 8.5% p.a. for 20 years has a monthly EMI of ₹${r.monthlyEmi.toLocaleString('en-IN')} and total interest of ₹${r.totalInterest.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Assumes a fixed interest rate throughout the loan tenure.', 'Excludes processing fees, stamp duty, and prepayment charges.'],
    faqs: [
      ['How can I reduce total loan interest?', 'Making part-prepayments early in the tenure or choosing a shorter tenure significantly reduces total interest.'],
      ['Does EMI change with floating rates?', 'Yes. If your bank changes the repo-linked rate, either your EMI or your remaining tenure adjusts.'],
      ['Is EMI the same every month?', 'Yes, for a fixed-rate loan, the EMI stays constant while the interest share decreases and principal share increases over time.']
    ],
    related: [['/simple-interest-calculator', 'Simple Interest Calculator'], ['/in-hand-salary-calculator', 'In-Hand Salary Calculator'], ['/hra-calculator', 'HRA Calculator']],
    inputs: [
      { id: 'principal', label: 'Loan Amount (₹)', val: 3000000, min: 10000, step: 50000 },
      { id: 'rate', label: 'Interest Rate (% p.a.)', val: 8.5, min: 1, max: 30, step: 0.1 },
      { id: 'years', label: 'Loan Tenure (Years)', val: 20, min: 1, max: 35, step: 1 }
    ],
    computeExpr: 'core.emi(v.principal, v.rate, v.years)',
    resultRows: [['Monthly EMI', 'monthlyEmi', true], ['Principal', 'principal', true], ['Total Interest', 'totalInterest', true], ['Total Payment', 'totalPayment', true]]
  },
  {
    slug: 'fd-calculator',
    name: 'FD Calculator',
    title: 'FD Calculator India — Fixed Deposit Maturity | Calculatorship',
    desc: 'Calculate Fixed Deposit (FD) maturity amount and interest earned in India with standard quarterly compounding.',
    directAnswer: 'A Fixed Deposit (FD) earns guaranteed interest at a fixed rate, typically compounded quarterly by Indian banks. A ₹1,00,000 FD at 7% p.a. for 5 years grows to ₹1,41,478, earning ₹41,478 in interest before TDS.',
    formula: 'A = P × (1 + r / 4)^(4 × t) for quarterly compounding.',
    example: () => {
      const r = core.fd(100000, 7, 5, 4);
      return `A ₹1,00,000 FD at 7% p.a. compounded quarterly for 5 years matures at ₹${r.totalAmount.toLocaleString('en-IN')} (interest: ₹${r.interest.toLocaleString('en-IN')}).`;
    },
    assumptions: ['Uses quarterly compounding (4 times a year), the standard for most Indian bank FDs.', 'Does not deduct TDS (10% if interest exceeds statutory threshold) or income tax.'],
    faqs: [
      ['Is FD interest taxable?', 'Yes, FD interest is taxed at your slab rate. Banks also deduct TDS if annual interest crosses the statutory limit.'],
      ['Do senior citizens get higher FD rates?', 'Most banks offer an additional 0.25% to 0.50% p.a. to senior citizens.'],
      ['What is a tax-saving FD?', 'A 5-year lock-in FD eligible for deduction under Section 80C in the Old Tax Regime.']
    ],
    related: [['/scss-calculator', 'SCSS Calculator'], ['/compound-interest-calculator', 'Compound Interest Calculator'], ['/income-tax-calculator', 'Income Tax Calculator']],
    inputs: [
      { id: 'principal', label: 'Deposit Amount (₹)', val: 100000, min: 1000, step: 5000 },
      { id: 'rate', label: 'Interest Rate (% p.a.)', val: 7, min: 1, max: 15, step: 0.1 },
      { id: 'years', label: 'Tenure (Years)', val: 5, min: 1, max: 20, step: 1 }
    ],
    computeExpr: 'core.fd(v.principal, v.rate, v.years, 4)',
    resultRows: [['Principal', 'principal', true], ['Interest Earned', 'interest', true], ['Maturity Value', 'totalAmount', true]]
  },
  {
    slug: 'scss-calculator',
    name: 'SCSS Calculator',
    title: 'SCSS Calculator — Senior Citizens Savings Scheme | Calculatorship',
    desc: 'Calculate quarterly interest payout and 5-year total interest for the Senior Citizens Savings Scheme (SCSS) at 8.2% p.a.',
    directAnswer: 'The Senior Citizens Savings Scheme (SCSS) pays quarterly interest over a 5-year tenure. At 8.2% p.a., a ₹15,00,000 deposit pays ₹30,750 every quarter, totalling ₹6,15,000 in interest over 5 years, with the ₹15,00,000 principal returned at maturity.',
    formula: 'Quarterly Interest = (Deposit × Annual Rate / 100) / 4; Total 5-Year Interest = Quarterly Interest × 20.',
    example: () => {
      const r = core.scss(1500000, 8.2);
      return `A ₹15,00,000 SCSS deposit at 8.2% p.a. pays ₹${r.quarterlyInterest.toLocaleString('en-IN')} per quarter and ₹${r.totalInterest.toLocaleString('en-IN')} total interest over 5 years.`;
    },
    assumptions: ['Uses the 8.2% p.a. rate from the existing codebase (unverified against current quarter notification).', 'Assumes a 5-year tenure with quarterly interest payout (non-compounding).'],
    faqs: [
      ['Who can open an SCSS account?', 'Resident individuals aged 60 years and above (and certain retired defence/civilian employees aged 50–60).'],
      ['Is SCSS interest taxable?', 'Yes, SCSS interest is taxable as per your income tax slab, and TDS applies above the statutory limit.'],
      ['What is the maximum SCSS deposit?', 'The statutory maximum limit is ₹30,00,000 per individual.']
    ],
    related: [['/fd-calculator', 'FD Calculator'], ['/ssy-calculator', 'SSY Calculator'], ['/income-tax-calculator', 'Income Tax Calculator']],
    inputs: [
      { id: 'deposit', label: 'Deposit Amount (₹)', val: 1500000, min: 1000, max: 3000000, step: 10000 },
      { id: 'rate', label: 'Interest Rate (% p.a.)', val: 8.2, min: 1, max: 15, step: 0.1 }
    ],
    computeExpr: 'core.scss(v.deposit, v.rate)',
    resultRows: [['Deposit', 'deposit', true], ['Quarterly Interest', 'quarterlyInterest', true], ['Total Interest (5 Yrs)', 'totalInterest', true], ['Maturity Value', 'maturityValue', true]]
  },
  {
    slug: 'ssy-calculator',
    name: 'SSY Calculator',
    title: 'SSY Calculator — Sukanya Samriddhi Yojana | Calculatorship',
    desc: 'Project your Sukanya Samriddhi Yojana (SSY) maturity corpus after 21 years with 15 years of annual deposits at 8.2% p.a.',
    directAnswer: 'Sukanya Samriddhi Yojana (SSY) requires deposits for 15 years and matures after 21 years. Depositing ₹1,50,000 per year for 15 years (₹22,50,000 total) at 8.2% p.a. grows to an estimated ₹71,82,119 at maturity. Interest and maturity proceeds are tax-exempt.',
    formula: 'Annual compounding for 21 years, with deposits added in years 1 to 15.',
    example: () => {
      const r = core.ssy(150000, 8.2, 15, 21);
      return `Depositing ₹1,50,000/year for 15 years at 8.2% p.a. totals ₹${r.invested.toLocaleString('en-IN')} invested and matures at ₹${r.maturityValue.toLocaleString('en-IN')} after 21 years.`;
    },
    assumptions: ['Uses 8.2% p.a. rate from the existing codebase.', 'Assumes deposits are made at the start of each financial year for 15 years and held until year 21.'],
    faqs: [
      ['What is the deposit limit in SSY?', 'Minimum ₹250 and maximum ₹1,50,000 per financial year.'],
      ['Is SSY maturity amount taxable?', 'No, SSY enjoys EEE (Exempt-Exempt-Exempt) tax status under Indian tax law.'],
      ['When does SSY mature?', '21 years from the date of account opening, or upon the girl child’s marriage after age 18.']
    ],
    related: [['/epf-calculator', 'EPF Calculator'], ['/nps-calculator', 'NPS Calculator'], ['/fd-calculator', 'FD Calculator']],
    inputs: [
      { id: 'deposit', label: 'Yearly Deposit (₹)', val: 150000, min: 250, max: 150000, step: 1000 },
      { id: 'rate', label: 'Interest Rate (% p.a.)', val: 8.2, min: 1, max: 15, step: 0.1 }
    ],
    computeExpr: 'core.ssy(v.deposit, v.rate, 15, 21)',
    resultRows: [['Total Invested (15 Yrs)', 'invested', true], ['Total Interest', 'interest', true], ['Maturity Value (21 Yrs)', 'maturityValue', true]]
  },
  {
    slug: 'epf-calculator',
    name: 'EPF Calculator',
    title: 'EPF Calculator — Employees Provident Fund | Calculatorship',
    desc: 'Estimate your Employees Provident Fund (EPF) retirement corpus based on monthly basic salary, contribution %, and 8.25% p.a. interest.',
    directAnswer: 'The Employees’ Provident Fund (EPF) combines your 12% monthly basic salary contribution with your employer’s 3.67% EPF share, compounding at 8.25% p.a. On a ₹30,000 monthly basic salary over 25 years, the estimated corpus reaches ₹43,19,200.',
    formula: 'Annual Balance = (Previous Balance + Employee Annual Contribution + Employer EPF Contribution) × (1 + r).',
    example: () => {
      const r = core.epf(30000, 12, 3.67, 8.25, 25, 0);
      return `With ₹30,000 monthly basic salary over 25 years at 8.25% p.a., employee contribution is ₹${r.employeeContribution.toLocaleString('en-IN')}, employer contribution is ₹${r.employerContribution.toLocaleString('en-IN')}, and total corpus is ₹${r.totalCorpus.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Uses 8.25% p.a. EPF rate from the existing codebase.', 'Employer 8.33% EPS pension share is excluded from the EPF corpus calculation.'],
    faqs: [
      ['Why is employer EPF contribution 3.67%?', 'Out of the employer’s 12% contribution, 8.33% goes to EPS (pension) and 3.67% goes to EPF.'],
      ['Is EPF interest tax-free?', 'Interest on employee contributions up to ₹2.5 lakh per year is tax-free if you complete 5 years of continuous service.'],
      ['Can I increase my EPF contribution?', 'Yes, through Voluntary Provident Fund (VPF).']
    ],
    related: [['/nps-calculator', 'NPS Calculator'], ['/gratuity-calculator', 'Gratuity Calculator'], ['/in-hand-salary-calculator', 'In-Hand Salary Calculator']],
    inputs: [
      { id: 'basic', label: 'Monthly Basic + DA (₹)', val: 30000, min: 1000, step: 1000 },
      { id: 'empPct', label: 'Employee Contribution (%)', val: 12, min: 1, max: 100, step: 0.5 },
      { id: 'erPct', label: 'Employer EPF (%)', val: 3.67, min: 0, max: 12, step: 0.01 },
      { id: 'rate', label: 'EPF Interest Rate (% p.a.)', val: 8.25, min: 1, max: 15, step: 0.05 },
      { id: 'years', label: 'Years to Retirement', val: 25, min: 1, max: 45, step: 1 }
    ],
    computeExpr: 'core.epf(v.basic, v.empPct, v.erPct, v.rate, v.years, 0)',
    resultRows: [['Employee Contribution', 'employeeContribution', true], ['Employer Contribution', 'employerContribution', true], ['Total EPF Corpus', 'totalCorpus', true]]
  },
  {
    slug: 'nps-calculator',
    name: 'NPS Calculator',
    title: 'NPS Calculator — National Pension System | Calculatorship',
    desc: 'Project your National Pension System (NPS) retirement corpus, tax-free lump sum withdrawal, and estimated monthly pension.',
    directAnswer: 'The National Pension System (NPS) builds a retirement corpus through monthly contributions. Contributing ₹5,000/month from age 30 to 60 at 10% p.a. builds an estimated ₹1,13,96,627 corpus. Allocating 40% to an annuity at 6% p.a. yields ₹22,793/month pension and ₹68,37,976 lump sum.',
    formula: 'Corpus follows monthly SIP compounding; Annuity Corpus = Corpus × Annuity %; Monthly Pension = (Annuity Corpus × Annuity Rate) / 12.',
    example: () => {
      const r = core.nps(5000, 10, 30, 60, 40, 6);
      return `Contributing ₹5,000/month from age 30 to 60 at 10% p.a. builds ₹${r.totalCorpus.toLocaleString('en-IN')}, with ₹${r.lumpSum.toLocaleString('en-IN')} lump sum and ₹${r.monthlyPension.toLocaleString('en-IN')}/month pension.`;
    },
    assumptions: ['Assumes constant monthly contribution and return rate until age 60.', 'Minimum 40% annuity purchase is required at normal exit at age 60.'],
    faqs: [
      ['How much of NPS corpus can be withdrawn as lump sum?', 'Up to 60% of the corpus can be withdrawn tax-free at age 60; at least 40% must buy an annuity.'],
      ['Is NPS pension taxable?', 'Yes, the monthly pension received from the annuity is taxed as per your income slab.'],
      ['Does NPS have tax benefits?', 'Yes, deductions are available under Section 80CCD(1), 80CCD(1B), and 80CCD(2) depending on the tax regime.']
    ],
    related: [['/epf-calculator', 'EPF Calculator'], ['/', 'SIP Calculator'], ['/income-tax-calculator', 'Income Tax Calculator']],
    inputs: [
      { id: 'monthly', label: 'Monthly Contribution (₹)', val: 5000, min: 500, step: 500 },
      { id: 'rate', label: 'Expected Return (% p.a.)', val: 10, min: 1, max: 20, step: 0.5 },
      { id: 'age', label: 'Current Age (Years)', val: 30, min: 18, max: 59, step: 1 },
      { id: 'annuityPct', label: 'Annuity Allocation (%)', val: 40, min: 40, max: 100, step: 5 }
    ],
    computeExpr: 'core.nps(v.monthly, v.rate, v.age, 60, v.annuityPct, 6)',
    resultRows: [['Total Invested', 'invested', true], ['Total Corpus', 'totalCorpus', true], ['Lump Sum (Tax-Free)', 'lumpSum', true], ['Est. Monthly Pension', 'monthlyPension', true]]
  },
  {
    slug: 'income-tax-calculator',
    name: 'Income Tax Calculator',
    title: 'Income Tax Calculator India FY 2026-27 | Calculatorship',
    desc: 'Calculate Indian Income Tax liability under the New Tax Regime (FY 2026-27) and Old Tax Regime with standard deduction and 4% cess.',
    directAnswer: 'Under the New Tax Regime (FY 2026-27), salaried individuals get a ₹75,000 standard deduction and Section 87A rebate up to ₹12,00,000 taxable income, resulting in zero tax up to ₹12,75,000 gross salary. Above that, slab rates from 5% to 30% plus 4% cess apply.',
    formula: 'Taxable Income = Gross Income − Standard Deduction − Eligible Deductions; Total Tax = Slab Tax + 4% Health & Education Cess.',
    example: () => {
      const r = core.incomeTax(1500000, 'new', 0);
      return `On ₹15,00,000 gross income under the New Regime, taxable income is ₹${r.taxableIncome.toLocaleString('en-IN')}, total tax (including 4% cess) is ₹${r.totalTax.toLocaleString('en-IN')}, and take-home is ₹${r.takeHome.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Uses New Regime slabs and ₹75,000 standard deduction from the existing codebase.', 'Does not include surcharge for incomes above ₹50 lakh.'],
    faqs: [
      ['What is the standard deduction in the New Regime?', '₹75,000 for salaried individuals and pensioners.'],
      ['Up to what income is tax zero in the New Regime?', 'Taxable income up to ₹12,00,000 qualifies for Section 87A rebate (₹12,75,000 gross for salaried).'],
      ['Is 4% cess added to all tax?', 'Yes, 4% Health and Education Cess is levied on the base income tax.']
    ],
    related: [['/in-hand-salary-calculator', 'In-Hand Salary Calculator'], ['/hra-calculator', 'HRA Calculator'], ['/advance-tax-calculator', 'Advance Tax Calculator']],
    inputs: [
      { id: 'income', label: 'Annual Gross Income (₹)', val: 1500000, min: 0, step: 25000 },
      { id: 'regime', label: 'Tax Regime', type: 'select', options: [['new', 'New Regime (FY 2026-27)'], ['old', 'Old Regime']] },
      { id: 'deductions', label: 'Old Regime Deductions (₹)', val: 0, min: 0, step: 10000 }
    ],
    computeExpr: 'core.incomeTax(v.income, v.regime, v.deductions)',
    resultRows: [['Taxable Income', 'taxableIncome', true], ['Base Tax', 'baseTax', true], ['4% Cess', 'cess', true], ['Total Tax', 'totalTax', true], ['Annual Take-Home', 'takeHome', true]]
  },
  {
    slug: 'advance-tax-calculator',
    name: 'Advance Tax Calculator',
    title: 'Advance Tax Calculator India — Quarterly Instalments | Calculatorship',
    desc: 'Calculate quarterly advance tax instalments (15 June, 15 Sept, 15 Dec, 15 March) after deducting TDS in India.',
    directAnswer: 'If your net tax liability after TDS is ₹10,000 or more, Indian tax law requires paying advance tax in four quarterly instalments: 15% by 15 June, 45% cumulative by 15 September, 75% cumulative by 15 December, and 100% by 15 March.',
    formula: 'Net Tax = Estimated Tax − TDS; Instalments: Q1 = 15%, Q2 = 30%, Q3 = 30%, Q4 = 25% (if Net Tax ≥ ₹10,000).',
    example: () => {
      const r = core.advanceTax(100000, 20000);
      return `With ₹1,00,000 estimated tax and ₹20,000 TDS, net tax is ₹${r.netTax.toLocaleString('en-IN')}, split into Q1: ₹${r.q1.toLocaleString('en-IN')}, Q2: ₹${r.q2.toLocaleString('en-IN')}, Q3: ₹${r.q3.toLocaleString('en-IN')}, Q4: ₹${r.q4.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Applies to non-presumptive taxpayers; Section 44AD/44ADA taxpayers pay 100% by 15 March.', 'If net tax is below ₹10,000, advance tax is not required.'],
    faqs: [
      ['Who must pay advance tax?', 'Any taxpayer whose estimated tax liability for the year minus TDS is ₹10,000 or more.'],
      ['What if I miss an advance tax due date?', 'Interest under Sections 234B and 234C may apply on the shortfall.'],
      ['Are senior citizens exempt?', 'Resident senior citizens (60+) with no business or profession income are exempt from advance tax.']
    ],
    related: [['/income-tax-calculator', 'Income Tax Calculator'], ['/gst-calculator', 'GST Calculator'], ['/in-hand-salary-calculator', 'In-Hand Salary Calculator']],
    inputs: [
      { id: 'tax', label: 'Estimated Annual Tax (₹)', val: 100000, min: 0, step: 5000 },
      { id: 'tds', label: 'TDS / TCS Already Deducted (₹)', val: 20000, min: 0, step: 1000 }
    ],
    computeExpr: 'core.advanceTax(v.tax, v.tds)',
    resultRows: [['Net Tax Payable', 'netTax', true], ['Q1 (by 15 June)', 'q1', true], ['Q2 (by 15 Sept)', 'q2', true], ['Q3 (by 15 Dec)', 'q3', true], ['Q4 (by 15 March)', 'q4', true]]
  },
  {
    slug: 'hra-calculator',
    name: 'HRA Calculator',
    title: 'HRA Exemption Calculator — Section 10(13A) | Calculatorship',
    desc: 'Calculate your House Rent Allowance (HRA) tax exemption under Section 10(13A) for metro and non-metro cities in India.',
    directAnswer: 'Under Section 10(13A) of the Old Tax Regime, HRA exemption is the lowest of: actual HRA received, rent paid minus 10% of basic salary + DA, or 50% of basic + DA (metro) / 40% (non-metro). HRA exemption is not available under the New Tax Regime.',
    formula: 'Exempt HRA = min(Actual HRA, Rent Paid − 10% of Salary, 50% or 40% of Salary).',
    example: () => {
      const r = core.hra(600000, 0, 240000, 180000, true);
      return `For ₹6,00,000 basic salary, ₹2,40,000 HRA received, and ₹1,80,000 rent in a metro city, exempt HRA is ₹${r.exemptHra.toLocaleString('en-IN')} and taxable HRA is ₹${r.taxableHra.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Applies only to salaried employees opting for the Old Tax Regime.', 'Metro cities for HRA are Delhi, Mumbai, Kolkata, and Chennai.'],
    faqs: [
      ['Can I claim HRA in the New Tax Regime?', 'No, Section 10(13A) HRA exemption is only available in the Old Tax Regime.'],
      ['Which cities count as metro for 50% HRA?', 'Delhi, Mumbai, Kolkata, and Chennai.'],
      ['Is landlord PAN required?', 'Yes, if annual rent exceeds ₹1,00,000, landlord PAN is required for employer verification.']
    ],
    related: [['/income-tax-calculator', 'Income Tax Calculator'], ['/in-hand-salary-calculator', 'In-Hand Salary Calculator'], ['/emi-calculator', 'EMI Calculator']],
    inputs: [
      { id: 'basic', label: 'Annual Basic Salary (₹)', val: 600000, min: 0, step: 10000 },
      { id: 'da', label: 'Annual Dearness Allowance (₹)', val: 0, min: 0, step: 5000 },
      { id: 'hra', label: 'Annual HRA Received (₹)', val: 240000, min: 0, step: 10000 },
      { id: 'rent', label: 'Annual Rent Paid (₹)', val: 180000, min: 0, step: 10000 },
      { id: 'metro', label: 'City Type', type: 'select', options: [['1', 'Metro (Delhi, Mumbai, Kolkata, Chennai)'], ['0', 'Non-Metro']] }
    ],
    computeExpr: 'core.hra(v.basic, v.da, v.hra, v.rent, v.metro === "1")',
    resultRows: [['Exempt HRA', 'exemptHra', true], ['Taxable HRA', 'taxableHra', true]]
  },
  {
    slug: 'in-hand-salary-calculator',
    name: 'In-Hand Salary Calculator',
    title: 'In-Hand Salary Calculator India — CTC to Take-Home | Calculatorship',
    desc: 'Convert annual CTC to monthly in-hand take-home salary after deducting EPF, Professional Tax, and Income Tax.',
    directAnswer: 'Your in-hand salary is your annual CTC minus employee EPF, Professional Tax, and Income Tax. On a ₹12,00,000 CTC under the New Tax Regime (with ₹21,600 EPF and ₹2,400 Professional Tax), income tax is zero and monthly take-home is ₹98,000.',
    formula: 'Annual In-Hand = Annual CTC − Employee EPF − Professional Tax − Annual Income Tax; Monthly In-Hand = Annual In-Hand / 12.',
    example: () => {
      const r = core.inHandSalary(1200000, 21600, 2400, 'new');
      return `On ₹12,00,000 CTC under the New Regime, annual tax is ₹${r.annualTax.toLocaleString('en-IN')}, annual in-hand is ₹${r.annualInHand.toLocaleString('en-IN')}, and monthly take-home is ₹${r.monthlyInHand.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Assumes CTC excludes employer-side PF/gratuity or that you enter your gross taxable CTC.', 'Professional tax varies by state (capped at ₹2,500/year).'],
    faqs: [
      ['Why is in-hand salary lower than CTC / 12?', 'CTC includes deductions like EPF, Professional Tax, and TDS, plus employer contributions.'],
      ['Which tax regime gives higher take-home?', 'For most salaried individuals without large deductions, the New Regime gives higher take-home.'],
      ['Does this include variable bonus?', 'Enter your total fixed + variable CTC to estimate average monthly take-home.']
    ],
    related: [['/income-tax-calculator', 'Income Tax Calculator'], ['/epf-calculator', 'EPF Calculator'], ['/hra-calculator', 'HRA Calculator']],
    inputs: [
      { id: 'ctc', label: 'Annual CTC (₹)', val: 1200000, min: 0, step: 25000 },
      { id: 'epf', label: 'Annual Employee EPF (₹)', val: 21600, min: 0, step: 1200 },
      { id: 'pt', label: 'Annual Professional Tax (₹)', val: 2400, min: 0, step: 200 },
      { id: 'regime', label: 'Tax Regime', type: 'select', options: [['new', 'New Regime (FY 2026-27)'], ['old', 'Old Regime']] }
    ],
    computeExpr: 'core.inHandSalary(v.ctc, v.epf, v.pt, v.regime)',
    resultRows: [['Annual CTC', 'annualCtc', true], ['Annual Tax', 'annualTax', true], ['Annual In-Hand', 'annualInHand', true], ['Monthly Take-Home', 'monthlyInHand', true]]
  },
  {
    slug: 'gratuity-calculator',
    name: 'Gratuity Calculator',
    title: 'Gratuity Calculator India — Payment of Gratuity Act | Calculatorship',
    desc: 'Calculate statutory gratuity payable in India based on last drawn Basic + DA salary and completed years of service.',
    directAnswer: 'Under the Payment of Gratuity Act, 1972, employees completing 5 years of continuous service receive gratuity calculated as (15 × Last Drawn Basic + DA × Years of Service) / 26. For ₹50,000 monthly Basic + DA and 10 years, gratuity is ₹2,88,462.',
    formula: 'Gratuity = (Last Drawn Basic + DA × 15 × Completed Years) / 26 (for organisations covered under the Act).',
    example: () => {
      const r = core.gratuity(50000, 10, true);
      return `With ₹50,000 last drawn Basic + DA and 10 years of service, statutory gratuity is ₹${r.gratuityAmount.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Assumes eligibility after 5 years of continuous service (exception: death or disablement).', 'For covered employees, 6 months or more in the final year is rounded up to the next full year.'],
    faqs: [
      ['What is the minimum service for gratuity?', '5 years of continuous service under the Payment of Gratuity Act, 1972.'],
      ['Why is 26 used in the denominator?', '26 represents the number of working days in a month, and 15 represents 15 days of salary per year of service.'],
      ['Is gratuity taxable?', 'Gratuity is tax-exempt up to ₹20,00,000 for private-sector employees covered under the Act.']
    ],
    related: [['/epf-calculator', 'EPF Calculator'], ['/in-hand-salary-calculator', 'In-Hand Salary Calculator'], ['/income-tax-calculator', 'Income Tax Calculator']],
    inputs: [
      { id: 'salary', label: 'Last Drawn Basic + DA (₹)', val: 50000, min: 1000, step: 1000 },
      { id: 'years', label: 'Years of Service', val: 10, min: 1, max: 50, step: 0.5 }
    ],
    computeExpr: 'core.gratuity(v.salary, v.years, true)',
    resultRows: [['Years Counted', 'yearsCounted', false], ['Gratuity Amount', 'gratuityAmount', true]]
  },
  {
    slug: 'gst-calculator',
    name: 'GST Calculator',
    title: 'GST Calculator India — Add or Remove GST | Calculatorship',
    desc: 'Calculate GST-inclusive or GST-exclusive prices in India at 5%, 12%, 18%, or 28% with automatic CGST and SGST breakdown.',
    directAnswer: 'Goods and Services Tax (GST) in India is levied at 5%, 12%, 18%, or 28% depending on the good or service. Adding 18% GST to ₹10,000 gives ₹1,800 GST (₹900 CGST + ₹900 SGST) and a total of ₹11,800.',
    formula: 'Exclusive: GST = Amount × Rate / 100; Inclusive: Base = Amount / (1 + Rate / 100). CGST = SGST = GST / 2.',
    example: () => {
      const r = core.gst(10000, 18, 'exclusive');
      return `Adding 18% GST to ₹10,000 gives ₹${r.gstAmount.toLocaleString('en-IN')} GST (CGST ₹${r.cgst} + SGST ₹${r.sgst}) and a total of ₹${r.totalAmount.toLocaleString('en-IN')}.`;
    },
    assumptions: ['Splits GST equally into CGST and SGST for intra-state supply; for inter-state supply, IGST equals the full GST amount.'],
    faqs: [
      ['What is the difference between GST exclusive and inclusive?', 'Exclusive adds GST on top of the base price; inclusive extracts the GST already embedded in the final price.'],
      ['When is IGST used instead of CGST + SGST?', 'IGST applies to inter-state transactions, while CGST + SGST applies to intra-state transactions.'],
      ['What are the main GST slabs in India?', '5%, 12%, 18%, and 28% (with 0% for essential exempt items).']
    ],
    related: [['/income-tax-calculator', 'Income Tax Calculator'], ['/advance-tax-calculator', 'Advance Tax Calculator'], ['/simple-interest-calculator', 'Simple Interest Calculator']],
    inputs: [
      { id: 'amount', label: 'Amount (₹)', val: 10000, min: 0, step: 100 },
      { id: 'rate', label: 'GST Rate (%)', type: 'select', options: [['5', '5%'], ['12', '12%'], ['18', '18%'], ['28', '28%']], defaultVal: '18' },
      { id: 'mode', label: 'Calculation Mode', type: 'select', options: [['exclusive', 'Add GST (Exclusive)'], ['inclusive', 'Remove GST (Inclusive)']] }
    ],
    computeExpr: 'core.gst(v.amount, Number(v.rate), v.mode)',
    resultRows: [['Net Amount', 'netAmount', true], ['Total GST', 'gstAmount', true], ['CGST', 'cgst', true], ['SGST', 'sgst', true], ['Total Amount', 'totalAmount', true]]
  }
];

function renderPage(c) {
  const inputsHtml = c.inputs.map(inp => {
    if (inp.type === 'select') {
      const opts = inp.options.map(([val, lbl]) => `<option value="${val}"${inp.defaultVal === val ? ' selected' : ''}>${lbl}</option>`).join('');
      return `<div class="field"><label for="inp-${inp.id}">${inp.label}</label><select id="inp-${inp.id}" name="${inp.id}">${opts}</select></div>`;
    }
    const minVal = inp.min ?? 0;
    const maxAttr = inp.max !== undefined ? inp.max : Math.max(inp.val * 5, 100000);
    return `<div class="field"><label for="inp-${inp.id}">${inp.label}</label><input id="inp-${inp.id}" name="${inp.id}" type="number" inputmode="decimal" value="${inp.val}" min="${minVal}"${inp.max !== undefined ? ` max="${inp.max}"` : ''} step="${inp.step ?? 1}" aria-describedby="calc-error" required><input type="range" class="range-slider" data-sync="inp-${inp.id}" aria-label="${inp.label} slider" value="${inp.val}" min="${minVal}" max="${maxAttr}" step="${inp.step ?? 1}"><div class="field-limits"><span>${minVal}</span><span>${maxAttr}</span></div></div>`;
  }).join('\n          ');

  const readInputsCode = c.inputs.map(inp => {
    if (inp.type === 'select') return `${inp.id}: form.elements['${inp.id}'].value`;
    return `${inp.id}: parseFloat(form.elements['${inp.id}'].value)`;
  }).join(', ');

  const renderRowsCode = c.resultRows.map(([lbl, key, isMoney]) => {
    const valExpr = isMoney ? `fmt(out.${key})` : `out.${key}`;
    return `'<div class="stat-row"><span>${lbl}</span><strong>' + ${valExpr} + '</strong></div>'`;
  }).join(' + ');

  const faqSchema = c.faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }));

  const ldJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: c.name,
        url: `https://www.calculatorship.in/${c.slug}`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }
      },
      {
        '@type': 'WebPage',
        name: c.name,
        url: `https://www.calculatorship.in/${c.slug}`,
        description: c.desc
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.calculatorship.in/' },
          { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://www.calculatorship.in/calculators' },
          { '@type': 'ListItem', position: 3, name: c.name, item: `https://www.calculatorship.in/${c.slug}` }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqSchema
      }
    ]
  };

  return `<!-- ${c.slug}.html — ${c.name} -->
<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${c.title}</title>
  <meta name="description" content="${c.desc}">
  <link rel="canonical" href="https://www.calculatorship.in/${c.slug}">
  <meta name="robots" content="index,follow">
  <meta property="og:title" content="${c.title}">
  <meta property="og:description" content="${c.desc}">
  <meta property="og:url" content="https://www.calculatorship.in/${c.slug}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Calculatorship">
  <meta property="og:image" content="https://www.calculatorship.in/og-image.jpg">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <!-- @partial:snippets-ads -->
  <!-- @endpartial:snippets-ads -->
  <link rel="stylesheet" href="/assets/css/style.css">
  <script type="application/ld+json">${JSON.stringify(ldJson)}</script>
</head>
<body>
  <!-- @partial:header -->
  <!-- @endpartial:header -->
  <main id="main-content" class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a> &rsaquo; <a href="/calculators">Calculators</a> &rsaquo; <span aria-current="page">${c.name}</span>
    </nav>
    <h1>${c.name}</h1>
    <div class="callout direct-answer">${c.directAnswer}</div>

    <noscript><p class="callout">JavaScript is required to run this interactive calculator. Please enable JavaScript in your browser.</p></noscript>

    <section class="calc-layout" aria-label="${c.name}">
      <form id="calc-form" class="card">
        <h2>Inputs</h2>
        ${inputsHtml}
        <p id="calc-error" class="field-error" role="alert" hidden></p>
        <button type="button" id="calc-reset" class="btn btn-secondary">Reset</button>
      </form>
      <div class="card calc-results-card">
        <h2>Your result</h2>
        <div id="calc-results" class="stat-grid" aria-live="polite"></div>
      </div>
    </section>

    <div class="ad-slot" aria-label="Advertisement">Advertisement</div>

    <section class="prose">
      <h2>How This Is Calculated</h2>
      <div class="formula-box">${c.formula}</div>

      <h2>Worked Example</h2>
      <p>${c.example()}</p>

      <h2>Key Things to Know</h2>
      <p>Use this ${c.name} to compare scenarios by adjusting the inputs or sliders above. Small changes in tenure, rate, or contribution can significantly change the final estimate over time. Always verify statutory rates and tax rules against official portals before making financial decisions.</p>

      <h2>Assumptions &amp; Limitations</h2>
      <ul>
        ${c.assumptions.map(a => `<li>${a}</li>`).join('\n        ')}
      </ul>

      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">
        ${c.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n        ')}
      </div>
    </section>

    <section class="section">
      <h2>Related Calculators</h2>
      <div class="grid grid-3">
        ${c.related.map(([href, label]) => `<a class="card calc-card" href="${href}"><span class="calc-card-title">${label}</span></a>`).join('\n        ')}
      </div>
    </section>

    <p class="disclaimer-note">Calculated returns and results are estimates for educational use only, are not guaranteed, and may vary with market performance or statutory changes. Read the full <a href="/disclaimer">Disclaimer</a>.</p>
  </main>
  <!-- @partial:footer -->
  <!-- @endpartial:footer -->
  <script src="/assets/js/main.js" defer></script>
  <script src="/assets/js/rates.js" defer></script>
  <script src="/assets/js/calc-core.js" defer></script>
  <script src="/assets/js/disclaimers.js" defer></script>
  <script src="/assets/js/calc-ui.js" defer></script>
  <script>
    document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: '${c.slug}',
        readInputs: function (form) { return { ${readInputsCode} }; },
        compute: function (v) { return ${c.computeExpr}; },
        renderResults: function (out, fmt) { return ${renderRowsCode}; }
      });
    });
  </script>
</body>
</html>
`;
}

for (const c of CALCS) {
  fs.writeFileSync(path.join(__dirname, '..', 'public', `${c.slug}.html`), renderPage(c), 'utf8');
}
console.log(`Generated ${CALCS.length} calculator pages.`);
