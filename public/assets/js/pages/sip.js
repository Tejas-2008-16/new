/* pages/sip.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
      var core = window.CalculatorshipCore;
      window.CalculatorshipUI.init({
        id: 'sip',
        readInputs: function (form) { return { monthly: parseFloat(form.elements['monthly'].value), rate: parseFloat(form.elements['rate'].value), years: parseFloat(form.elements['years'].value), stepup: parseFloat(form.elements['stepup'].value) }; },
        compute: function (v) { return core.sip(v.monthly, v.rate, v.years, v.stepup); },
        renderResults: function (out, fmt) { return '<div class="stat-row"><span><span class="home-live-dot" aria-hidden="true"></span>Invested Amount</span><strong>' + fmt(out.invested) + '</strong></div>' + '<div class="stat-row"><span>Estimated Returns</span><strong>' + fmt(out.returns) + '</strong></div>' + '<div class="stat-row"><span>Total Value</span><strong class="result-value">' + fmt(out.totalValue) + '</strong></div>'; }
      });

      var chips = document.querySelectorAll('.home-chip-btn');
      var form = document.getElementById('calc-form');
      if (chips.length && form) {
        for (var i = 0; i < chips.length; i++) {
          chips[i].addEventListener('click', function () {
            for (var j = 0; j < chips.length; j++) chips[j].classList.remove('is-active');
            this.classList.add('is-active');
            var m = this.getAttribute('data-monthly');
            var y = this.getAttribute('data-years');
            if (form.elements['monthly']) form.elements['monthly'].value = m;
            if (form.elements['years']) form.elements['years'].value = y;
            form.dispatchEvent(new Event('input', { bubbles: true }));
          });
        }
      }
    });
