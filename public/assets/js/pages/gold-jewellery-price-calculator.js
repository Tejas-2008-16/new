(function () {
  var calc = window.GoldJewelleryCalc;
  var form = document.getElementById('calc-form');
  var resultsEl = document.getElementById('calc-results');
  var errorEl = document.getElementById('calc-error');
  var resetBtn = document.getElementById('calc-reset');
  var convertedRateEl = document.getElementById('converted-rate-note');

  if (!calc || !form || !resultsEl) return;

  var purityEl = document.getElementById('inp-purity');
  var rateEl = document.getElementById('inp-rate');
  var use24kEl = document.getElementById('inp-use-24k');
  var weightEl = document.getElementById('inp-weight');
  var makingTypeEl = document.getElementById('inp-making-type');
  var makingValEl = document.getElementById('inp-making-value');
  var otherEl = document.getElementById('inp-other');
  var purchaseTypeEl = document.getElementById('inp-purchase-type');
  var gstEl = document.getElementById('inp-gst');
  var jobWorkNoteEl = document.getElementById('job-work-note');

  function syncJobWorkState() {
    var isJobWork = purchaseTypeEl.value === 'job-work';
    if (jobWorkNoteEl) jobWorkNoteEl.hidden = !isJobWork;
    gstEl.placeholder = isJobWork ? 'Enter invoice rate (e.g. 5 or 18)' : '3';
  }

  purchaseTypeEl.addEventListener('change', function () {
    gstEl.value = purchaseTypeEl.value === 'job-work' ? '' : '3';
    syncJobWorkState();
    update();
  });

  function showError(msg) {
    if (!errorEl) return;
    if (msg) {
      errorEl.textContent = msg;
      errorEl.hidden = false;
    } else {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  function update() {
    var res = calc.calculateGoldJewelleryPrice({
      purity: purityEl.value,
      rate: rateEl.value,
      use24kRate: use24kEl.checked,
      netWeight: weightEl.value,
      makingType: makingTypeEl.value,
      makingValue: makingValEl.value,
      otherCharges: otherEl.value,
      purchaseType: purchaseTypeEl.value,
      gstRate: gstEl.value
    });

    if (convertedRateEl) {
      if (use24kEl.checked && Number(rateEl.value) > 0) {
        var karat = calc.KARATS[purityEl.value] || 22;
        var converted = Number(rateEl.value) * (karat / 24);
        convertedRateEl.textContent = 'Converted ' + purityEl.value + ' rate: ' + calc.formatINR(converted) + ' / gram';
        convertedRateEl.hidden = false;
      } else {
        convertedRateEl.textContent = '';
        convertedRateEl.hidden = true;
      }
    }

    if (!res.valid) {
      showError(res.error);
      resultsEl.innerHTML = '<p class="calc-empty-state">Enter values to see the estimate</p>';
      return;
    }

    showError(null);

    var html = '';
    if (res.purchaseType === 'job-work') {
      html += '<div class="stat-row"><span>Value of Your Own Gold (info only)</span><strong>' + calc.formatINR(res.goldValue) + '</strong></div>';
    } else {
      html += '<div class="stat-row"><span>Gold Value (' + res.netWeight + ' g &times; ' + calc.formatINR(res.rateForPurity) + ')</span><strong>' + calc.formatINR(res.goldValue) + '</strong></div>';
    }
    html += '<div class="stat-row"><span>Making Charges</span><strong>' + calc.formatINR(res.makingCharges) + '</strong></div>';
    html += '<div class="stat-row"><span>Other Charges</span><strong>' + calc.formatINR(res.otherCharges) + '</strong></div>';
    html += '<div class="stat-row"><span>Taxable Amount</span><strong>' + calc.formatINR(res.taxableAmount) + '</strong></div>';
    html += '<div class="stat-row"><span>GST (' + res.gstRate + '%: CGST ' + calc.formatINR(res.cgst) + ' + SGST ' + calc.formatINR(res.sgst) + ')</span><strong>' + calc.formatINR(res.gstAmount) + '</strong></div>';
    html += '<div class="stat-row"><span>Final Estimated Price</span><strong class="result-value">' + calc.formatINR(res.finalPrice) + '</strong></div>';
    html += '<div class="stat-row"><span>Making Charge Share of Bill</span><strong>' + res.makingSharePct.toFixed(2) + '%</strong></div>';
    html += '<div class="stat-row"><span>Effective Price per Gram</span><strong>' + calc.formatINR(res.effectivePerGram) + ' / g</strong></div>';

    resultsEl.innerHTML = html;
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    update();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      gstEl.value = '3';
      syncJobWorkState();
      update();
    });
  }

  syncJobWorkState();
  update();
})();
