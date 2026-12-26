/* pages/percentage-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  window.CalculatorshipUI.init({
    id: 'percentage-calculator',
    readInputs: function (form) {
      return {
        a: parseFloat(form.elements['valA'].value),
        b: parseFloat(form.elements['valB'].value),
        mode: form.elements['mode'].value
      };
    },
    compute: function (v) {
      return core.percentage(v.a, v.b, v.mode);
    },
    renderResults: function (out, fmt) {
      var resText = out.unit === '%' ? out.result + '%' : fmt(out.result);
      var rows = '<div class="stat-row"><span>Result</span><strong>' + resText + '</strong></div>' +
        '<div class="stat-row"><span>Calculation</span><strong>' + out.summary + '</strong></div>';
      if (typeof out.diff === 'number') {
        rows += '<div class="stat-row"><span>Absolute Difference</span><strong>' + fmt(out.diff) + '</strong></div>';
      }
      return rows;
    }
  });
});
