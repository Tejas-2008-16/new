/* Calculatorship calculators.js — all calculator logic, rates, validUntil dates */
window.CALC_RATES = {
  validUntil: '2027-03-31',
  ppf: 7.1,
  ssy: 8.2,
  nsc: 7.7,
  scss: 8.2,
  epf: 8.25,
  sgb_coupon: 2.5
};

(function () {
  function fmtINR(n) {
    return '₹' + Math.round(n).toLocaleString('en-IN');
  }

  // SIP Calculator
  var sipMonthly = document.getElementById('sip-monthly');
  var sipRate = document.getElementById('sip-rate');
  var sipYears = document.getElementById('sip-years');
  if (sipMonthly && sipRate && sipYears) {
    function updateSIP() {
      var p = Math.max(0, parseFloat(sipMonthly.value) || 0);
      var annualRate = Math.max(0, parseFloat(sipRate.value) || 0);
      var yrs = Math.max(1, parseInt(sipYears.value, 10) || 1);
      var n = yrs * 12;
      var r = annualRate / 12 / 100;
      var total = r > 0 ? p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : p * n;
      var invested = p * n;
      var gains = total - invested;

      document.getElementById('sip-total').textContent = fmtINR(total);
      document.getElementById('sip-invested').textContent = fmtINR(invested);
      document.getElementById('sip-gains').textContent = fmtINR(gains);

      // Year-by-year table
      var tbody = document.getElementById('sip-table-body');
      if (tbody) {
        var rows = '';
        for (var y = 1; y <= yrs; y++) {
          var m = y * 12;
          var val = r > 0 ? p * ((Math.pow(1 + r, m) - 1) / r) * (1 + r) : p * m;
          var inv = p * m;
          rows += '<tr><td>Year ' + y + '</td><td>' + fmtINR(inv) + '</td><td>' + fmtINR(val - inv) + '</td><td>' + fmtINR(val) + '</td></tr>';
        }
        tbody.innerHTML = rows;
      }

      // Simple inline SVG bar chart (Invested vs Gains)
      var svg = document.getElementById('sip-chart');
      if (svg && total > 0) {
        var invW = Math.round((invested / total) * 400);
        var gainW = 400 - invW;
        svg.innerHTML =
          '<rect x="0" y="10" width="' + invW + '" height="28" rx="4" fill="#E5E7EB"/>' +
          '<rect x="' + invW + '" y="10" width="' + gainW + '" height="28" rx="4" fill="#0F6B4F"/>' +
          '<text x="0" y="56" font-size="12" fill="#4B5563">Invested (' + Math.round((invested / total) * 100) + '%)</text>' +
          '<text x="400" y="56" font-size="12" fill="#0F6B4F" text-anchor="end">Est. Returns (' + Math.round((gains / total) * 100) + '%)</text>';
      }
    }
    [sipMonthly, sipRate, sipYears].forEach(function (el) {
      el.addEventListener('input', updateSIP);
    });
    updateSIP();
  }
})();


