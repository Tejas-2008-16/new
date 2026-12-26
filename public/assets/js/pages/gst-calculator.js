/* pages/gst-calculator.js — Page-specific calculator initialization */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var rateSelect = document.getElementById('inp-rate');
  var customWrap = document.getElementById('custom-rate-wrap');

  function syncCustomVisibility() {
    if (!rateSelect || !customWrap) return;
    customWrap.hidden = rateSelect.value !== 'custom';
  }

  if (rateSelect) {
    rateSelect.addEventListener('change', syncCustomVisibility);
    syncCustomVisibility();
  }

  window.CalculatorshipUI.init({
    id: 'gst-calculator',
    readInputs: function (form) {
      var selectedRate = form.elements['rate'].value;
      var effectiveRate = selectedRate === 'custom'
        ? parseFloat(form.elements['customRate'].value)
        : Number(selectedRate);
      return {
        amount: parseFloat(form.elements['amount'].value),
        rate: effectiveRate,
        mode: form.elements['mode'].value
      };
    },
    compute: function (v) {
      return core.gst(v.amount, v.rate, v.mode);
    },
    renderResults: function (out, fmt) {
      var money = (window.CalculatorshipUI && window.CalculatorshipUI.formatINRPaise) || fmt;
      return '<div class="stat-row"><span>Net Amount</span><strong>' + money(out.netAmount) + '</strong></div>' +
        '<div class="stat-row"><span>Total GST</span><strong>' + money(out.gstAmount) + '</strong></div>' +
        '<div class="stat-row"><span>CGST</span><strong>' + money(out.cgst) + '</strong></div>' +
        '<div class="stat-row"><span>SGST</span><strong>' + money(out.sgst) + '</strong></div>' +
        '<div class="stat-row"><span>Total Amount</span><strong>' + money(out.totalAmount) + '</strong></div>';
    }
  });

  syncCustomVisibility();
});
