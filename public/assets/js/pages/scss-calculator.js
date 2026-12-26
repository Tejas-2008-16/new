/* pages/scss-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'scss-calculator',
        readInputs: function (form) { return { deposit: parseFloat(form.elements['deposit'].value), rate: parseFloat(form.elements['rate'].value) }; },
        compute: function (v) { return core.scss(v.deposit, v.rate); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Deposit</span><strong>' + fmt(out.deposit) + '</strong></div>' + '<div class="stat-row"><span>Quarterly Interest</span><strong>' + fmt(out.quarterlyInterest) + '</strong></div>' + '<div class="stat-row"><span>Total Interest (5 Yrs)</span><strong>' + fmt(out.totalInterest) + '</strong></div>' + '<div class="stat-row"><span>Maturity Value</span><strong>' + fmt(out.maturityValue) + '</strong></div>'; }
      });
    });
