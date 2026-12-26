/* pages/hra-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'hra-calculator',
        readInputs: function (form) { return { basic: parseFloat(form.elements['basic'].value), da: parseFloat(form.elements['da'].value), hra: parseFloat(form.elements['hra'].value), rent: parseFloat(form.elements['rent'].value), metro: form.elements['metro'].value }; },
        compute: function (v) { return core.hra(v.basic, v.da, v.hra, v.rent, v.metro === "1"); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Exempt HRA</span><strong>' + fmt(out.exemptHra) + '</strong></div>' + '<div class="stat-row"><span>Taxable HRA</span><strong>' + fmt(out.taxableHra) + '</strong></div>'; }
      });
    });
