/* tools/data/loans.js — EMI, home loan eligibility, loan prepayment, simple interest. */

module.exports = [
  {
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    group: 'Loans',
    question: 'What is my monthly loan EMI?',
    title: 'EMI Calculator: Home, Car & Personal Loan EMI',
    desc: 'Work out the monthly EMI, total interest and total payment for a home, car or personal loan from the amount, rate and tenure.',
    answer: 'A ₹30,00,000 loan at 8.5% for 20 years has an EMI of ₹26,035 — ₹32,48,327 of interest and ₹62,48,327 paid in total.',
    intro: 'This EMI calculator turns a loan amount, an annual interest rate and a tenure into the fixed monthly payment, and shows how much of the total goes to interest.',
    formula: 'EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1], where P is the loan amount, r the monthly rate (annual ÷ 12 ÷ 100) and n the number of months.',
    formulaNote: 'The EMI is the same every month; what changes is the split — early payments are mostly interest, later ones mostly principal.',
    howto: [
      'Loan amount (₹) — what you borrow.',
      'Interest rate (% p.a.) — the annual rate the lender quotes.',
      'Tenure (years) — how long you will repay.'
    ],
    example: '₹30,00,000 at 8.5% for 20 years: r = 8.5 ÷ 12 ÷ 100 = 0.00708; n = 240 months; EMI = ₹26,035. Total payment ₹62,48,327, of which ₹32,48,327 is interest.',
    readResult: 'Monthly EMI is what leaves your account each month. Total interest is the cost of the loan over its whole life. Total payment is the two added together. A longer tenure lowers the EMI but raises the total interest.',
    assumptions: [
      'Assumes a fixed interest rate and equal monthly payments for the whole tenure.',
      'Excludes processing fees, insurance, stamp duty and prepayment charges.',
      'Uses the reducing-balance method that Indian lenders use for home, car and personal loans.'
    ],
    mistakes: [
      'Comparing a flat-rate quote with a reducing-balance EMI. A 9% flat rate is roughly a 16–17% reducing-balance rate.',
      'Choosing a longer tenure for the lower EMI without checking the extra interest.',
      'Forgetting that a floating-rate loan\'s EMI can change when the repo rate moves.',
      'Entering a monthly rate as an annual rate.'
    ],
    faqs: [
      ['How is EMI calculated?', 'EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where r is the monthly rate and n the number of months. For ₹30,00,000 at 8.5% over 20 years that gives ₹26,035.'],
      ['Does a longer tenure reduce the EMI?', 'Yes, and it raises the total interest. The same ₹30,00,000 loan at 8.5% costs far more interest over 25 years than over 15.'],
      ['What is the difference between flat rate and reducing balance?', 'A flat rate charges interest on the whole original amount for the whole tenure. A reducing-balance loan charges interest only on what is still owed, so the same quoted rate costs less.'],
      ['Can I prepay and cut the interest?', 'Yes. Most lenders allow part-prepayment; the loan prepayment calculator shows how many months and how much interest an extra payment saves.'],
      ['Does the EMI change with a floating rate?', 'Yes. On a repo-linked loan a rate change moves either the EMI or the remaining tenure, depending on the lender\'s terms.']
    ],
    inputs: [
      { id: 'amount', label: 'Loan amount (₹)', type: 'number', value: 3000000, min: 10000, step: 10000 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 8.5, min: 0.5, max: 30, step: 0.05 },
      { id: 'years', label: 'Tenure (years)', type: 'number', value: 20, min: 1, max: 40, step: 1 }
    ],
    compute: function (v) { return core.emi(v.amount, v.rate, v.years); },
    rows: [['Monthly EMI', 'monthlyEmi', 'money'], ['Principal', 'principal', 'money'], ['Total interest', 'totalInterest', 'money'], ['Total payment', 'totalPayment', 'money']],
    working: function (v, o) {
      var r = (v.rate / 12 / 100).toFixed(6);
      return [
        'Loan ' + inr(v.amount) + ' at ' + v.rate + '% a year for ' + v.years + ' years',
        'Monthly rate r = ' + v.rate + ' ÷ 12 ÷ 100 = ' + r,
        'n = ' + v.years + ' × 12 = ' + o.months + ' months',
        'EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)',
        'Total interest = ' + inr(o.monthlyEmi) + ' × ' + o.months + ' − ' + inr(v.amount) + ' = ' + inr(o.totalInterest),
        'EMI = ' + inr(o.monthlyEmi)
      ];
    },
    related: ['home-loan-eligibility-calculator', 'loan-prepayment-calculator', 'simple-interest-calculator']
  },

  {
    slug: 'home-loan-eligibility-calculator',
    name: 'Home Loan Eligibility Calculator',
    group: 'Loans',
    question: 'How much home loan can my income support?',
    title: 'Home Loan Eligibility Calculator: How Much Can I Borrow?',
    desc: 'Estimate the home loan you can get from your monthly income, existing EMIs, interest rate and tenure, using a FOIR of 40–50%.',
    answer: 'On ₹1,00,000 a month with no other EMI, at 8.5% for 20 years and a 50% FOIR, the loan works out to about ₹57,61,542.',
    intro: 'This calculator estimates how much a lender may offer from your monthly income. It applies a fixed-obligation-to-income ratio (FOIR) to find the maximum EMI, then works the loan amount back from that EMI.',
    formula: 'Max EMI = monthly income × FOIR − existing EMIs · Loan = Max EMI × [(1 + r)^n − 1] ÷ [r × (1 + r)^n]',
    formulaNote: 'r is the monthly rate and n the number of months. FOIR is the share of income a lender will let you spend on EMIs — commonly 40% to 50%.',
    howto: [
      'Monthly income (₹) — your take-home income.',
      'Existing EMIs (₹) — the total you already pay each month; enter 0 if none.',
      'Interest rate (% p.a.) and tenure (years) — the loan you are considering.',
      'FOIR (%) — the share of income the lender allows for EMIs. 50% is a common ceiling.'
    ],
    example: '₹1,00,000 income, no existing EMI, 8.5% for 20 years, 50% FOIR: max EMI ₹50,000; loan about ₹57,61,542; total payment ₹1,20,00,000, of which ₹62,38,458 is interest.',
    readResult: 'Maximum EMI is the slice of your income the lender is willing to take. The loan is the amount that EMI can repay at the rate and tenure you entered. Lenders also check credit score, age, employment type and the property\'s value — this is an estimate, not an approval.',
    assumptions: [
      'Assumes a fixed rate and a fixed FOIR for the whole tenure.',
      'Does not include the lender\'s own caps, credit-score checks, or the property\'s valuation.',
      'Assumes no other debts beyond the EMIs you enter.'
    ],
    mistakes: [
      'Leaving out an existing car or personal loan EMI — it is deducted before the loan is worked out.',
      'Using gross salary when the lender looks at net take-home pay.',
      'Assuming a 60% FOIR will be approved; most lenders stop at 40–50%.',
      'Forgetting that a higher tenure raises the loan amount but also the total interest.'
    ],
    faqs: [
      ['How much home loan can I get on my salary?', 'A common rule is that EMIs should stay within 40–50% of net monthly income. On ₹1,00,000 a month with no other EMI and 50% FOIR, at 8.5% for 20 years the loan is about ₹57.6 lakh.'],
      ['What is FOIR?', 'Fixed Obligation to Income Ratio — the share of your monthly income that goes to EMIs, including the new one. Lenders usually cap it at 40% to 50%.'],
      ['Does an existing loan reduce my eligibility?', 'Yes. Existing EMIs are subtracted from the income available for the new EMI, so the eligible loan falls.'],
      ['Is this the amount the bank will approve?', 'No. It is an estimate. Lenders also check your credit score, age, job stability, and the property\'s valuation.'],
      ['Does a longer tenure increase eligibility?', 'Yes — a longer tenure lowers the EMI for the same loan, so the same EMI supports a larger loan. The total interest also rises.']
    ],
    inputs: [
      { id: 'income', label: 'Monthly income (₹)', type: 'number', value: 100000, min: 10000, step: 5000 },
      { id: 'existingEmi', label: 'Existing EMIs (₹)', type: 'number', value: 0, min: 0, step: 1000 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 8.5, min: 0.5, max: 20, step: 0.05 },
      { id: 'years', label: 'Tenure (years)', type: 'number', value: 20, min: 1, max: 40, step: 1 },
      { id: 'foir', label: 'FOIR (%)', type: 'number', value: 50, min: 20, max: 70, step: 5 }
    ],
    compute: function (v) { return core.homeLoanEligibility(v.income, v.existingEmi, v.rate, v.years, v.foir); },
    rows: [['Maximum EMI', 'maxEmi', 'money'], ['Eligible loan', 'loan', 'money'], ['Total interest', 'totalInterest', 'money'], ['Total payment', 'totalPayment', 'money']],
    working: function (v, o) {
      return [
        'Income ' + inr(v.income) + ' a month, FOIR ' + v.foir + '% → max EMI ' + inr(o.maxEmi),
        'Existing EMIs ' + inr(v.existingEmi) + ' taken off first',
        'Loan = ' + inr(o.maxEmi) + ' × [(1 + r)^' + (v.years * 12) + ' − 1] ÷ [r × (1 + r)^' + (v.years * 12) + ']',
        'At ' + v.rate + '% for ' + v.years + ' years the loan is ' + inr(o.loan),
        'Eligible loan = ' + inr(o.loan)
      ];
    },
    related: ['emi-calculator', 'loan-prepayment-calculator', 'in-hand-salary-calculator']
  },

  {
    slug: 'loan-prepayment-calculator',
    name: 'Loan Prepayment Calculator',
    group: 'Loans',
    question: 'How much does an extra EMI save?',
    title: 'Loan Prepayment Calculator: Interest Saved by Extra EMI',
    desc: 'See how many months and how much interest an extra monthly payment saves on a home, car or personal loan.',
    answer: 'On a ₹30,00,000 loan at 8.5% for 20 years, paying ₹5,000 extra each month clears the loan in 164 months instead of 240 — saving ₹11,73,056 of interest.',
    intro: 'This loan prepayment calculator steps through the loan month by month with your regular EMI plus an extra payment, and compares it with the original schedule.',
    formula: 'Each month: interest = balance × r; balance = balance + interest − (EMI + extra). Repeat until the balance reaches zero.',
    formulaNote: 'The EMI itself comes from EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). The extra payment is applied to the principal every month.',
    howto: [
      'Loan amount (₹), interest rate (% p.a.) and tenure (years) — the loan as it stands.',
      'Extra payment (₹) — what you plan to add to each EMI.',
      'The calculator compares the original schedule with the new one.'
    ],
    example: '₹30,00,000 at 8.5% for 20 years: EMI ₹26,035. Paying ₹5,000 extra each month clears the loan in 164 months instead of 240 — 76 months earlier — and saves ₹11,73,056 of interest.',
    readResult: 'Months saved is how much earlier the loan ends. Interest saved is the difference between the original total interest and the new total interest. The extra payment goes straight to the principal, which is why even a small amount moves the end date so much.',
    assumptions: [
      'Assumes the rate stays fixed and the extra payment is made every month.',
      'Ignores prepayment charges, which some lenders apply.',
      'Assumes the EMI stays at the original amount — many lenders keep it and shorten the tenure instead.'
    ],
    mistakes: [
      'Forgetting a prepayment penalty — some loans charge 1–2% of the amount prepaid.',
      'Assuming the EMI falls. Most lenders keep the EMI and cut the tenure.',
      'Prepaying a loan with a very low rate while carrying a costlier one.',
      'Making a one-off prepayment and treating the result as monthly savings.'
    ],
    faqs: [
      ['Is it better to prepay or invest?', 'That depends on the loan rate against the after-tax return you expect from the investment, and on your emergency fund. A prepayment is a certain saving of the loan\'s interest.'],
      ['How much interest does an extra EMI save?', 'It depends on when it is paid. An extra payment early in the loan saves far more than the same amount late, because less interest has already been charged.'],
      ['Will my EMI reduce if I prepay?', 'Usually not. Most lenders keep the EMI the same and shorten the tenure. Some let you choose a lower EMI instead.'],
      ['Is there a prepayment charge?', 'For home loans on a floating rate, RBI rules bar foreclosure charges for individual borrowers. Fixed-rate loans and other loan types may carry a charge.'],
      ['Should I prepay early or late?', 'Early. Interest is front-loaded in an EMI schedule, so a rupee of prepayment early removes more future interest than the same rupee later.']
    ],
    inputs: [
      { id: 'amount', label: 'Loan amount (₹)', type: 'number', value: 3000000, min: 10000, step: 10000 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 8.5, min: 0.5, max: 30, step: 0.05 },
      { id: 'years', label: 'Tenure (years)', type: 'number', value: 20, min: 1, max: 40, step: 1 },
      { id: 'extra', label: 'Extra payment each month (₹)', type: 'number', value: 5000, min: 0, step: 500 }
    ],
    compute: function (v) { return core.loanPrepayment(v.amount, v.rate, v.years, v.extra); },
    rows: [['Monthly EMI', 'emi', 'money'], ['Months to repay', 'newMonths', 'num'], ['Months saved', 'monthsSaved', 'num'], ['Interest saved', 'interestSaved', 'money'], ['New total interest', 'newInterest', 'money']],
    working: function (v, o) {
      return [
        'Loan ' + inr(v.amount) + ' at ' + v.rate + '% for ' + v.years + ' years → EMI ' + inr(o.emi),
        'Pay ' + inr(o.emi) + ' + ' + inr(v.extra) + ' extra every month',
        'Interest at the original schedule: ' + inr(o.baseInterest),
        'New schedule: ' + o.newMonths + ' months, interest ' + inr(o.newInterest),
        'Saved ' + inr(o.interestSaved) + ' and ' + o.monthsSaved + ' months',
        'Interest saved = ' + inr(o.interestSaved)
      ];
    },
    related: ['emi-calculator', 'home-loan-eligibility-calculator', 'simple-interest-calculator']
  },

  {
    slug: 'simple-interest-calculator',
    name: 'Simple Interest Calculator',
    group: 'Loans',
    question: 'What is the simple interest on a sum?',
    title: 'Simple Interest Calculator: SI = P × R × T ÷ 100',
    desc: 'Find simple interest and the total amount from principal, annual rate and years. Shows the formula and the sum with your numbers.',
    answer: '₹1,00,000 at 10% a year for 2 years earns ₹20,000 in simple interest, for a total of ₹1,20,000.',
    intro: 'This simple interest calculator takes three inputs — the principal, the annual interest rate, and the time in years — and returns the interest earned and the total amount you get back. Interest is calculated on the original principal only.',
    formula: 'SI = (P × R × T) / 100, and Total Amount = P + SI',
    formulaNote: 'P is the principal, R the annual rate in percent and T the time in years. Nothing is compounded, so the interest is the same in year 1 and year 10.',
    howto: [
      'Principal amount (₹) — the sum the interest is calculated on.',
      'Interest rate (% p.a.) — the quoted yearly rate. If you have a monthly rate, multiply by 12 first.',
      'Time period (years) — enter part-years as decimals: 6 months is 0.5, 18 months is 1.5.'
    ],
    example: '₹1,00,000 at 10% for 2 years: 1,00,000 × 10 × 2 = 20,00,000; ÷ 100 = ₹20,000 interest; total ₹1,20,000.',
    readResult: 'Simple interest is the interest for the whole period, not per year — divide it by the number of years for the yearly figure. Total amount is what the borrower repays or the lender receives at the end.',
    assumptions: [
      'Interest is not reinvested or compounded.',
      'Assumes a constant annual interest rate for the whole period.',
      'Tax, TDS and fees are not deducted.'
    ],
    mistakes: [
      'Entering a monthly rate as an annual rate. A 2% per month rate is 24% p.a.',
      'Using simple interest for a loan repaid through EMIs — those charge interest on the reducing balance.',
      'Assuming a fixed deposit pays simple interest — most bank FDs compound quarterly.',
      'Typing months into the years box. 18 months is 1.5 years.'
    ],
    faqs: [
      ['What is simple interest with an example?', 'Simple interest is charged only on the original principal. On ₹50,000 at 8% a year for 5 years the interest is ₹50,000 × 8 × 5 ÷ 100 = ₹20,000, so the total is ₹70,000.'],
      ['How is simple interest different from compound interest?', 'Simple interest is calculated on the principal alone. Compound interest is calculated on the principal plus interest already earned, so it grows faster each year.'],
      ['How do I enter a period in months?', 'Convert months to years by dividing by 12. Six months is 0.5 years, eight months is about 0.67 years, and 18 months is 1.5 years.'],
      ['Do bank fixed deposits use simple interest?', 'No. Most bank fixed deposits compound interest quarterly, so a simple interest calculation understates the maturity amount. Use the FD calculator for deposits.'],
      ['Is simple interest taxable?', 'Yes. Interest is added to your income and taxed at your slab rate. Interest on bank deposits above ₹40,000 in a year (₹50,000 for senior citizens) also attracts 10% TDS under Section 194A.']
    ],
    inputs: [
      { id: 'principal', label: 'Principal amount (₹)', type: 'number', value: 100000, min: 100, step: 1000 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 10, min: 0.5, max: 30, step: 0.5 },
      { id: 'years', label: 'Time period (years)', type: 'number', value: 2, min: 1, max: 50, step: 1 }
    ],
    compute: function (v) { return core.simpleInterest(v.principal, v.rate, v.years); },
    rows: [['Simple interest', 'interest', 'money'], ['Principal', 'principal', 'money'], ['Total amount', 'totalAmount', 'money']],
    working: function (v, o) {
      return [
        'Principal ' + inr(v.principal) + ', rate ' + v.rate + '% a year, time ' + v.years + ' years',
        'SI = (P × R × T) ÷ 100 = (' + inr(v.principal) + ' × ' + v.rate + ' × ' + v.years + ') ÷ 100',
        'SI = ' + inr(o.interest),
        'Total = ' + inr(v.principal) + ' + ' + inr(o.interest) + ' = ' + inr(o.totalAmount),
        'Simple interest = ' + inr(o.interest)
      ];
    },
    related: ['compound-interest-calculator', 'emi-calculator', 'fd-calculator']
  }
];
