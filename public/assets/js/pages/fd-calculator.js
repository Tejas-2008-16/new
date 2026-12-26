/* pages/fd-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'fd-calculator',
        readInputs: function (form) { return { principal: parseFloat(form.elements['principal'].value), rate: parseFloat(form.elements['rate'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) { return core.fd(v.principal, v.rate, v.years, 4); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Principal</span><strong>' + fmt(out.principal) + '</strong></div>' + '<div class="stat-row"><span>Interest Earned</span><strong>' + fmt(out.interest) + '</strong></div>' + '<div class="stat-row"><span>Maturity Value</span><strong>' + fmt(out.totalAmount) + '</strong></div>'; }
      });
    });
