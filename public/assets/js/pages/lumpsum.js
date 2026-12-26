/* pages/lumpsum.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'lumpsum',
        readInputs: function (form) { return { principal: parseFloat(form.elements['principal'].value), rate: parseFloat(form.elements['rate'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) { return core.lumpsum(v.principal, v.rate, v.years); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Invested Amount</span><strong>' + fmt(out.invested) + '</strong></div>' + '<div class="stat-row"><span>Estimated Returns</span><strong>' + fmt(out.returns) + '</strong></div>' + '<div class="stat-row"><span>Total Value</span><strong>' + fmt(out.totalValue) + '</strong></div>'; }
      });
    });
