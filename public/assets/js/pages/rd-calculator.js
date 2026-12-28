/* pages/rd-calculator.js — wires the recurring-deposit form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var fmt = window.CalculatorshipUI.formatINR;
  window.CalculatorshipUI.init({
    id: 'rd-calculator',
    readInputs: function (form) {
      return {
        monthly: parseFloat(form.elements['monthly'].value),
        rate: parseFloat(form.elements['rate'].value),
        years: parseFloat(form.elements['years'].value)
      };
    },
    compute: function (v) { return core.rd(v.monthly, v.rate, Math.round(v.years * 12)); },
    renderResults: function (out, fmt) {
      return '<div class="stat-row"><span>Maturity value</span><strong>' + fmt(out.maturity) + '</strong></div>' +
             '<div class="stat-row"><span>Total deposited</span><strong>' + fmt(out.invested) + '</strong></div>' +
             '<div class="stat-row"><span>Interest earned</span><strong>' + fmt(out.interest) + '</strong></div>';
    },
    working: function (v, out) {
      var months = Math.round(v.years * 12);
      var i = v.rate / 400;
      var n = months / 3;
      return [
        'Monthly deposit ' + fmt(v.monthly) + ' for ' + months + ' months at ' + v.rate + '% — interest compounds quarterly',
        'Quarterly rate i = ' + v.rate + ' ÷ 400 = ' + i.toFixed(4),
        'Quarters n = ' + months + ' ÷ 3 = ' + n,
        'M = P × [(1 + i)^n − 1] ÷ [1 − (1 + i)^(−1/3)]',
        'M = ' + fmt(v.monthly) + ' × [(1 + ' + i.toFixed(4) + ')^' + n + ' − 1] ÷ [1 − (1 + ' + i.toFixed(4) + ')^(−1/3)] = ' + fmt(out.maturity),
        'Deposited = ' + fmt(v.monthly) + ' × ' + months + ' = ' + fmt(out.invested) + ' → interest = ' + fmt(out.interest)
      ];
    }
  });
});
