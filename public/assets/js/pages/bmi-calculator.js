/* pages/bmi-calculator.js — wires the BMI form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  window.CalculatorshipUI.init({
    id: 'bmi-calculator',
    readInputs: function (form) {
      return {
        height: parseFloat(form.elements['height'].value),
        weight: parseFloat(form.elements['weight'].value)
      };
    },
    compute: function (v) { return core.bmi(v.height, v.weight); },
    renderResults: function (out, fmt) {
      return '<div class="stat-row"><span>Your BMI</span><strong>' + out.bmi + '</strong></div>' +
             '<div class="stat-row"><span>Category</span><strong>' + out.category + '</strong></div>' +
             '<div class="stat-row"><span>Healthy weight range</span><strong>' + out.healthyMin + ' – ' + out.healthyMax + ' kg</strong></div>';
    },
    /* The lines written on the paper, in order. */
    working: function (v, out) {
      var m = v.height / 100;
      var sq = (m * m).toFixed(2);
      return [
        'Height in metres = ' + v.height + ' ÷ 100 = ' + m.toFixed(2) + ' m',
        'Height squared = ' + m.toFixed(2) + ' × ' + m.toFixed(2) + ' = ' + sq,
        'BMI = weight ÷ height² = ' + v.weight + ' ÷ ' + sq + ' = ' + out.bmi,
        'A BMI of ' + out.bmi + ' sits in the "' + out.category + '" band',
        'Healthy range = 18.5 × ' + sq + ' to 24.9 × ' + sq + ' = ' + out.healthyMin + ' kg to ' + out.healthyMax + ' kg'
      ];
    }
  });
});
