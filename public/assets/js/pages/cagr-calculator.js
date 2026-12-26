/* pages/cagr-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'cagr-calculator',
        readInputs: function (form) { return { initial: parseFloat(form.elements['initial'].value), final: parseFloat(form.elements['final'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) { return core.cagr(v.initial, v.final, v.years); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>CAGR (%)</span><strong>' + out.cagrPercent + '</strong></div>' + '<div class="stat-row"><span>Absolute Return</span><strong>' + fmt(out.absoluteReturn) + '</strong></div>'; }
      });
    });
