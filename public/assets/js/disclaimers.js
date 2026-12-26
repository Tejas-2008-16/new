/* disclaimers.js — Calculator-specific short disclaimers derived from calculator-scope.md */
(function (root) {
  var DISCLAIMERS = {
    'sip': 'Estimate only, not a promise. Mutual fund returns are linked to market performance and can be lower than assumed, or negative. Excludes expense ratio, exit load, and tax.',
    'lumpsum': 'Estimate only, not a promise. Mutual fund returns are linked to market performance and assume one constant annual return. Excludes expense ratio, exit load, and tax.',
    'cagr-calculator': 'CAGR shows a smoothed annualised rate between two points and ignores interim volatility, cash flows, and taxes.',
    'compound-interest-calculator': 'Assumes a fixed interest rate and selected compounding frequency. Does not deduct TDS or income tax.',
    'simple-interest-calculator': 'Calculates linear interest on the original principal without compounding or tax deductions.',
    'inflation-calculator': 'Assumes one constant annual inflation rate. Actual inflation varies across spending categories.',
    'emi-calculator': 'Based on the entered fixed rate and tenure. Real loans differ by lender fees, floating-rate resets, and prepayment rules.',
    'fd-calculator': 'Assumes quarterly compounding at a fixed rate. Does not deduct TDS or income tax on interest.',
    'scss-calculator': 'Uses 8.2% p.a. quarterly payout over 5 years. Rates are notified by the Government of India and interest is taxable.',
    'ssy-calculator': 'Uses 8.2% p.a. with 15 years of deposits and 21-year maturity. Government-notified rates can change.',
    'epf-calculator': 'Uses 8.25% p.a. (notified FY 2025-26 EPFO rate; FY 2026-27 pending), Para 42(1)(a)(iii) next-month accrual (EPF Scheme, 2026, G.S.R. 525(E)), and excludes the employer 8.33% EPS pension share. Note: statutory wage ceiling rose to ₹25,000/month w.e.f. 17 Sep 2026 (S.O. 5109(E)).',
    'nps-calculator': 'NPS returns are market-linked and not guaranteed. Assumes 40% minimum annuity purchase at 6% p.a.',
    'income-tax-calculator': 'Based on FY 2026-27 Income-tax Act, 2025 (Section 202 slabs, Section 156 rebate & marginal relief, surcharge & 4% cess). Excludes special-rate income (e.g., equity STCG/LTCG).',
    'advance-tax-calculator': 'Estimates quarterly instalments if net tax after TDS is ₹10,000 or more. Presumptive tax and 234B/234C interest are excluded.',
    'hra-calculator': 'HRA exemption applies only under the Old Tax Regime (Tax Year 2026-27 onwards: Section 11, Schedule III Table Sl. No. 11 & Rule 279; FY 2025-26 and earlier: Section 10(13A) & Rule 2A).',
    'in-hand-salary-calculator': 'Simplified estimate based on entered values; CTC does not always equal gross taxable salary or take-home pay (depends on employer PF, gratuity, insurance, variable pay, and exemptions).',
    'gratuity-calculator': 'Uses the Payment of Gratuity Act (15/26) formula for covered employees with 5+ years of service.',
    'gst-calculator': 'Arithmetic on the entered GST rate. Verify the applicable HSN/SAC rate on the official GST portal.'
  };
  root.CalculatorshipDisclaimers = DISCLAIMERS;
}(typeof self !== 'undefined' ? self : this));
