/* calc-ui.js — Shared UI controller for Calculatorship calculators (19 core + standalone gold-jewellery-calc.js) */
(function (root) {
  var inrFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  var inrPaiseFormatter = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function formatINR(num) {
    if (!Number.isFinite(num)) return '—';
    return '\u20B9' + inrFormatter.format(Math.round(num));
  }

  function formatINRPaise(num) {
    if (!Number.isFinite(num)) return '—';
    return '\u20B9' + inrPaiseFormatter.format(Math.round(num * 100) / 100);
  }

  function formatMagnitude(num) {
    if (!Number.isFinite(num) || num < 1000) return '';
    if (num >= 1e7) return (num / 1e7).toFixed(2).replace(/\.00$/, '') + ' crore';
    if (num >= 1e5) return (num / 1e5).toFixed(2).replace(/\.00$/, '') + ' lakh';
    if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + ' thousand';
    return '';
  }

  function updateRangeProgress(range) {
    var min = parseFloat(range.min) || 0;
    var max = parseFloat(range.max) || 100;
    var val = parseFloat(range.value) || 0;
    var pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    pct = Math.max(0, Math.min(100, pct));
    range.style.setProperty('--progress', pct.toFixed(2) + '%');
  }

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

  /* ------------------------------------------------------------------------
     attachResultTools(resultsEl)
     Adds a small footer to the result card: the formula the page explains
     further down, plus a "Copy result" button. Runs once per page — the
     results themselves are re-rendered on every input, this bar is not.
     ------------------------------------------------------------------------ */
  function attachResultTools(resultsEl) {
    var card = resultsEl.closest ? resultsEl.closest('.calc-results-card') : null;
    if (!card || card.querySelector('.calc-tools')) return;

    var tools = document.createElement('div');
    tools.className = 'calc-tools';

    // The formula box lives in the article below the calculator. Repeat it
    // next to the number so the working is visible where the result is.
    var formulaEl = document.querySelector('.formula-box');
    if (formulaEl && formulaEl.textContent.trim()) {
      var chip = document.createElement('p');
      chip.className = 'calc-formula-chip';
      var tag = document.createElement('span');
      tag.textContent = 'Formula';
      chip.appendChild(tag);
      chip.appendChild(document.createTextNode(formulaEl.textContent.trim()));
      tools.appendChild(chip);
    }

    // Copy the visible result rows as plain text, one per line.
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary calc-copy-btn';
    btn.textContent = 'Copy result';
    btn.addEventListener('click', function () {
      var rows = resultsEl.querySelectorAll('.stat-row');
      var lines = [];
      for (var i = 0; i < rows.length; i++) {
        var label = rows[i].querySelector('span');
        var value = rows[i].querySelector('strong');
        if (label && value) lines.push(label.textContent.trim() + ': ' + value.textContent.trim());
      }
      var text = lines.join('\n') + '\n' + root.location.href;
      if (root.navigator && root.navigator.clipboard && root.navigator.clipboard.writeText) {
        root.navigator.clipboard.writeText(text).then(function () {
          btn.textContent = 'Copied';
          root.setTimeout(function () { btn.textContent = 'Copy result'; }, 1600);
        });
      }
    });
    tools.appendChild(btn);

    card.appendChild(tools);
  }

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
        attachResultTools(resultsEl);
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = err.message || 'Please enter valid numbers.';
          errorEl.hidden = false;
        }
        resultsEl.innerHTML = '<p class="calc-empty-state">Enter valid inputs to see your estimate.</p>';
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
