/* pages/nps-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'nps-calculator',
        readInputs: function (form) { return { monthly: parseFloat(form.elements['monthly'].value), rate: parseFloat(form.elements['rate'].value), age: parseFloat(form.elements['age'].value), annuityPct: parseFloat(form.elements['annuityPct'].value) }; },
        compute: function (v) { return core.nps(v.monthly, v.rate, v.age, 60, v.annuityPct, 6); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span>Total Invested</span><strong>' + fmt(out.invested) + '</strong></div>' + '<div class="stat-row"><span>Total Corpus</span><strong>' + fmt(out.totalCorpus) + '</strong></div>' + '<div class="stat-row"><span>Lump Sum (Tax-Free)</span><strong>' + fmt(out.lumpSum) + '</strong></div>' + '<div class="stat-row"><span>Est. Monthly Pension</span><strong>' + fmt(out.monthlyPension) + '</strong></div>'; }
      });
    });
