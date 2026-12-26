/* pages/simple-interest-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'simple-interest-calculator',
        readInputs: function (form) { return { principal: parseFloat(form.elements['principal'].value), rate: parseFloat(form.elements['rate'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) { return core.simpleInterest(v.principal, v.rate, v.years); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Principal</span><strong>' + fmt(out.principal) + '</strong></div>' + '<div class="stat-row"><span>Simple Interest</span><strong>' + fmt(out.interest) + '</strong></div>' + '<div class="stat-row"><span>Total Amount</span><strong>' + fmt(out.totalAmount) + '</strong></div>'; }
      });
    });