// Homepage Live 5-Tab Calculator
(function () {
  var widget = document.getElementById('home-calc-widget');
  if (!widget) return;

  function fmtINR(n) {
    return '\u20B9' + Math.round(n).toLocaleString('en-IN');
  }

  var tabs = widget.querySelectorAll('.calc-tab');
  var inA = document.getElementById('hc-a');
  var inB = document.getElementById('hc-b');
  var inC = document.getElementById('hc-c');
  var rA = document.getElementById('hc-a-range');
  var rB = document.getElementById('hc-b-range');
  var rC = document.getElementById('hc-c-range');
  var vA = document.getElementById('hc-a-val');
  var vB = document.getElementById('hc-b-val');
  var vC = document.getElementById('hc-c-val');

  var lblA = document.querySelector('label[for="hc-a"]');
  var lblB = document.querySelector('label[for="hc-b"]');
  var lblC = document.querySelector('label[for="hc-c"]');
  var fieldC = inC.closest('.field');

  var resLabel = document.getElementById('hc-res-label');
  var resValue = document.getElementById('hc-res-value');
  var k1Label = document.getElementById('hc-k1-label');
  var k1Val = document.getElementById('hc-k1-val');
  var k2Label = document.getElementById('hc-k2-label');
  var k2Val = document.getElementById('hc-k2-val');
  var barInv = document.getElementById('hc-bar-inv');
  var barRet = document.getElementById('hc-bar-ret');
  var fullLink = document.getElementById('hc-full-link');

  var configs = {
    sip: {
      aLabel: 'Monthly investment (\u20B9)', aVal: 10000, aMin: 500, aMax: 100000, aStep: 500,
      bLabel: 'Expected return (% p.a.)', bVal: 12, bMin: 1, bMax: 30, bStep: 0.5,
      cLabel: 'Time period (years)', cVal: 10, cMin: 1, cMax: 40, cStep: 1,
      showC: true, resLabel: 'Estimated corpus', k1: 'Invested', k2: 'Est. returns', link: '/sip'
    },
    lumpsum: {
      aLabel: 'One-time investment (\u20B9)', aVal: 100000, aMin: 5000, aMax: 5000000, aStep: 5000,
      bLabel: 'Expected return (% p.a.)', bVal: 12, bMin: 1, bMax: 30, bStep: 0.5,
      cLabel: 'Time period (years)', cVal: 10, cMin: 1, cMax: 40, cStep: 1,
      showC: true, resLabel: 'Estimated value', k1: 'Invested', k2: 'Est. returns', link: '/lumpsum'
    },
    emi: {
      aLabel: 'Loan amount (\u20B9)', aVal: 3000000, aMin: 100000, aMax: 20000000, aStep: 50000,
      bLabel: 'Interest rate (% p.a.)', bVal: 8.5, bMin: 5, bMax: 20, bStep: 0.1,
      cLabel: 'Tenure (years)', cVal: 20, cMin: 1, cMax: 30, cStep: 1,
      showC: true, resLabel: 'Monthly EMI', k1: 'Principal', k2: 'Total interest', link: '/emi-calculator'
    },
    fd: {
      aLabel: 'Deposit amount (\u20B9)', aVal: 100000, aMin: 5000, aMax: 5000000, aStep: 5000,
      bLabel: 'Interest rate (% p.a.)', bVal: 7.0, bMin: 3, bMax: 12, bStep: 0.1,
      cLabel: 'Tenure (years)', cVal: 5, cMin: 1, cMax: 10, cStep: 1,
      showC: true, resLabel: 'Maturity value', k1: 'Principal', k2: 'Interest earned', link: '/fd-calculator'
    },
    tax: {
      aLabel: 'Annual income (\u20B9)', aVal: 1200000, aMin: 300000, aMax: 5000000, aStep: 25000,
      bLabel: 'Standard deduction (\u20B9)', bVal: 75000, bMin: 0, bMax: 75000, bStep: 5000,
      cLabel: '', cVal: 1, cMin: 1, cMax: 1, cStep: 1,
      showC: false, resLabel: 'New Regime Tax (FY 26-27)', k1: 'Taxable income', k2: 'Take-home', link: '/income-tax-calculator'
    }
  };

  var activeTab = 'sip';

  function computeNewRegimeTax(income, stdDed) {
    var taxable = Math.max(0, income - stdDed);
    if (taxable <= 1200000) return 0; // Sec 87A rebate up to 12L
    var slabs = [
      [400000, 0],
      [800000, 0.05],
      [1200000, 0.10],
      [1600000, 0.15],
      [2000000, 0.20],
      [2400000, 0.25],
      [Infinity, 0.30]
    ];
    var tax = 0, prev = 0;
    for (var i = 0; i < slabs.length; i++) {
      var cap = slabs[i][0], rate = slabs[i][1];
      if (taxable > prev) {
        tax += (Math.min(taxable, cap) - prev) * rate;
        prev = cap;
      }
    }
    return tax * 1.04; // 4% cess
  }

  function update() {
    var a = Math.max(0, parseFloat(inA.value) || 0);
    var b = Math.max(0, parseFloat(inB.value) || 0);
    var c = Math.max(1, parseFloat(inC.value) || 1);

    vA.textContent = a.toLocaleString('en-IN');
    vB.textContent = activeTab === 'tax' ? b.toLocaleString('en-IN') : b + '%';
    vC.textContent = c + ' yrs';

    var mainVal = 0, k1 = 0, k2 = 0, pct1 = 50;

    if (activeTab === 'sip') {
      var n = c * 12, r = b / 12 / 100;
      mainVal = r > 0 ? a * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : a * n;
      k1 = a * n;
      k2 = mainVal - k1;
      pct1 = mainVal > 0 ? Math.round((k1 / mainVal) * 100) : 50;
    } else if (activeTab === 'lumpsum') {
      mainVal = a * Math.pow(1 + b / 100, c);
      k1 = a;
      k2 = mainVal - k1;
      pct1 = mainVal > 0 ? Math.round((k1 / mainVal) * 100) : 50;
    } else if (activeTab === 'emi') {
      var nm = c * 12, rm = b / 12 / 100;
      mainVal = rm > 0 ? (a * rm * Math.pow(1 + rm, nm)) / (Math.pow(1 + rm, nm) - 1) : a / nm;
      var totalPay = mainVal * nm;
      k1 = a;
      k2 = totalPay - a;
      pct1 = totalPay > 0 ? Math.round((k1 / totalPay) * 100) : 50;
    } else if (activeTab === 'fd') {
      mainVal = a * Math.pow(1 + (b / 100) / 4, 4 * c);
      k1 = a;
      k2 = mainVal - a;
      pct1 = mainVal > 0 ? Math.round((k1 / mainVal) * 100) : 50;
    } else if (activeTab === 'tax') {
      mainVal = computeNewRegimeTax(a, b);
      k1 = Math.max(0, a - b);
      k2 = Math.max(0, a - mainVal);
      pct1 = a > 0 ? Math.round((k2 / a) * 100) : 50;
    }

    resValue.textContent = fmtINR(mainVal);
    k1Val.textContent = fmtINR(k1);
    k2Val.textContent = fmtINR(k2);
    barInv.style.width = Math.max(0, Math.min(100, pct1)) + '%';
    barRet.style.width = Math.max(0, Math.min(100, 100 - pct1)) + '%';
  }

  function setTab(tabName) {
    activeTab = tabName;
    var cfg = configs[tabName];
    tabs.forEach(function (t) {
      t.setAttribute('aria-selected', t.getAttribute('data-tab') === tabName ? 'true' : 'false');
    });
    lblA.textContent = cfg.aLabel;
    inA.min = cfg.aMin; inA.max = cfg.aMax; inA.step = cfg.aStep; inA.value = cfg.aVal;
    rA.min = cfg.aMin; rA.max = cfg.aMax; rA.step = cfg.aStep; rA.value = cfg.aVal;

    lblB.textContent = cfg.bLabel;
    inB.min = cfg.bMin; inB.max = cfg.bMax; inB.step = cfg.bStep; inB.value = cfg.bVal;
    rB.min = cfg.bMin; rB.max = cfg.bMax; rB.step = cfg.bStep; rB.value = cfg.bVal;

    lblC.textContent = cfg.cLabel;
    inC.min = cfg.cMin; inC.max = cfg.cMax; inC.step = cfg.cStep; inC.value = cfg.cVal;
    rC.min = cfg.cMin; rC.max = cfg.cMax; rC.step = cfg.cStep; rC.value = cfg.cVal;
    fieldC.style.display = cfg.showC ? '' : 'none';

    resLabel.textContent = cfg.resLabel;
    k1Label.textContent = cfg.k1;
    k2Label.textContent = cfg.k2;
    fullLink.href = cfg.link;
    update();
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { setTab(t.getAttribute('data-tab')); });
  });

  [[inA, rA], [inB, rB], [inC, rC]].forEach(function (pair) {
    pair[0].addEventListener('input', function () { pair[1].value = pair[0].value; update(); });
    pair[1].addEventListener('input', function () { pair[0].value = pair[1].value; update(); });
  });

  update();
})();
