/* pages/inflation-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'inflation-calculator',
        readInputs: function (form) { return { amount: parseFloat(form.elements['amount'].value), rate: parseFloat(form.elements['rate'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) { return core.inflation(v.amount, v.rate, v.years); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Present Value</span><strong>' + fmt(out.presentValue) + '</strong></div>' + '<div class="stat-row"><span>Future Cost</span><strong>' + fmt(out.futureCost) + '</strong></div>' + '<div class="stat-row"><span>Purchasing Power</span><strong>' + fmt(out.purchasingPower) + '</strong></div>'; }
      });
    });
