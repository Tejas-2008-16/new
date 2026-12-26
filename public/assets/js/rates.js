/* rates.js — Statutory rates and constants with verified official sources */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CalculatorshipRates = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  return {
    ssyInterestRate: { value: 8.2, unit: '% p.a.', source: 'India Post / Ministry of Finance (OM F.No. 1/4/2019-NS, Q3 FY 2026-27)', verifiedOn: '2026-12-21' },
    scssInterestRate: { value: 8.2, unit: '% p.a.', source: 'India Post / Ministry of Finance (OM F.No. 1/4/2019-NS, Q3 FY 2026-27)', verifiedOn: '2026-12-21' },
    epfInterestRate: { value: 8.25, unit: '% p.a.', source: 'EPFO Circular No. INV-11/2/2021-INV/E-41960/2519 dated 2026-07-01 (notified FY 2025-26 rate; FY 2026-27 not yet notified)', verifiedOn: '2026-12-21' },
    newRegimeStdDeduction: { value: 75000, unit: 'INR', source: 'Income Tax Department (FY 2026-27)', verifiedOn: '2026-12-21' },
    newRegimeRebateLimit: { value: 1200000, unit: 'INR', source: 'Income Tax Department — Section 156, Income-tax Act, 2025 (erstwhile Sec 87A, 1961 Act)', verifiedOn: '2026-12-21' },
    newRegimeSlabs: {
      value: [
        [400000, 0],
        [800000, 0.05],
        [1200000, 0.10],
        [1600000, 0.15],
        [2000000, 0.20],
        [2400000, 0.25],
        [Infinity, 0.30]
      ],
      unit: 'INR / rate',
      source: 'Income Tax Department (FY 2026-27)',
      verifiedOn: '2026-12-21'
    },
    healthEducationCess: { value: 0.04, unit: 'rate', source: 'Income Tax Department', verifiedOn: '2026-12-21' }
  };
}));
