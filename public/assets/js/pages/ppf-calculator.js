/* pages/ppf-calculator.js — wires the PPF form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var fmt = window.CalculatorshipUI.formatINR;
  window.CalculatorshipUI.init({
    id: 'ppf-calculator',
    readInputs: function (form) {
      return {
        yearly: parseFloat(form.elements['yearly'].value),
        rate: parseFloat(form.elements['rate'].value),
        years: parseFloat(form.elements['years'].value)
      };
    },
    compute: function (v) { return core.ppf(v.yearly, v.rate, v.years); },
    renderResults: function (out, fmt) {
      return '<div class="stat-row"><span>Maturity value</span><strong>' + fmt(out.maturity) + '</strong></div>' +
             '<div class="stat-row"><span>Total invested</span><strong>' + fmt(out.invested) + '</strong></div>' +
             '<div class="stat-row"><span>Interest earned</span><strong>' + fmt(out.interest) + '</strong></div>';
    },
    working: function (v, out) {
      var f = 1 + v.rate / 100;
      var y1 = v.yearly * f;            // year 1: deposit, then interest
      var y2 = (y1 + v.yearly) * f;     // year 2: same step again
      return [
        'Yearly deposit ' + fmt(v.yearly) + ' at ' + v.rate + '% compounded once a year',
        'Year 1: (' + fmt(0) + ' + ' + fmt(v.yearly) + ') × ' + f.toFixed(4) + ' = ' + fmt(y1),
        'Year 2: (' + fmt(y1) + ' + ' + fmt(v.yearly) + ') × ' + f.toFixed(4) + ' = ' + fmt(y2),
        'The same step repeats for ' + v.years + ' years',
        'Maturity = ' + fmt(out.maturity),
        'Invested = ' + fmt(v.yearly) + ' × ' + v.years + ' = ' + fmt(out.invested) + ' → interest = ' + fmt(out.interest)
      ];
    }
  });
});
