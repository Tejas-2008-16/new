/* pages/discount-calculator.js — Page-specific controller for Discount Calculator */
"use strict";

(function () {
  var calc = window.EverydayCalc;
  var ui = window.CalculatorshipUI;
  var form = document.getElementById('calc-form');
  var priceEl = document.getElementById('inp-price');
  var discEl = document.getElementById('inp-discount');
  var extraEl = document.getElementById('inp-extra-discount');
  var resultsEl = document.getElementById('calc-results');
  var errorEl = document.getElementById('calc-error');
  var resetBtn = document.getElementById('calc-reset');

  if (!calc || !ui || !form || !resultsEl) return;

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg || '';
    errorEl.hidden = !msg;
  }

  function run() {
    try {
      var price = parseFloat(priceEl.value);
      var disc = parseFloat(discEl.value);
      var extraRaw = extraEl.value.trim();
      var extra = extraRaw === '' ? 0 : parseFloat(extraRaw);
      var out = calc.calculateDiscount(price, disc, extra);
      showError('');
      var fmt = ui.formatINRPaise;
      var html = '';
      html += '<div class="stat-row"><span>Original Price</span><strong>' + fmt(out.originalPrice) + '</strong></div>';
      html += '<div class="stat-row"><span>Discount Amount</span><strong>' + fmt(out.firstDiscount) + '</strong></div>';
      if (extra > 0) {
        html += '<div class="stat-row"><span>Price After First Discount</span><strong>' + fmt(out.priceAfterFirst) + '</strong></div>';
        html += '<div class="stat-row"><span>Additional Discount</span><strong>' + fmt(out.secondDiscount) + '</strong></div>';
        html += '<div class="stat-row"><span>Combined Discount (%)</span><strong>' + out.effectiveDiscountPercent.toFixed(2) + '%</strong></div>';
      }
      html += '<div class="stat-row"><span>Total Savings</span><strong>' + fmt(out.totalSavings) + '</strong></div>';
      html += '<div class="stat-row"><span>Final Price</span><strong class="result-value">' + fmt(out.finalPrice) + '</strong></div>';
      resultsEl.innerHTML = html;
    } catch (err) {
      showError(err.message || 'Please enter valid numbers.');
      resultsEl.innerHTML = '<p class="calc-empty-state">Enter valid values to calculate the discount.</p>';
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
