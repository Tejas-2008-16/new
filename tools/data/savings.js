/* tools/data/savings.js — compound interest, SIP, step-up SIP, lumpsum, CAGR, FD, RD, PPF, SWP, goal. */

module.exports = [
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    group: 'Savings',
    question: 'What does compound interest add up to?',
    title: 'Compound Interest Calculator: Annual, Quarterly, Monthly',
    desc: 'Work out compound interest and the total amount for a principal at a chosen compounding frequency — yearly, half-yearly, quarterly or monthly.',
    answer: '₹1,00,000 at 10% for 2 years grows to ₹1,21,000 compounded yearly, ₹1,21,840 quarterly and ₹1,22,039 monthly.',
    intro: 'This compound interest calculator shows how a principal grows when interest is added back at a chosen frequency, and returns the interest earned and the total amount.',
    formula: 'A = P × (1 + r / n)^(n × t), where P is principal, r annual rate, n compounding frequency per year and t years.',
    formulaNote: 'More frequent compounding earns slightly more at the same quoted rate: at 10% nominal, quarterly compounding is an effective 10.38% a year.',
    howto: [
      'Principal amount (₹) — the amount invested or deposited.',
      'Interest rate (% p.a.) — the quoted annual rate.',
      'Time period (years) — how long the money stays invested.',
      'Compounding per year — 1 yearly, 2 half-yearly, 4 quarterly, 12 monthly. Most bank FDs compound quarterly.'
    ],
    example: '₹1,00,000 at 10% for 2 years: yearly ₹1,21,000; half-yearly ₹1,21,551; quarterly ₹1,21,840; monthly ₹1,22,039.',
    readResult: 'Total interest is for the whole period, not per year. Total amount is principal plus interest. The effective annual rate is what you really earn in a year once compounding is counted.',
    assumptions: [
      'Assumes one constant annual rate for the whole tenure.',
      'No deposits or withdrawals after the start.',
      'TDS and income tax on the interest are not deducted.'
    ],
    mistakes: [
      'Confusing the quoted rate with the effective annual rate when compounding is more frequent than yearly.',
      'Using annual compounding for a bank FD, which usually compounds quarterly.',
      'Reading total interest as yearly interest.',
      'Entering months in the years box — 18 months is 1.5 years.'
    ],
    faqs: [
      ['How does compounding frequency affect returns?', 'Quarterly or monthly compounding credits interest more often, so the maturity amount is slightly higher. At a 10% quoted rate, annual compounding gives 10% effective, quarterly 10.38% and monthly 10.47%.'],
      ['Is compound interest used in Indian FDs?', 'Yes, most Indian bank FDs compound interest quarterly. Select 4 in the compounding field, or use the FD calculator.'],
      ['What is the difference from simple interest?', 'Simple interest is calculated only on the original principal, while compound interest earns interest on prior interest.'],
      ['What is the effective annual rate?', 'It is the rate you actually earn in a year once compounding is counted: (1 + r/n)^n − 1. A 10% nominal rate compounded quarterly is an effective 10.38%.'],
      ['Does this include tax?', 'No. Interest is taxable at your slab rate, and TDS applies above the statutory threshold on bank deposits.'],
      ['How do I calculate compound interest on a monthly basis?', 'Set Compounding per year to 12. The yearly rate is divided by 12 and the money earns it 12 times a year.']
    ],
    inputs: [
      { id: 'principal', label: 'Principal amount (₹)', type: 'number', value: 100000, min: 100, step: 1000 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 10, min: 0.5, max: 30, step: 0.5 },
      { id: 'years', label: 'Time period (years)', type: 'number', value: 2, min: 1, max: 50, step: 1 },
      { id: 'freq', label: 'Compounding per year', type: 'select', value: '4', options: [['1', 'Yearly (1)'], ['2', 'Half-yearly (2)'], ['4', 'Quarterly (4)'], ['12', 'Monthly (12)']] }
    ],
    compute: function (v) { return core.compoundInterest(v.principal, v.rate, v.years, parseFloat(v.freq)); },
    rows: [['Total interest', 'interest', 'money'], ['Principal', 'principal', 'money'], ['Total amount', 'totalAmount', 'money']],
    working: function (v, o) {
      var n = parseFloat(v.freq);
      return [
        'Principal ' + inr(v.principal) + ' at ' + v.rate + '% for ' + v.years + ' years, compounded ' + n + '× a year',
        'Rate per period = ' + v.rate + ' ÷ ' + n + ' = ' + (v.rate / n).toFixed(4) + '%, periods = ' + n + ' × ' + v.years + ' = ' + (n * v.years),
        'A = ' + inr(v.principal) + ' × (1 + ' + (v.rate / n).toFixed(4) + '%)^' + (n * v.years),
        'A = ' + inr(o.totalAmount) + ', interest = ' + inr(o.interest),
        'Total amount = ' + inr(o.totalAmount)
      ];
    },
    related: ['simple-interest-calculator', 'fd-calculator', 'cagr-calculator']
  },

  {
    slug: 'sip-calculator',
    name: 'SIP Calculator',
    group: 'Savings',
    question: 'What will my monthly SIP grow to?',
    title: 'SIP Calculator: Mutual Fund SIP Returns',
    desc: 'Project the value of a monthly SIP from the instalment, expected return and years, and see how much of the total is your money and how much is gain.',
    answer: 'A ₹10,000 monthly SIP at 12% for 10 years invests ₹12,00,000 and grows to about ₹23,23,391 — ₹11,23,391 of estimated returns.',
    intro: 'This SIP calculator projects the value of a monthly systematic investment plan from the instalment, an assumed annual return and the number of years.',
    formula: 'FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r), where P is the monthly instalment, r the monthly rate (annual ÷ 12 ÷ 100) and n the number of months.',
    formulaNote: 'Each instalment is assumed to go in at the start of the month, so it earns the monthly rate for that month.',
    howto: [
      'Monthly investment (₹) — the SIP instalment.',
      'Expected return (% p.a.) — the assumed annual growth rate.',
      'Time period (years) — how long you keep investing.'
    ],
    example: '₹10,000 a month at 12% for 10 years: r = 0.01 a month, n = 120 months; invested ₹12,00,000; value ₹23,23,391; returns ₹11,23,391.',
    readResult: 'Invested amount is what you put in. Estimated returns is the growth on top. Total value is the two added. The ring shows the split — at the default settings about 52% of the final value is your own money.',
    assumptions: [
      'Assumes the monthly rate stays the same for the whole period.',
      'Instalments are invested at the start of each month.',
      'Expense ratio, exit load and capital gains tax are not deducted.'
    ],
    mistakes: [
      'Treating the assumed return as a promise — it is an assumption, not a forecast.',
      'Using a long-run equity return for a goal only two or three years away.',
      'Forgetting that a fund\'s returns are before expense ratio and exit load.',
      'Comparing a SIP total with a lumpsum total without noting the SIP invests less up front.'
    ],
    faqs: [
      ['How is SIP return calculated?', 'Each instalment is compounded at the monthly rate for the months it stays invested, using the annuity-due formula FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r).'],
      ['Is a SIP return assured?', 'No. Mutual fund returns depend on the market. The rate you enter is an assumption used for the estimate.'],
      ['What is a step-up SIP?', 'A step-up SIP raises the instalment by a fixed percentage every year. Use the step-up SIP calculator to see the difference.'],
      ['Should I invest at the start or the end of the month?', 'This calculator assumes the start of the month, the usual convention for a SIP. Investing at the end gives a slightly lower figure.'],
      ['Does this include tax and expenses?', 'No. Expense ratio and exit load reduce the fund\'s return, and capital gains tax applies at redemption.']
    ],
    inputs: [
      { id: 'monthly', label: 'Monthly investment (₹)', type: 'number', value: 10000, min: 500, step: 500 },
      { id: 'rate', label: 'Expected return (% p.a.)', type: 'number', value: 12, min: 1, max: 30, step: 0.5 },
      { id: 'years', label: 'Time period (years)', type: 'number', value: 10, min: 1, max: 40, step: 1 }
    ],
    compute: function (v) { return core.sip(v.monthly, v.rate, v.years, 0); },
    rows: [['Invested amount', 'invested', 'money'], ['Estimated returns', 'returns', 'money'], ['Total value', 'totalValue', 'money']],
    working: function (v, o) {
      var r = (v.rate / 12 / 100).toFixed(6);
      return [
        inr(v.monthly) + ' invested at the start of every month for ' + v.years + ' years at ' + v.rate + '% a year',
        'Monthly rate r = ' + v.rate + ' ÷ 12 ÷ 100 = ' + r + ', n = ' + (v.years * 12) + ' months',
        'FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r)',
        'Invested = ' + inr(v.monthly) + ' × ' + (v.years * 12) + ' = ' + inr(o.invested),
        'FV = ' + inr(o.totalValue) + ', returns = ' + inr(o.returns),
        'Total value = ' + inr(o.totalValue)
      ];
    },
    related: ['step-up-sip-calculator', 'lumpsum', 'goal-calculator']
  },

  {
    slug: 'step-up-sip-calculator',
    name: 'Step-Up SIP Calculator',
    group: 'Savings',
    question: 'What if I raise my SIP every year?',
    title: 'Step-Up SIP Calculator: SIP with an Annual Increase',
    desc: 'See what a SIP grows to when the instalment rises by a fixed percentage every year — the invested amount, the returns and the total.',
    answer: 'A ₹10,000 SIP at 12% with a 10% annual step-up invests ₹19,12,491 over 10 years and grows to about ₹33,74,326.',
    intro: 'A step-up SIP raises the monthly instalment by a fixed percentage every year, usually in line with your salary. This calculator shows what that does to the final value.',
    formula: 'The SIP formula runs month by month; after every 12 instalments the payment rises: next year\'s instalment = this year\'s × (1 + step-up ÷ 100).',
    formulaNote: 'With a step-up of 0 the result is an ordinary SIP. The step-up is applied at the start of each new year of the plan.',
    howto: [
      'Monthly investment (₹) — the first year\'s instalment.',
      'Expected return (% p.a.) — the assumed annual growth rate.',
      'Time period (years) — how long you keep investing.',
      'Annual step-up (%) — how much the instalment rises each year; 0 gives a plain SIP.'
    ],
    example: '₹10,000 a month at 12% with a 10% step-up for 10 years: the instalment ends at about ₹21,436 a month; total invested ₹19,12,491; value ₹33,74,326.',
    readResult: 'Compare the invested amount with a plain SIP of the same first instalment: a step-up puts in more money, so part of the higher total is simply more invested. The returns line shows the growth on top.',
    assumptions: [
      'The step-up is applied once a year, at the start of the year.',
      'The assumed return stays the same for the whole period.',
      'Tax, exit load and expense ratio are not deducted.'
    ],
    mistakes: [
      'Comparing a step-up SIP total with a flat SIP total as if the same money went in.',
      'Setting a step-up larger than the raise you actually expect each year.',
      'Forgetting that the later instalments have less time to compound.'
    ],
    faqs: [
      ['What is a step-up SIP?', 'A SIP where the monthly instalment rises by a fixed percentage every year. A 10% step-up on ₹10,000 takes the instalment to ₹11,000 in year two.'],
      ['How much should I step up each year?', 'Many people match it to their annual salary increase. The calculator accepts any rate — try a few to see the effect.'],
      ['Is step-up better than a plain SIP?', 'It invests more money over time, so the final value is higher. Whether that is right for you depends on whether the higher instalment fits your budget.'],
      ['Does the step-up apply every month?', 'No. The instalment stays fixed for a year and then rises once, at the start of the next year.'],
      ['Can I set the step-up to zero?', 'Yes. A 0% step-up gives the same result as an ordinary SIP calculator.']
    ],
    inputs: [
      { id: 'monthly', label: 'Monthly investment in year 1 (₹)', type: 'number', value: 10000, min: 500, step: 500 },
      { id: 'rate', label: 'Expected return (% p.a.)', type: 'number', value: 12, min: 1, max: 30, step: 0.5 },
      { id: 'years', label: 'Time period (years)', type: 'number', value: 10, min: 1, max: 40, step: 1 },
      { id: 'stepup', label: 'Annual step-up (%)', type: 'number', value: 10, min: 0, max: 50, step: 1 }
    ],
    compute: function (v) { return core.sip(v.monthly, v.rate, v.years, v.stepup); },
    rows: [['Invested amount', 'invested', 'money'], ['Estimated returns', 'returns', 'money'], ['Total value', 'totalValue', 'money']],
    working: function (v, o) {
      var last = v.monthly * Math.pow(1 + v.stepup / 100, Math.max(0, v.years - 1));
      return [
        'Start at ' + inr(v.monthly) + ' a month at ' + v.rate + '%, raising the instalment ' + v.stepup + '% every year',
        'Year 1: ' + inr(v.monthly) + ' a month; year ' + v.years + ': ' + inr(last) + ' a month',
        'Each month: FV = (FV + instalment) × (1 + r), r = ' + v.rate + ' ÷ 12 ÷ 100',
        'Invested over ' + v.years + ' years = ' + inr(o.invested),
        'Total value = ' + inr(o.totalValue) + ', returns = ' + inr(o.returns),
        'Total value = ' + inr(o.totalValue)
      ];
    },
    related: ['sip-calculator', 'goal-calculator', 'lumpsum']
  },

  {
    slug: 'lumpsum',
    name: 'Lumpsum Calculator',
    group: 'Savings',
    question: 'What will a one-time investment become?',
    title: 'Lumpsum Calculator: Future Value of a One-Time Investment',
    desc: 'Project the future value of a one-time investment from the amount, expected return and years — with the invested amount and the gain shown.',
    answer: '₹1,00,000 invested once at 12% for 10 years grows to about ₹3,10,585 — a gain of ₹2,10,585.',
    intro: 'This lumpsum calculator projects the future value of a single one-time investment that grows at a constant annual rate for a chosen number of years, and splits the result into the amount invested and the estimated gain.',
    formula: 'FV = P × (1 + r)^t, where P is the one-time investment, r the annual return and t the years.',
    formulaNote: 'The whole amount compounds from day one, which is why a lumpsum grows faster than the same money invested in monthly instalments.',
    howto: [
      'One-time investment (₹) — the amount you put in once.',
      'Expected return (% p.a.) — the average yearly growth you assume.',
      'Time period (years) — how long the money stays invested.'
    ],
    example: '₹1,00,000 at 12% for 10 years: 1.12^10 = 3.1058; 1,00,000 × 3.1058 = ₹3,10,585; gain ₹2,10,585.',
    readResult: 'Invested is your original principal. Estimated returns is the growth on top, and total value is the two added. Because the whole amount compounds from day one, the returns grow faster the longer you stay invested.',
    assumptions: [
      'Assumes annual compounding at one constant rate.',
      'No further deposits or withdrawals.',
      'Expense ratio, exit load and capital gains tax are not deducted.'
    ],
    mistakes: [
      'Treating the assumed return as a promise — it is a hypothetical rate, not a forecast.',
      'Using a long-run equity return for a goal that is only two or three years away.',
      'Comparing a lumpsum projection with a SIP total without noting the SIP invests more over the period.',
      'Entering a monthly return as an annual one.'
    ],
    faqs: [
      ['When is a lumpsum better than a SIP?', 'A lumpsum suits an investor who already has a large idle amount and a long horizon, because the full sum compounds from day one. A SIP suits regular income and averages the purchase price across market ups and downs.'],
      ['Does this include tax?', 'No. The projection is before tax. Capital gains tax applies when you redeem, and the rate depends on the asset and the holding period.'],
      ['What return should I assume?', 'That is your assumption, not a recommendation. It should match the investment you are modelling and the length of the period. Try two or three rates to see the range.'],
      ['Can I use this for a fixed deposit?', 'For an approximate comparison, yes, but bank FDs compound quarterly rather than annually. The FD calculator gives the closer figure.'],
      ['What if I add money later?', 'This calculator assumes a single deposit. For monthly additions use the SIP calculator.'],
      ['How much does ₹5,00,000 become in 15 years at 10%?', '₹5,00,000 × 1.10^15 = ₹20,88,624 — a gain of ₹15,88,624. Enter those numbers to see the working.']
    ],
    inputs: [
      { id: 'principal', label: 'One-time investment (₹)', type: 'number', value: 100000, min: 1000, step: 1000 },
      { id: 'rate', label: 'Expected return (% p.a.)', type: 'number', value: 12, min: 1, max: 30, step: 0.5 },
      { id: 'years', label: 'Time period (years)', type: 'number', value: 10, min: 1, max: 40, step: 1 }
    ],
    compute: function (v) { return core.lumpsum(v.principal, v.rate, v.years); },
    rows: [['Invested amount', 'invested', 'money'], ['Estimated returns', 'returns', 'money'], ['Total value', 'totalValue', 'money']],
    working: function (v, o) {
      return [
        'One-time investment ' + inr(v.principal) + ' at ' + v.rate + '% a year for ' + v.years + ' years',
        'FV = P × (1 + r)^t = ' + inr(v.principal) + ' × (1 + ' + (v.rate / 100) + ')^' + v.years,
        'Growth factor = ' + Math.pow(1 + v.rate / 100, v.years).toFixed(4),
        'FV = ' + inr(o.totalValue) + ', gain = ' + inr(o.returns),
        'Total value = ' + inr(o.totalValue)
      ];
    },
    related: ['sip-calculator', 'cagr-calculator', 'compound-interest-calculator']
  },

  {
    slug: 'cagr-calculator',
    name: 'CAGR Calculator',
    group: 'Savings',
    question: 'What yearly rate did my investment grow at?',
    title: 'CAGR Calculator: Compound Annual Growth Rate',
    desc: 'Work out the compound annual growth rate from an initial value, a final value and the number of years — with the absolute gain shown.',
    answer: '₹1,00,000 growing to ₹2,00,000 in 5 years is a CAGR of 14.87% a year, and an absolute gain of ₹1,00,000.',
    intro: 'CAGR (compound annual growth rate) is the steady yearly rate at which an investment would have to grow to go from its starting value to its ending value in the given number of years. It turns an uneven journey into one comparable yearly number.',
    formula: 'CAGR = ((Final value ÷ Initial value)^(1 ÷ Years) − 1) × 100',
    formulaNote: 'Divide the final value by the initial value, take the years-th root, subtract 1 and multiply by 100.',
    howto: [
      'Initial value (₹) — what the investment was worth at the start.',
      'Final value (₹) — what it is worth at the end.',
      'Duration (years) — the exact time between the two values. Three years and six months is 3.5.'
    ],
    example: '₹1,00,000 to ₹2,00,000 in 5 years: growth multiple 2; 2^(1/5) = 1.1487; CAGR 14.87%; absolute gain ₹1,00,000.',
    readResult: 'CAGR is a rate per year, not a total. A 14.87% CAGR over 5 years is a 100% total gain. A negative CAGR means the value fell — ₹1,00,000 to ₹80,000 in 3 years is −7.17% a year.',
    assumptions: [
      'Assumes one initial value and one final value with no cash flows in between.',
      'Shows no year-by-year volatility or drawdowns.',
      'Ignores tax, expense ratio and exit load.'
    ],
    mistakes: [
      'Using CAGR for a SIP or any series of deposits. Staggered cash flows need XIRR.',
      'Choosing the start and end dates to flatter the number — a market low to a market high gives a different CAGR.',
      'Comparing a 3-year CAGR with a 10-year CAGR as if they measure the same thing.',
      'Confusing CAGR with the simple average of yearly returns, which overstates multi-year growth.'
    ],
    faqs: [
      ['Why use CAGR instead of the average annual return?', 'The arithmetic average of yearly returns ignores compounding and overstates long-run growth. CAGR is the single constant rate that would produce the same ending value.'],
      ['Can CAGR be used for SIPs?', 'No. A SIP puts money in at different times, and CAGR assumes one starting value and one ending value with nothing in between. Use XIRR for staggered investments.'],
      ['What if the final value is less than the initial value?', 'The calculator returns a negative CAGR, which is the annualised rate of decline. ₹1,00,000 falling to ₹80,000 over 3 years gives −7.17% a year.'],
      ['How do I calculate CAGR for a period in months?', 'Convert the period to years first. For 18 months use 1.5 years; for 8 months use about 0.67 years.'],
      ['Does CAGR include dividends or taxes?', 'Only what you enter. If the final value is a fund\'s NAV without dividends reinvested, the CAGR misses them. Tax and exit loads are also excluded.']
    ],
    inputs: [
      { id: 'initial', label: 'Initial value (₹)', type: 'number', value: 100000, min: 1, step: 1000 },
      { id: 'final', label: 'Final value (₹)', type: 'number', value: 200000, min: 1, step: 1000 },
      { id: 'years', label: 'Duration (years)', type: 'number', value: 5, min: 0.5, max: 50, step: 0.5 }
    ],
    compute: function (v) { return core.cagr(v.initial, v.final, v.years); },
    rows: [['CAGR', 'cagrPercent', 'pct'], ['Absolute gain', 'absoluteReturn', 'money']],
    working: function (v, o) {
      return [
        'Start ' + inr(v.initial) + ' → end ' + inr(v.final) + ' over ' + v.years + ' years',
        'Growth multiple = ' + inr(v.final) + ' ÷ ' + inr(v.initial) + ' = ' + (v.final / v.initial).toFixed(4),
        'Yearly multiple = ' + (v.final / v.initial).toFixed(4) + '^(1 ÷ ' + v.years + ') = ' + Math.pow(v.final / v.initial, 1 / v.years).toFixed(4),
        'CAGR = (' + Math.pow(v.final / v.initial, 1 / v.years).toFixed(4) + ' − 1) × 100 = ' + o.cagrPercent + '%',
        'CAGR = ' + o.cagrPercent + '% a year'
      ];
    },
    related: ['lumpsum', 'compound-interest-calculator', 'sip-calculator']
  },

  {
    slug: 'fd-calculator',
    name: 'FD Calculator',
    group: 'Savings',
    question: 'What will my fixed deposit mature at?',
    title: 'FD Calculator: Fixed Deposit Maturity & Interest',
    desc: 'Work out the maturity value and interest on a fixed deposit from the amount, interest rate and tenure, compounded quarterly.',
    answer: '₹1,00,000 in an FD at 7% for 5 years, compounded quarterly, matures at ₹1,41,478 — ₹41,478 of interest.',
    intro: 'This FD calculator works out the maturity value of a fixed deposit from the amount, the interest rate and the tenure, using quarterly compounding — the way most Indian banks do it.',
    formula: 'A = P × (1 + r ÷ 400)^(4 × t), where P is the deposit, r the annual rate in percent and t the years.',
    formulaNote: 'Quarterly compounding means the yearly rate is divided by 4 and the money earns it 4 times a year.',
    howto: [
      'Deposit amount (₹) — the sum you place in the FD.',
      'Interest rate (% p.a.) — the rate the bank quotes.',
      'Tenure (years) — the fixed period of the deposit.'
    ],
    example: '₹1,00,000 at 7% for 5 years: 1.0175^20 = 1.4148; maturity ₹1,41,478; interest ₹41,478.',
    readResult: 'Maturity value is what the bank pays you at the end of the tenure. Interest is the growth on top of the deposit. A longer tenure or a higher rate both raise the maturity value.',
    assumptions: [
      'Assumes quarterly compounding, the usual Indian bank convention.',
      'Assumes the rate stays fixed for the whole tenure.',
      'TDS and income tax on the interest are not deducted.'
    ],
    mistakes: [
      'Using annual compounding — most Indian bank FDs compound quarterly.',
      'Forgetting TDS: interest above ₹40,000 a year (₹50,000 for senior citizens) attracts 10% TDS.',
      'Comparing the quoted rate with the post-tax return. At the 30% slab a 7% FD is about 4.9% after tax.',
      'Withdrawing early: most banks charge a penalty of 0.5–1% on the rate.'
    ],
    faqs: [
      ['How is FD maturity calculated?', 'With quarterly compounding: A = P × (1 + r ÷ 400)^(4t). ₹1,00,000 at 7% for 5 years gives ₹1,41,478.'],
      ['Do banks compound FD interest quarterly?', 'Most Indian banks do, for cumulative deposits. Some offer monthly or half-yearly compounding; check your bank\'s terms.'],
      ['Is FD interest taxable?', 'Yes. Interest is added to your income and taxed at your slab rate. TDS applies above the threshold — ₹40,000 a year, or ₹50,000 for senior citizens.'],
      ['What happens if I break the FD early?', 'Most banks charge a penalty of 0.5% to 1% on the applicable rate. The calculator assumes the deposit runs the full tenure.'],
      ['What is a tax-saving FD?', 'A 5-year tax-saving FD qualifies for deduction under Section 80C in the old tax regime, up to the overall limit. The interest is taxable.'],
      ['What is the minimum FD amount?', 'It varies by bank — many start at ₹1,000 for a regular FD and ₹10,000 for a tax-saving FD. The calculator accepts any amount.'],
      ['What is a cumulative FD?', 'A cumulative FD pays the interest at maturity, which is what this calculator models. A non-cumulative FD pays interest monthly or quarterly, so it does not compound.']
    ],
    inputs: [
      { id: 'principal', label: 'Deposit amount (₹)', type: 'number', value: 100000, min: 1000, step: 1000 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 7, min: 1, max: 15, step: 0.05 },
      { id: 'years', label: 'Tenure (years)', type: 'number', value: 5, min: 0.5, max: 20, step: 0.5 }
    ],
    compute: function (v) { return core.fd(v.principal, v.rate, v.years); },
    rows: [['Maturity value', 'totalAmount', 'money'], ['Interest earned', 'interest', 'money'], ['Deposit', 'principal', 'money']],
    working: function (v, o) {
      return [
        'Deposit ' + inr(v.principal) + ' at ' + v.rate + '% for ' + v.years + ' years, compounded quarterly',
        'Rate per quarter = ' + v.rate + ' ÷ 4 = ' + (v.rate / 4).toFixed(4) + '%, quarters = ' + (4 * v.years),
        'A = ' + inr(v.principal) + ' × (1 + ' + (v.rate / 400).toFixed(5) + ')^' + (4 * v.years),
        'Interest = ' + inr(o.interest),
        'Maturity value = ' + inr(o.totalAmount)
      ];
    },
    related: ['rd-calculator', 'ppf-calculator', 'compound-interest-calculator']
  },

  {
    slug: 'rd-calculator',
    name: 'RD Calculator',
    group: 'Savings',
    question: 'What will my recurring deposit mature at?',
    title: 'RD Calculator: Recurring Deposit Maturity',
    desc: 'Work out what a monthly recurring deposit matures at, with quarterly compounding, from the instalment, rate and tenure.',
    answer: '₹5,000 a month for 24 months at 7% matures at about ₹1,29,099 — ₹1,20,000 deposited and ₹9,099 of interest.',
    intro: 'This RD calculator works out the maturity value of a monthly recurring deposit — a fixed amount deposited every month for a chosen tenure, with interest compounded quarterly the way Indian banks do it.',
    formula: 'M = P × [(1 + i)^n − 1] ÷ [1 − (1 + i)^(−1/3)], where i is the annual rate ÷ 400 and n is the number of quarters.',
    formulaNote: 'Each monthly instalment is compounded for the number of quarters it stays in the deposit, which is what the closed form above adds up.',
    howto: [
      'Monthly deposit (₹) — the instalment you pay every month.',
      'Interest rate (% p.a.) — the rate your bank offers on the RD.',
      'Tenure (months) — the length of the deposit in months.'
    ],
    example: '₹5,000 a month for 24 months at 7%: total deposited ₹1,20,000; maturity ₹1,29,099; interest ₹9,099.',
    readResult: 'Total deposited is what you paid in. Interest is the growth on top. Maturity is the sum. A longer tenure puts more instalments in, and each one gets less time to compound.',
    assumptions: [
      'Interest is compounded every quarter, the way Indian banks do for an RD.',
      'Assumes every instalment is paid on time.',
      'Tax and TDS on the interest are left out.'
    ],
    mistakes: [
      'Treating the RD like a lump sum — the first instalment earns the most interest, the last one the least.',
      'Forgetting TDS on interest above ₹40,000 a year (₹50,000 for senior citizens).',
      'Missing an instalment: banks charge a small penalty.',
      'Comparing the RD rate with an FD rate without noting both are taxed the same way.'
    ],
    faqs: [
      ['How is RD maturity calculated?', 'Each monthly instalment is compounded quarterly for the time it stays invested, using the standard closed form M = P × [(1 + i)^n − 1] ÷ [1 − (1 + i)^(−1/3)], where i = rate ÷ 400 and n = quarters.'],
      ['Is RD interest compounded quarterly?', 'Yes, most Indian banks compound RD interest quarterly, the same as an FD.'],
      ['What happens if I miss an RD instalment?', 'Most banks allow a grace period and then charge a small penalty. Repeated misses can lead to the account being closed.'],
      ['Is RD interest taxable?', 'Yes — the interest joins your income and is taxed at your slab rate. TDS applies above the threshold.'],
      ['Can I withdraw an RD early?', 'Yes, usually with a penalty on the interest rate. This calculator assumes the RD is held for the whole tenure.'],
      ['What is the minimum RD deposit?', 'Most banks accept an RD from ₹100 to ₹500 a month, in multiples of ₹10 or ₹100. The calculator accepts any monthly amount.']
    ],
    inputs: [
      { id: 'monthly', label: 'Monthly deposit (₹)', type: 'number', value: 5000, min: 100, step: 500 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 7, min: 1, max: 15, step: 0.05 },
      { id: 'months', label: 'Tenure (months)', type: 'number', value: 24, min: 6, max: 120, step: 1 }
    ],
    compute: function (v) { return core.rd(v.monthly, v.rate, v.months); },
    rows: [['Maturity value', 'maturity', 'money'], ['Total deposited', 'invested', 'money'], ['Interest earned', 'interest', 'money']],
    working: function (v, o) {
      return [
        inr(v.monthly) + ' deposited every month for ' + v.months + ' months at ' + v.rate + '%',
        'Total deposited = ' + inr(v.monthly) + ' × ' + v.months + ' = ' + inr(o.invested),
        'Quarterly rate i = ' + v.rate + ' ÷ 400 = ' + (v.rate / 400).toFixed(5) + ', quarters n = ' + (v.months / 3),
        'M = P × [(1 + i)^n − 1] ÷ [1 − (1 + i)^(−1/3)]',
        'Interest = ' + inr(o.interest),
        'Maturity value = ' + inr(o.maturity)
      ];
    },
    related: ['fd-calculator', 'ppf-calculator', 'sip-calculator']
  },

  {
    slug: 'ppf-calculator',
    name: 'PPF Calculator',
    group: 'Savings',
    question: 'What will my PPF be worth after 15 years?',
    title: 'PPF Calculator: Public Provident Fund Maturity',
    desc: 'Calculate PPF maturity from your yearly deposit, interest rate and tenure. Shows the amount invested, the interest earned and the working.',
    answer: '₹1,50,000 a year in a PPF at 7.1% for 15 years matures at about ₹40,68,209 — ₹22,50,000 invested and ₹18,18,209 of interest.',
    intro: 'The Public Provident Fund is a 15-year small savings scheme with a rate set by the Government of India every quarter. This calculator projects the maturity value from your yearly deposit, the rate and the tenure.',
    formula: 'Balance after a year = (opening balance + yearly deposit) × (1 + rate ÷ 100)',
    formulaNote: 'The deposit goes in at the start of the year, so it earns interest for that whole year. Repeat the step once for each year of the tenure and the last balance is the maturity value.',
    howto: [
      'Yearly deposit (₹) — what you plan to deposit each financial year, up to ₹1,50,000.',
      'Interest rate (% p.a.) — 7.1% is the current notified rate; change it if the rate has been revised.',
      'Tenure (years) — 15 years is the standard; the account can be extended in blocks of 5.'
    ],
    example: '₹1,50,000 a year at 7.1%: year 1 = (0 + 1,50,000) × 1.071 = ₹1,60,650; year 2 = (1,60,650 + 1,50,000) × 1.071 = ₹3,32,706 … after 15 years the balance is ₹40,68,209. Invested ₹22,50,000; interest ₹18,18,209.',
    readResult: 'Total invested is the sum of your deposits. Interest is everything the account earned. Maturity is the two added. The ring shows the split — at the default settings about 55% of the maturity value is interest.',
    assumptions: [
      'The rate you enter stays the same for the whole tenure. The PPF rate is set by the Government of India every quarter.',
      'The deposit is made at the start of each year and interest compounds once a year.',
      'A maximum of ₹1,50,000 a year can be deposited in a PPF account.'
    ],
    mistakes: [
      'Depositing after the 5th of April — PPF interest is calculated on the lowest balance between the 5th and the end of the month.',
      'Depositing more than ₹1,50,000 in a year; the excess earns no interest.',
      'Closing the account early — it can be closed only after 15 years, with a few exceptions.',
      'Forgetting that the account has to be extended in 5-year blocks after year 15.'
    ],
    faqs: [
      ['How long does a PPF account run?', '15 years. It can be extended in blocks of 5 years after that, which is why the tenure goes up to 50.'],
      ['What is the PPF interest rate now?', 'The rate is notified every quarter by the Government of India. It has been 7.1% since April 2020 — check indiapost.gov.in for the current quarter.'],
      ['Is PPF interest taxable?', 'No. The deposit, the interest and the maturity amount are all exempt.'],
      ['Can I deposit more than ₹1,50,000 a year?', 'No. Deposits above ₹1.5 lakh in a financial year earn no interest and are not eligible for deduction.'],
      ['When is the interest credited?', 'At the end of each financial year, on the lowest balance between the 5th and the end of the month.']
    ],
    inputs: [
      { id: 'yearly', label: 'Yearly deposit (₹)', type: 'number', value: 150000, min: 500, max: 150000, step: 500 },
      { id: 'rate', label: 'Interest rate (% p.a.)', type: 'number', value: 7.1, min: 1, max: 15, step: 0.05 },
      { id: 'years', label: 'Tenure (years)', type: 'number', value: 15, min: 15, max: 50, step: 1 }
    ],
    compute: function (v) { return core.ppf(v.yearly, v.rate, v.years); },
    rows: [['Maturity value', 'maturity', 'money'], ['Total invested', 'invested', 'money'], ['Interest earned', 'interest', 'money']],
    working: function (v, o) {
      return [
        inr(v.yearly) + ' a year at ' + v.rate + '%, deposit at the start of each year',
        'Year 1: (' + inr(0) + ' + ' + inr(v.yearly) + ') × ' + (1 + v.rate / 100).toFixed(4) + ' = ' + inr(v.yearly * (1 + v.rate / 100)),
        'Year 2: (' + inr(v.yearly * (1 + v.rate / 100)) + ' + ' + inr(v.yearly) + ') × ' + (1 + v.rate / 100).toFixed(4) + ' = ' + inr((v.yearly * (1 + v.rate / 100) + v.yearly) * (1 + v.rate / 100)),
        'The same step repeats for ' + v.years + ' years',
        'Invested ' + inr(o.invested) + ', interest ' + inr(o.interest),
        'Maturity value = ' + inr(o.maturity)
      ];
    },
    related: ['fd-calculator', 'rd-calculator', 'epf-calculator']
  },

  {
    slug: 'swp-calculator',
    name: 'SWP Calculator',
    group: 'Savings',
    question: 'How long will my corpus last if I withdraw monthly?',
    title: 'SWP Calculator: Systematic Withdrawal Plan',
    desc: 'See how long a corpus lasts when you withdraw a fixed amount every month, at an assumed return — with the final balance shown.',
    answer: '₹10,00,000 at 8% with ₹10,000 withdrawn every month lasts 10 years and leaves about ₹3,90,180 — ₹12,00,000 withdrawn in all.',
    intro: 'A systematic withdrawal plan takes a fixed amount out of an investment every month. This calculator shows what is left at the end of the period, how much was withdrawn, and whether the corpus ran out first.',
    formula: 'Each month: balance = balance × (1 + r) − withdrawal, where r is the monthly rate (annual ÷ 12 ÷ 100).',
    formulaNote: 'The return is credited before the withdrawal is taken. If the balance falls below the withdrawal, the plan ends that month.',
    howto: [
      'Starting corpus (₹) — the amount invested at the start.',
      'Monthly withdrawal (₹) — what you take out every month.',
      'Expected return (% p.a.) — the assumed annual growth rate.',
      'Time period (years) — how long you want the withdrawals to last.'
    ],
    example: '₹10,00,000 at 8% with ₹10,000 a month for 10 years: ₹12,00,000 withdrawn; balance left ₹3,90,180.',
    readResult: 'Total withdrawn is the sum of the monthly payments. Final balance is what is left at the end. If the corpus ran out before the period ended, the result says so and shows the month it stopped.',
    assumptions: [
      'Assumes the return is the same every month for the whole period.',
      'Withdrawals are taken at the end of each month.',
      'Tax and exit loads are not deducted.'
    ],
    mistakes: [
      'Assuming the withdrawal can stay the same for ever — a withdrawal rate above the return runs the corpus down.',
      'Ignoring inflation: a fixed ₹10,000 a month buys less each year.',
      'Forgetting that a market fall early in the plan hurts more than one later.',
      'Treating the assumed return as if it were fixed.'
    ],
    faqs: [
      ['What is a systematic withdrawal plan?', 'A plan that takes a fixed amount out of an investment every month — usually a mutual fund — instead of leaving the money to grow. It is the reverse of a SIP.'],
      ['How long will my corpus last?', 'It depends on the withdrawal, the return and the starting amount. The calculator shows the final balance for the period you enter, and says if the corpus runs out earlier.'],
      ['What withdrawal rate is safe?', 'There is no single answer — it depends on the return, inflation and how long the money must last. Test a few withdrawal amounts in the calculator to see where the balance reaches zero.'],
      ['Is SWP better than a fixed deposit?', 'An SWP from an equity fund can grow faster but is not assured; an FD pays a fixed rate. SWP withdrawals from equity are also taxed as capital gains.'],
      ['Does the calculator account for tax?', 'No. Withdrawals from a mutual fund may attract capital gains tax, and the return you enter is before tax and exit load.']
    ],
    inputs: [
      { id: 'corpus', label: 'Starting corpus (₹)', type: 'number', value: 1000000, min: 10000, step: 10000 },
      { id: 'withdrawal', label: 'Monthly withdrawal (₹)', type: 'number', value: 10000, min: 100, step: 500 },
      { id: 'rate', label: 'Expected return (% p.a.)', type: 'number', value: 8, min: 0, max: 30, step: 0.5 },
      { id: 'years', label: 'Time period (years)', type: 'number', value: 10, min: 1, max: 40, step: 1 }
    ],
    compute: function (v) { return core.swp(v.corpus, v.withdrawal, v.rate, v.years); },
    render: function (out) {
      return '<div class="stat-row"><span>Total withdrawn</span><strong>' + inr(out.totalWithdrawn) + '</strong></div>' +
        '<div class="stat-row"><span>Balance at the end</span><strong>' + inr(out.finalValue) + '</strong></div>' +
        '<div class="stat-row"><span>Months the corpus lasted</span><strong>' + out.monthsLasted + '</strong></div>' +
        (out.ended ? '<p class="calc-short-note">The corpus ran out after ' + out.monthsLasted + ' months — before the period ended.</p>' : '');
    },
    working: function (v, o) {
      return [
        'Corpus ' + inr(v.corpus) + ', withdraw ' + inr(v.withdrawal) + ' a month at ' + v.rate + '% a year',
        'Monthly rate r = ' + v.rate + ' ÷ 12 ÷ 100 = ' + (v.rate / 1200).toFixed(6),
        'Each month: balance = balance × (1 + r) − ' + inr(v.withdrawal),
        'Months covered: ' + o.monthsLasted + (o.ended ? ' (corpus ended)' : ''),
        'Withdrawn ' + inr(o.totalWithdrawn) + ', balance left ' + inr(o.finalValue),
        'Balance at the end = ' + inr(o.finalValue)
      ];
    },
    related: ['sip-calculator', 'goal-calculator', 'lumpsum']
  },

  {
    slug: 'goal-calculator',
    name: 'Goal Calculator',
    group: 'Savings',
    question: 'How much SIP do I need for a target amount?',
    title: 'Goal Calculator: SIP Needed for a Target Corpus',
    desc: 'Work out the monthly SIP needed to reach a target amount by a given year, at an assumed return — with the amount invested and the gain.',
    answer: 'To build ₹1,00,00,000 in 15 years at 12% you need a monthly SIP of about ₹19,819 — ₹35,67,352 invested and ₹64,32,648 of growth.',
    intro: 'This goal calculator works backwards: enter the amount you want and the years you have, and it works out the monthly SIP that reaches it at an assumed return.',
    formula: 'Monthly SIP = Target ÷ [((1 + r)^n − 1) ÷ r × (1 + r)], where r is the monthly rate and n the number of months.',
    formulaNote: 'This is the SIP formula solved for the payment. The same rate and period, read backwards.',
    howto: [
      'Target amount (₹) — the corpus you want at the end.',
      'Expected return (% p.a.) — the assumed annual growth rate.',
      'Time period (years) — how long you have to build it.'
    ],
    example: '₹1,00,00,000 in 15 years at 12%: r = 0.01 a month, n = 180; monthly SIP ₹19,819; invested ₹35,67,352; growth ₹64,32,648.',
    readResult: 'Monthly SIP is what you need to invest each month. Invested is the total you pay in over the period. Estimated returns is the growth that makes up the rest of the target.',
    assumptions: [
      'Assumes the return is the same every month for the whole period.',
      'Instalments are invested at the start of each month.',
      'The target is in nominal rupees — inflation is not added.',
      'Expense ratio, exit load and tax are not deducted.'
    ],
    mistakes: [
      'Setting a target in today\'s prices — a ₹1 crore goal in 15 years buys much less than ₹1 crore today.',
      'Using a high assumed return to keep the SIP small.',
      'Forgetting to step the SIP up as income grows.',
      'Assuming the target is reached exactly; markets rarely deliver the average every year.'
    ],
    faqs: [
      ['How do I calculate the SIP for a goal?', 'Use the SIP formula solved for the payment: SIP = Target ÷ [((1 + r)^n − 1) ÷ r × (1 + r)], where r is the monthly rate and n the number of months.'],
      ['Should I add inflation to my goal?', 'Yes, in practice. A goal in 15 years will cost more than the same amount today. Raise the target by the inflation you expect, or use a lower real return.'],
      ['What return should I assume?', 'That is your assumption, not a recommendation. Match it to the investment you plan to use and the length of the period.'],
      ['Can I step up the SIP later?', 'Yes. The step-up SIP calculator shows what happens when the instalment rises each year.'],
      ['Will this monthly SIP certainly reach the goal?', 'No. It is an estimate at the return you entered. Actual market returns vary, which is why revisiting the goal each year helps.']
    ],
    inputs: [
      { id: 'target', label: 'Target amount (₹)', type: 'number', value: 10000000, min: 10000, step: 50000 },
      { id: 'rate', label: 'Expected return (% p.a.)', type: 'number', value: 12, min: 1, max: 30, step: 0.5 },
      { id: 'years', label: 'Time period (years)', type: 'number', value: 15, min: 1, max: 40, step: 1 }
    ],
    compute: function (v) { return core.goal(v.target, v.rate, v.years); },
    rows: [['Monthly SIP needed', 'monthlySip', 'money'], ['Total invested', 'invested', 'money'], ['Estimated returns', 'returns', 'money']],
    working: function (v, o) {
      return [
        'Target ' + inr(v.target) + ' in ' + v.years + ' years at ' + v.rate + '% a year',
        'Monthly rate r = ' + v.rate + ' ÷ 12 ÷ 100 = ' + (v.rate / 1200).toFixed(6) + ', n = ' + (v.years * 12) + ' months',
        'SIP = Target ÷ [((1 + r)^n − 1) ÷ r × (1 + r)]',
        'SIP = ' + inr(v.target) + ' ÷ ' + (((Math.pow(1 + v.rate / 1200, v.years * 12) - 1) / (v.rate / 1200)) * (1 + v.rate / 1200)).toFixed(2),
        'Invested ' + inr(o.invested) + ', growth ' + inr(o.returns),
        'Monthly SIP = ' + inr(o.monthlySip)
      ];
    },
    related: ['sip-calculator', 'step-up-sip-calculator', 'lumpsum']
  }
];
