/* pages/in-hand-salary-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'in-hand-salary-calculator',
        readInputs: function (form) { return { ctc: parseFloat(form.elements['ctc'].value), epf: parseFloat(form.elements['epf'].value), pt: parseFloat(form.elements['pt'].value), regime: form.elements['regime'].value }; },
        compute: function (v) { return core.inHandSalary(v.ctc, v.epf, v.pt, v.regime); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Annual CTC</span><strong>' + fmt(out.annualCtc) + '</strong></div>' + '<div class="stat-row"><span>Annual Tax</span><strong>' + fmt(out.annualTax) + '</strong></div>' + '<div class="stat-row"><span>Annual In-Hand</span><strong>' + fmt(out.annualInHand) + '</strong></div>' + '<div class="stat-row"><span>Monthly Take-Home</span><strong>' + fmt(out.monthlyInHand) + '</strong></div>'; }
      });
    });
