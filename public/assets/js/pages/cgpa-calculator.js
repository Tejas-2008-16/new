/* pages/cgpa-calculator.js — wires the CGPA form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  window.CalculatorshipUI.init({
    id: 'cgpa-calculator',
    readInputs: function (form) {
      return {
        cgpa: parseFloat(form.elements['cgpa'].value),
        multiplier: parseFloat(form.elements['multiplier'].value)
      };
    },
    compute: function (v) { return core.cgpaToPercentage(v.cgpa, v.multiplier); },
    renderResults: function (out) {
      return '<div class="stat-row"><span>Percentage</span><strong>' + out.percentage + '%</strong></div>' +
             '<div class="stat-row"><span>Grade band</span><strong>' + out.grade + '</strong></div>';
    },
    working: function (v, out) {
      return [
        'Percentage = CGPA × ' + v.multiplier,
        '= ' + v.cgpa + ' × ' + v.multiplier + ' = ' + out.percentage + '%',
        'Grade band: ' + out.grade,
        'CBSE uses 9.5 as the multiplier — change it if your university uses a different one'
      ];
    }
  });
});
