/* pages/age-calculator.js — Page-specific controller for Age Calculator */
"use strict";

(function () {
  var calc = window.EverydayCalc;
  var form = document.getElementById('calc-form');
  var dobEl = document.getElementById('inp-dob');
  var asOfEl = document.getElementById('inp-asof');
  var resultsEl = document.getElementById('calc-results');
  var errorEl = document.getElementById('calc-error');
  var resetBtn = document.getElementById('calc-reset');

  if (!calc || !form || !dobEl || !asOfEl || !resultsEl) return;

  function todayLocalISO() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  if (!asOfEl.value) {
    asOfEl.value = todayLocalISO();
  }
  dobEl.max = asOfEl.value || todayLocalISO();

  function plural(n, one, many) {
    return n + ' ' + (n === 1 ? one : many);
  }

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg || '';
    errorEl.hidden = !msg;
  }

  function formatDisplayDate(iso) {
    var parts = iso.split('-');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return Number(parts[2]) + ' ' + months[Number(parts[1]) - 1] + ' ' + parts[0];
  }

  function run() {
    try {
      var out = calc.calculateAge(dobEl.value, asOfEl.value);
      showError('');
      var html = '';
      html += '<div class="stat-row"><span>Age</span><strong class="result-value">' + plural(out.years, 'yr', 'yrs') + ', ' + plural(out.months, 'mo', 'mos') + ', ' + plural(out.days, 'day', 'days') + '</strong></div>';
      html += '<div class="stat-row"><span>Total Days Lived</span><strong>' + out.totalDays.toLocaleString('en-IN') + ' ' + (out.totalDays === 1 ? 'day' : 'days') + '</strong></div>';
      html += '<div class="stat-row"><span>Next Birthday</span><strong>' + formatDisplayDate(out.nextBirthday) + '</strong></div>';
      html += '<div class="stat-row"><span>Time Until Next Birthday</span><strong>' + plural(out.daysUntilNextBirthday, 'day', 'days') + '</strong></div>';
      if (out.nextBirthdayAdjustedLeapDay) {
        html += '<p class="calc-short-note">Note: Since the next year is not a leap year, a 29 Feb birthday is shown as 28 Feb.</p>';
      }
      resultsEl.innerHTML = html;
    } catch (err) {
      showError(err.message || 'Please enter valid dates.');
      resultsEl.innerHTML = '<p class="calc-empty-state">Enter valid dates to see your age.</p>';
    }
  }

  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      asOfEl.value = todayLocalISO();
      run();
    });
  }

  run();
})();
