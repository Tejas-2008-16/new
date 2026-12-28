/* ==========================================================================
   calc-ui.js — the shared UI controller every calculator uses.

   A calculator page calls CalculatorshipUI.init(config) once. The config is
   written in public/assets/js/pages/<slug>.js and has four parts:

       readInputs(form)      -> the form's values as a plain object
       compute(values)       -> calls the matching function in calc-core.js
       renderResults(out)    -> the HTML for the result card
       working(values, out)  -> the lines typed onto the paper by paper.js

   This file handles everything else: formatting rupees the Indian way,
   keeping the sliders in step with the number boxes, restoring values from
   the URL, the share link, the donut chart, and the error message.
   ========================================================================== */
(function (root) {
  var inrFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  var inrPaiseFormatter = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ₹12,34,567 — Indian digit grouping, no paise. */
  function formatINR(num) {
    if (!Number.isFinite(num)) return '—';
    return '\u20B9' + inrFormatter.format(Math.round(num));
  }

  /* The same, with two decimals — for prices that have paise. */
  function formatINRPaise(num) {
    if (!Number.isFinite(num)) return '—';
    return '\u20B9' + inrPaiseFormatter.format(Math.round(num * 100) / 100);
  }

  /* "₹40.68 lakh" style short label used under big numbers. */
  function formatMagnitude(num) {
    if (!Number.isFinite(num) || num < 1000) return '';
    if (num >= 1e7) return (num / 1e7).toFixed(2).replace(/\.00$/, '') + ' crore';
    if (num >= 1e5) return (num / 1e5).toFixed(2).replace(/\.00$/, '') + ' lakh';
    if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + ' thousand';
    return '';
  }

  /* Paints the filled part of a range slider (the --progress variable). */
  function updateRangeProgress(range) {
    var min = parseFloat(range.min) || 0;
    var max = parseFloat(range.max) || 100;
    var val = parseFloat(range.value) || 0;
    var pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    pct = Math.max(0, Math.min(100, pct));
    range.style.setProperty('--progress', pct.toFixed(2) + '%');
  }

  /* Keeps each range slider and its number box in two-way sync. */
  function syncSliders(form) {
    var ranges = form.querySelectorAll('input[type="range"][data-sync]');
    for (var i = 0; i < ranges.length; i++) {
      (function (range) {
        var targetId = range.getAttribute('data-sync');
        var numInput = document.getElementById(targetId);
        if (!numInput) return;

        updateRangeProgress(range);

        range.addEventListener('input', function () {
          numInput.value = range.value;
          updateRangeProgress(range);
          updateMagnitudeHint(numInput);
        });

        numInput.addEventListener('input', function () {
          var val = parseFloat(numInput.value);
          if (Number.isFinite(val)) {
            var min = parseFloat(range.min);
            var max = parseFloat(range.max);
            range.value = Math.min(max, Math.max(min, val));
            updateRangeProgress(range);
          }
          updateMagnitudeHint(numInput);
        });

        updateMagnitudeHint(numInput);
      })(ranges[i]);
    }
  }

  /* Writes "= ₹40.68 lakh" next to a number box while it is typed in. */
  function updateMagnitudeHint(input) {
    if (!input || input.type !== 'number') return;
    var id = (input.id || input.name || '').toLowerCase();
    var isMoney = /amount|principal|sip|lumpsum|salary|income|rent|deposit|ctc|basic|da|tax|gst|price|cost|expense|corpus/.test(id);
    if (!isMoney) return;
    var hintId = input.id + '-hint';
    var hintEl = document.getElementById(hintId);
    if (!hintEl) {
      hintEl = document.createElement('div');
      hintEl.id = hintId;
      hintEl.className = 'calc-magnitude-hint';
      input.insertAdjacentElement('afterend', hintEl);
    }
    var val = parseFloat(input.value);
    var text = formatMagnitude(val);
    hintEl.textContent = text ? formatINR(val) + ' (' + text + ')' : '';
  }

  /* The two-colour donut chart shown above the result rows. */
  function renderDonutSvg(partA, partB, labelA, labelB) {
    var total = partA + partB;
    if (!Number.isFinite(total) || total <= 0) return '';
    var pctA = (partA / total) * 100;
    var r = 36;
    var c = 2 * Math.PI * r;
    var dashA = (pctA / 100) * c;
    var alt = (labelA || 'Principal') + ' ' + pctA.toFixed(0) + '%, ' + (labelB || 'Returns') + ' ' + (100 - pctA).toFixed(0) + '%';
    return '<svg class="calc-donut" width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="' + alt + '">' +
      '<circle cx="48" cy="48" r="' + r + '" fill="none" stroke="var(--chart-2)" stroke-width="12" />' +
      '<circle cx="48" cy="48" r="' + r + '" fill="none" stroke="var(--chart-1)" stroke-width="12" stroke-dasharray="' + dashA.toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 48 48)" />' +
      '</svg>';
  }

  /* If the page was opened with ?inp-rate=7.5 in the address, use those values. */
  function restoreFromUrl(form) {
    if (!root.URLSearchParams) return;
    var params = new URLSearchParams(root.location.search);
    params.forEach(function (val, key) {
      var el = form.elements[key] || document.getElementById(key);
      if (!el) return;
      if (el.type === 'checkbox') {
        el.checked = val === '1' || val === 'true';
      } else if (el.type === 'number' || el.type === 'range') {
        var num = parseFloat(val);
        if (!Number.isFinite(num)) return;
        var min = el.min !== '' ? parseFloat(el.min) : -Infinity;
        var max = el.max !== '' ? parseFloat(el.max) : Infinity;
        el.value = String(Math.min(max, Math.max(min, num)));
      } else {
        el.value = val;
      }
    });
  }

  /* Builds the "share this result" link — the current inputs in the query string. */
  function buildShareUrl(form) {
    var params = new URLSearchParams();
    var els = form.querySelectorAll('input, select');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.type === 'range' || !el.id) continue;
      if (el.type === 'checkbox') {
        params.set(el.id, el.checked ? '1' : '0');
      } else if (el.value !== '') {
        params.set(el.id, el.value);
      }
    }
    return root.location.origin + root.location.pathname + '?' + params.toString();
  }

  /* Entry point. Wires the form, runs the first calculation and re-runs it on
     every input change. Any error thrown by compute() is shown in #calc-error. */
  function initCalculator(config) {
    var form = document.getElementById('calc-form');
    var resultsEl = document.getElementById('calc-results');
    var errorEl = document.getElementById('calc-error');
    var resetBtn = document.getElementById('calc-reset');
    if (!form || !resultsEl || !config || typeof config.compute !== 'function') return;

    restoreFromUrl(form);
    syncSliders(form);

    function run() {
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.hidden = true;
      }
      try {
        var values = config.readInputs(form);
        var output = config.compute(values);
        var html = config.renderResults(output, formatINR);
        if (output && Number.isFinite(output.invested) && Number.isFinite(output.returns)) {
          html = renderDonutSvg(output.invested, Math.max(0, output.returns), 'Invested', 'Returns') + html;
        } else if (output && Number.isFinite(output.principal) && Number.isFinite(output.interest || output.totalInterest)) {
          html = renderDonutSvg(output.principal, Math.max(0, output.interest || output.totalInterest), 'Principal', 'Interest') + html;
        }
        var discMap = root.CalculatorshipDisclaimers || {};
        if (config.id && discMap[config.id]) {
          html += '<p class="calc-short-note">' + discMap[config.id] + '</p>';
        }
        resultsEl.innerHTML = html;

        /* Hand the working lines to the paper animation when the page has one.
           config.working(values, output) returns the lines; paper.js writes
           them onto the sheet one at a time. */
        if (typeof config.working === 'function' && root.CalculatorshipPaper) {
          root.CalculatorshipPaper.update(config.working(values, output));
        }
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = err.message || 'Please enter valid numbers.';
          errorEl.hidden = false;
        }
        resultsEl.innerHTML = '<p class="calc-empty-state">Enter valid inputs to see your estimate.</p>';
        if (root.CalculatorshipPaper) root.CalculatorshipPaper.update([]);
      }
    }

    form.addEventListener('input', run);
    form.addEventListener('change', run);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      run();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        var ranges = form.querySelectorAll('input[type="range"][data-sync]');
        for (var i = 0; i < ranges.length; i++) {
          updateRangeProgress(ranges[i]);
          var numInput = document.getElementById(ranges[i].getAttribute('data-sync'));
          if (numInput) updateMagnitudeHint(numInput);
        }
        run();
      });
    }

    run();
  }

  root.CalculatorshipUI = {
    formatINR: formatINR,
    formatINRPaise: formatINRPaise,
    formatMagnitude: formatMagnitude,
    init: initCalculator,
    initCalculator: initCalculator
  };
})(typeof window !== 'undefined' ? window : globalThis);
