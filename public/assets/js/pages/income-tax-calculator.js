/* pages/income-tax-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'income-tax-calculator',
        readInputs: function (form) { return { income: parseFloat(form.elements['income'].value), regime: form.elements['regime'].value, deductions: parseFloat(form.elements['deductions'].value) }; },
        compute: function (v) { return core.incomeTax(v.income, v.regime, v.deductions); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Taxable Income</span><strong>' + fmt(out.taxableIncome) + '</strong></div>' + '<div class="stat-row"><span>Base Tax</span><strong>' + fmt(out.baseTax) + '</strong></div>' + '<div class="stat-row"><span>4% Cess</span><strong>' + fmt(out.cess) + '</strong></div>' + '<div class="stat-row"><span>Total Tax</span><strong>' + fmt(out.totalTax) + '</strong></div>' + '<div class="stat-row"><span>Annual Take-Home</span><strong>' + fmt(out.takeHome) + '</strong></div>'; }
      });
    });
