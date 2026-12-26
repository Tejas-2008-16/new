/* pages/epf-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'epf-calculator',
        readInputs: function (form) { return { basic: parseFloat(form.elements['basic'].value), empPct: parseFloat(form.elements['empPct'].value), erPct: parseFloat(form.elements['erPct'].value), rate: parseFloat(form.elements['rate'].value), years: parseFloat(form.elements['years'].value) }; },
        compute: function (v) { return core.epf(v.basic, v.empPct, v.erPct, v.rate, v.years, 0); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Employee Contribution</span><strong>' + fmt(out.employeeContribution) + '</strong></div>' + '<div class="stat-row"><span>Employer Contribution</span><strong>' + fmt(out.employerContribution) + '</strong></div>' + '<div class="stat-row"><span>Total EPF Corpus</span><strong>' + fmt(out.totalCorpus) + '</strong></div>'; }
      });
    });
