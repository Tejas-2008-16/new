/* pages/advance-tax-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'advance-tax-calculator',
        readInputs: function (form) { return { tax: parseFloat(form.elements['tax'].value), tds: parseFloat(form.elements['tds'].value) }; },
        compute: function (v) { return core.advanceTax(v.tax, v.tds); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Net Tax Payable</span><strong>' + fmt(out.netTax) + '</strong></div>' + '<div class="stat-row"><span>Q1 (by 15 June)</span><strong>' + fmt(out.q1) + '</strong></div>' + '<div class="stat-row"><span>Q2 (by 15 Sept)</span><strong>' + fmt(out.q2) + '</strong></div>' + '<div class="stat-row"><span>Q3 (by 15 Dec)</span><strong>' + fmt(out.q3) + '</strong></div>' + '<div class="stat-row"><span>Q4 (by 15 March)</span><strong>' + fmt(out.q4) + '</strong></div>'; }
      });
    });
