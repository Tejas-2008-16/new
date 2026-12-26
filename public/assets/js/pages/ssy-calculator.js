/* pages/ssy-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'ssy-calculator',
        readInputs: function (form) { return { deposit: parseFloat(form.elements['deposit'].value), rate: parseFloat(form.elements['rate'].value) }; },
        compute: function (v) { return core.ssy(v.deposit, v.rate, 15, 21); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Total Invested (15 Yrs)</span><strong>' + fmt(out.invested) + '</strong></div>' + '<div class="stat-row"><span>Total Interest</span><strong>' + fmt(out.interest) + '</strong></div>' + '<div class="stat-row"><span>Maturity Value (21 Yrs)</span><strong>' + fmt(out.maturityValue) + '</strong></div>'; }
      });
    });
