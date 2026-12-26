/* pages/emi-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'emi-calculator',
        readInputs: function (form) { return { principal: parseFloat(form.elements['principal'].value), rate: parseFloat(form.elements['rate'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) { return core.emi(v.principal, v.rate, v.years); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Monthly EMI</span><strong>' + fmt(out.monthlyEmi) + '</strong></div>' + '<div class="stat-row"><span>Principal</span><strong>' + fmt(out.principal) + '</strong></div>' + '<div class="stat-row"><span>Total Interest</span><strong>' + fmt(out.totalInterest) + '</strong></div>' + '<div class="stat-row"><span>Total Payment</span><strong>' + fmt(out.totalPayment) + '</strong></div>'; }
      });
    });
