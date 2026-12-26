/* pages/fuel-cost-calculator.js — Page-specific controller for Fuel Cost Calculator */
"use strict";

(function () {
  var calc = window.EverydayCalc;
  var ui = window.CalculatorshipUI;
  var form = document.getElementById('calc-form');
  var distEl = document.getElementById('inp-distance');
  var mileageEl = document.getElementById('inp-mileage');
  var priceEl = document.getElementById('inp-fuel-price');
  var resultsEl = document.getElementById('calc-results');
  var breakdownEl = document.getElementById('calc-breakdown');
  var compareBodyEl = document.getElementById('calc-compare-body');
  var compareWrapEl = document.getElementById('calc-compare-section');
  var errorEl = document.getElementById('calc-error');
  var resetBtn = document.getElementById('calc-reset');

  var COMPARISON_MILEAGES = [10, 15, 20];

  if (!calc || !ui || !form || !resultsEl) return;

  function isRoundTripSelected() {
    var checked = form.querySelector('input[name="tripType"]:checked');
    return checked ? checked.value === 'round-trip' : false;
  }

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg || '';
    errorEl.hidden = !msg;
  }

  function formatNum(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, '');
  }

  function buildComparisonRows(distance, price, roundTrip, enteredMileage) {
    var html = '';
    for (var i = 0; i < COMPARISON_MILEAGES.length; i++) {
      var m = COMPARISON_MILEAGES[i];
      var cmp = calc.calculateFuelCost(distance, m, price, roundTrip);
      var isCurrent = Math.abs(m - enteredMileage) < 0.001;
      html += '<tr' + (isCurrent ? ' class="is-current-mileage"' : '') + '>';
      html += '<td>' + m + ' km/L' + (isCurrent ? ' (current)' : '') + '</td>';
      html += '<td>' + cmp.fuelRequiredLitres.toFixed(2) + ' L</td>';
      html += '<td>' + ui.formatINRPaise(cmp.costPerKm) + ' / km</td>';
      html += '<td><strong>' + ui.formatINRPaise(cmp.totalCost) + '</strong></td>';
      html += '</tr>';
    }
    return html;
  }

  function run() {
    try {
      var distance = parseFloat(distEl.value);
      var mileage = parseFloat(mileageEl.value);
      var price = parseFloat(priceEl.value);
      var roundTrip = isRoundTripSelected();
      var out = calc.calculateFuelCost(distance, mileage, price, roundTrip);

      showError('');
      var fmt = ui.formatINRPaise;
      var html = '';
      html += '<div class="calc-hero-result">';
      html += '<span class="calc-hero-label">Estimated Total Fuel Cost</span>';
      html += '<strong class="calc-hero-value">' + fmt(out.totalCost) + '</strong>';
      html += '</div>';
      html += '<div class="stat-grid">';
      html += '<div class="stat-row"><span>Total Trip Distance</span><strong>' + out.totalDistance.toFixed(2) + ' km</strong></div>';
      html += '<div class="stat-row"><span>Estimated Fuel Required</span><strong>' + out.fuelRequiredLitres.toFixed(2) + ' L</strong></div>';
      html += '<div class="stat-row"><span>Fuel Cost per km</span><strong>' + fmt(out.costPerKm) + ' / km</strong></div>';
      html += '</div>';
      resultsEl.innerHTML = html;

      if (breakdownEl) {
        var tripNote = roundTrip
          ? formatNum(distance) + ' km &times; 2 (round trip) = ' + out.totalDistance.toFixed(2) + ' km'
          : out.totalDistance.toFixed(2) + ' km (one-way)';
        var bdHtml = '<p class="calc-breakdown-title">Calculation breakdown</p>';
        bdHtml += '<p>Distance: ' + tripNote + ' &middot; Mileage: ' + formatNum(mileage) + ' km/L &middot; Fuel price: ' + fmt(price) + '/L (illustrative)</p>';
        bdHtml += '<p>Fuel required = ' + formatNum(out.totalDistance) + ' &divide; ' + formatNum(mileage) + ' = <strong>' + out.fuelRequiredLitres.toFixed(2) + ' litres</strong></p>';
        bdHtml += '<p>Estimated fuel cost = ' + out.fuelRequiredLitres.toFixed(2) + ' &times; ' + fmt(price) + ' = <strong>' + fmt(out.totalCost) + '</strong></p>';
        breakdownEl.innerHTML = bdHtml;
        breakdownEl.hidden = false;
      }

      if (compareBodyEl) {
        compareBodyEl.innerHTML = buildComparisonRows(distance, price, roundTrip, mileage);
      }
      if (compareWrapEl) {
        compareWrapEl.hidden = false;
      }
    } catch (err) {
      showError(err.message || 'Please enter valid numbers.');
      resultsEl.innerHTML = '<p class="calc-empty-state">Enter valid trip details to estimate fuel cost.</p>';
      if (breakdownEl) {
        breakdownEl.innerHTML = '';
        breakdownEl.hidden = true;
      }
      if (compareWrapEl) {
        compareWrapEl.hidden = true;
      }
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
