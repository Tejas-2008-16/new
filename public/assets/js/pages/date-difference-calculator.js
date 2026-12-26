/* pages/date-difference-calculator.js — Page-specific controller for Date Difference Calculator */
"use strict";

(function () {
  var calc = window.EverydayCalc;
  var form = document.getElementById('calc-form');
  var startEl = document.getElementById('inp-start-date');
  var endEl = document.getElementById('inp-end-date');
  var incEl = document.getElementById('inp-inclusive');
  var resultsEl = document.getElementById('calc-results');
  var errorEl = document.getElementById('calc-error');
  var resetBtn = document.getElementById('calc-reset');

  if (!calc || !form || !startEl || !endEl || !resultsEl) return;

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg || '';
    errorEl.hidden = !msg;
  }

  function plural(n, one, many) {
    return n + ' ' + (n === 1 ? one : many);
  }

  function run() {
    try {
      var out = calc.calculateDateDifference(startEl.value, endEl.value, Boolean(incEl && incEl.checked));
      showError('');
      var html = '';
      html += '<div class="stat-row"><span>Date Difference</span><strong class="result-value">' + plural(out.years, 'yr', 'yrs') + ', ' + plural(out.months, 'mo', 'mos') + ', ' + plural(out.days, 'day', 'days') + '</strong></div>';
      html += '<div class="stat-row"><span>Total Calendar Days</span><strong>' + out.totalDays.toLocaleString('en-IN') + ' ' + (out.totalDays === 1 ? 'day' : 'days') + '</strong></div>';
      html += '<div class="stat-row"><span>In Weeks</span><strong>' + plural(out.weeks, 'week', 'weeks') + ', ' + plural(out.remainingDays, 'day', 'days') + '</strong></div>';
      html += '<div class="stat-row"><span>End Date Counting</span><strong>' + (out.inclusive ? 'Inclusive (+1 day)' : 'Exclusive') + '</strong></div>';
      if (out.reversed) {
        html += '<p class="calc-short-note">Note: End date was earlier than start date, so the absolute difference between the two dates is shown.</p>';
      }
      resultsEl.innerHTML = html;
    } catch (err) {
      showError(err.message || 'Please enter valid dates.');
      resultsEl.innerHTML = '<p class="calc-empty-state">Enter valid start and end dates.</p>';
    }
  }

  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      run();
    });
  }

  run();
})();
