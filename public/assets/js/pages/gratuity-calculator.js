/* pages/gratuity-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'gratuity-calculator',
        readInputs: function (form) { return { salary: parseFloat(form.elements['salary'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) {
          var out = core.gratuity(v.salary, v.years, true);
          out.inputYears = v.years;
          return out;
        },
        renderResults: function (out, fmt) {
          var html = '<div class="stat-row"><span>Years Counted</span><strong>' + out.yearsCounted + '</strong></div>' +
            '<div class="stat-row"><span>Gratuity Amount</span><strong>' + fmt(out.gratuityAmount) + '</strong></div>';
          if (Number.isFinite(out.inputYears) && out.inputYears < 5) {
            html += '<p class="calc-short-note"><strong>Note (below 5 years):</strong> Entered service is under 5 years. While the Act generally requires 5 years of continuous service for entitlement, statutory exceptions (such as death or disablement) may apply.</p>';
          }
          return html;
        }
      });
    });
