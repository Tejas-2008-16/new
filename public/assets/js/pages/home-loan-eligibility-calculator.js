/* pages/home-loan-eligibility-calculator.js — wires the form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var fmt = window.CalculatorshipUI.formatINR;
  window.CalculatorshipUI.init({
    id: 'home-loan-eligibility-calculator',
    readInputs: function (form) {
      return {
        income: parseFloat(form.elements['income'].value),
        existing: parseFloat(form.elements['existing'].value) || 0,
        rate: parseFloat(form.elements['rate'].value),
        years: parseFloat(form.elements['years'].value),
        foir: parseFloat(form.elements['foir'].value)
      };
    },
    compute: function (v) { return core.homeLoanEligibility(v.income, v.existing, v.rate, v.years, v.foir); },
    renderResults: function (out, fmt) {
      return '<div class="stat-row"><span>Loan you may be eligible for</span><strong>' + fmt(out.loan) + '</strong></div>' +
             '<div class="stat-row"><span>Maximum EMI</span><strong>' + fmt(out.maxEmi) + '</strong></div>' +
             '<div class="stat-row"><span>Total interest</span><strong>' + fmt(out.totalInterest) + '</strong></div>';
    },
    working: function (v, out) {
      var r = v.rate / 12 / 100;
      var n = Math.round(v.years * 12);
      var f = Math.pow(1 + r, n);
      return [
        'Income ' + fmt(v.income) + ' × ' + v.foir + '% FOIR = ' + fmt(v.income * v.foir / 100) + ' available for EMIs',
        'Minus existing EMIs ' + fmt(v.existing) + ' → maximum EMI = ' + fmt(out.maxEmi),
        'r = ' + v.rate + ' ÷ 12 ÷ 100 = ' + r.toFixed(6) + '   ·   n = ' + v.years + ' × 12 = ' + n,
        'Loan = EMI × [(1 + r)^n − 1] ÷ [r × (1 + r)^n]',
        'Loan = ' + fmt(out.maxEmi) + ' × ' + (f - 1).toFixed(4) + ' ÷ ' + (r * f).toFixed(6) + ' = ' + fmt(out.loan),
        'Total interest over ' + v.years + ' years = ' + fmt(out.totalInterest)
      ];
    }
  });
});
