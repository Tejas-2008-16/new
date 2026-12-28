/* disclaimers.js — the one-line note shown under each calculator's result. */
(function (root) {
  var DISCLAIMERS = {
    'bmi-calculator': 'BMI is a screening number, not a diagnosis. It does not tell muscle from fat and is not valid for children, pregnant women or athletes.',
    'ppf-calculator': 'Assumes the rate you entered stays fixed for the whole tenure. The PPF rate is set by the Government of India every quarter and can change.',
    'rd-calculator': 'Assumes the rate stays fixed and interest compounds quarterly. Banks may round differently and TDS is not deducted here.',
    'home-loan-eligibility-calculator': 'An estimate based on the FOIR you entered. Lenders also weigh your credit score, employment type, age and the property value.',
    'pregnancy-due-date-calculator': 'An estimate from your last period date. Only about 1 in 20 babies arrives on the due date — your doctor\'s dating scan is the authority.',
    'cgpa-calculator': 'The 9.5 multiplier is the CBSE convention. Universities differ — check your own grade card rules.',
    'salary-hike-calculator': 'Works on CTC, not take-home pay. Tax, provident fund and the salary structure change what actually reaches your account.',
    'loan-prepayment-calculator': 'Assumes the extra is paid every month from the first and the rate stays fixed. Prepayment penalties are not modelled.'
  };
  root.CalculatorshipDisclaimers = DISCLAIMERS;
}(typeof self !== 'undefined' ? self : this));
