(function () {
  'use strict';

  // 1. Mobile navigation toggle is handled by /assets/js/site.js (initNav)

  // 2. Header Search Panel
  var searchBtn = document.getElementById('search-toggle');
  var searchPanel = document.getElementById('search-panel');
  var searchInput = document.getElementById('site-search-input');
  var searchResults = document.getElementById('site-search-results');
  var searchIndex = null;

  if (searchBtn && searchPanel) {
    searchBtn.addEventListener('click', function () {
      var isHidden = searchPanel.hasAttribute('hidden');
      if (isHidden) {
        searchPanel.removeAttribute('hidden');
        if (searchInput) searchInput.focus();
        if (!searchIndex) {
          fetch('/search-index.json')
            .then(function (r) { return r.json(); })
            .then(function (data) { searchIndex = data; })
            .catch(function () { searchIndex = []; });
        }
      } else {
        searchPanel.setAttribute('hidden', '');
      }
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim().toLowerCase();
      searchResults.innerHTML = '';
      if (!q || !searchIndex) return;
      var matches = searchIndex.filter(function (item) {
        return (item.title && item.title.toLowerCase().indexOf(q) !== -1) ||
               (item.category && item.category.toLowerCase().indexOf(q) !== -1);
      }).slice(0, 8);
      matches.forEach(function (m) {
        var a = document.createElement('a');
        a.className = 'search-result-item';
        a.href = m.url;
        var st = document.createElement('strong');
        st.textContent = m.title;
        var sp = document.createElement('span');
        sp.textContent = m.category || 'Guide';
        a.appendChild(st);
        a.appendChild(sp);
        searchResults.appendChild(a);
      });
    });
  }

  // 3. Google Consent Mode v2 Banner
  document.querySelectorAll('#cookie-banner').forEach(function (el) { el.remove(); });
  var allBanners = document.querySelectorAll('#consent-banner');
  for (var bi = 1; bi < allBanners.length; bi++) { allBanners[bi].remove(); }
  var banner = allBanners[0] || null;
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'consent-banner';
    banner.className = 'consent-banner';
    banner.hidden = true;
    document.body.appendChild(banner);
  }
  var acceptBtn = document.getElementById('consent-accept');
  var declineBtn = document.getElementById('consent-decline');
  var storedConsent = null;
  try { storedConsent = localStorage.getItem('calc_consent'); } catch (e) {}

    // Phase 4: Enhance consent-banner into compact dialog with Customize preferences
  if (banner && !banner.querySelector('.v3-consent-head')) {
    banner.innerHTML =
      '<div class="v3-consent-head">Cookie &amp; Privacy Preferences</div>' +
      '<p class="v3-consent-body">We use necessary cookies for core site functionality, and optional cookies for analytics and advertising. Read our <a href="/privacy">Privacy Policy</a> and <a href="/cookies">Cookie Policy</a>.</p>' +
      '<div class="v3-consent-prefs" id="v3-consent-prefs">' +
        '<div class="v3-pref-row"><span><strong>Necessary</strong> (Core site &amp; consent state)</span><span>Always active</span></div>' +
        '<label class="v3-pref-row"><input type="checkbox" id="v3-pref-opt"> <span><strong>Analytics &amp; Advertising</strong> (Optional)</span></label>' +
      '</div>' +
      '<div class="consent-actions">' +
        '<button type="button" id="consent-customize">Customize</button>' +
        '<button type="button" id="consent-decline" class="btn btn-secondary btn-sm">Reject optional</button>' +
        '<button type="button" id="consent-accept" class="btn btn-primary btn-sm">Accept all</button>' +
      '</div>';
    acceptBtn = document.getElementById('consent-accept');
    declineBtn = document.getElementById('consent-decline');
    var custBtn = document.getElementById('consent-customize');
    var prefsBox = document.getElementById('v3-consent-prefs');
    var optCheck = document.getElementById('v3-pref-opt');
    if (custBtn && prefsBox) {
      custBtn.addEventListener('click', function () {
        var open = prefsBox.classList.toggle('is-open');
        if (open && acceptBtn) {
          acceptBtn.textContent = 'Save preferences';
          acceptBtn.onclick = function () { setConsent(!!(optCheck && optCheck.checked)); };
        }
      });
    }
  }

  if (banner && !storedConsent) {
    banner.removeAttribute('hidden');
  }

  function setConsent(granted) {
    try { localStorage.setItem('calc_consent', granted ? 'granted' : 'denied'); } catch (e) {}
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: granted ? 'granted' : 'denied',
        ad_user_data: granted ? 'granted' : 'denied',
        ad_personalization: granted ? 'granted' : 'denied',
        analytics_storage: granted ? 'granted' : 'denied'
      });
    }
    if (banner) banner.setAttribute('hidden', '');
  }

  if (acceptBtn) acceptBtn.addEventListener('click', function () { setConsent(true); });
  if (declineBtn) declineBtn.addEventListener('click', function () { setConsent(false); });

  // 4. Blog category filter chips
  var filterBar = document.getElementById('blog-filter-bar') || document.querySelector('.filter-bar');
  if (filterBar) {
    var chips = filterBar.querySelectorAll('.filter-chip, .filter-btn');
    var cards = document.querySelectorAll('[data-blog-cat]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.getAttribute('data-cat');
        chips.forEach(function (c) {
          c.classList.remove('active');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('active');
        chip.setAttribute('aria-pressed', 'true');
        cards.forEach(function (card) {
          if (cat === 'all' || card.getAttribute('data-blog-cat') === cat) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
})();


// Phase 8: Support ?calc=sip|lumpsum|emi|fd|tax deep-linking on homepage
(function () {
  var params = new URLSearchParams(window.location.search);
  var c = params.get('calc');
  if (c) {
    var btn = document.querySelector('#home-calc-widget .calc-tab[data-tab="' + c + '"]');
    if (btn) btn.click();
  }
})();


// Phase 9: Complete 20-Calculator Homepage Platform
(function () {
  var widget = document.getElementById('home-calc-widget');
  if (!widget) return;
  var tabsEl = widget.querySelector('.calc-tabs');
  var aIn = document.getElementById('hc-a');
  var aRange = document.getElementById('hc-a-range');
  var aVal = document.getElementById('hc-a-val');
  var bIn = document.getElementById('hc-b');
  var bRange = document.getElementById('hc-b-range');
  var bVal = document.getElementById('hc-b-val');
  var cIn = document.getElementById('hc-c');
  var cRange = document.getElementById('hc-c-range');
  var cVal = document.getElementById('hc-c-val');
  var resLabel = document.getElementById('hc-res-label');
  var resVal = document.getElementById('hc-res-value');
  var k1Label = document.getElementById('hc-k1-label');
  var k1Val = document.getElementById('hc-k1-val');
  var k2Label = document.getElementById('hc-k2-label');
  var k2Val = document.getElementById('hc-k2-val');
  var barInv = document.getElementById('hc-bar-inv');
  var barRet = document.getElementById('hc-bar-ret');
  var seoBox = document.getElementById('hc-seo-box');

  function fmtINR(n) {
    return '₹' + Math.round(n).toLocaleString('en-IN');
  }

  var EXTRA_CALCS = {
    stepup: {
      name: 'Step-Up SIP',
      a: ['Initial Monthly SIP (₹)', 10000, 500, 100000, 500],
      b: ['Expected Return (% p.a.)', 12, 1, 30, 0.5],
      c: ['Time Period (Years)', 15, 1, 40, 1],
      seo: '<h3>Step-Up SIP Calculator</h3><p>Models a 10% annual top-up on your monthly SIP. Ideal for salaried investors whose income grows yearly. Formula: compounds each year\'s stepped-up monthly SIP at r/12.</p>',
      calc: function (p, r, y) {
        var mr = r / 1200, tot = 0, inv = 0, cur = p;
        for (var yr = 0; yr < y; yr++) {
          for (var m = 0; m < 12; m++) { tot = (tot + cur) * (1 + mr); inv += cur; }
          cur = cur * 1.10;
        }
        return ['Projected Corpus (10% Step-Up)', tot, 'Total Invested', inv, 'Est. Returns', tot - inv];
      }
    },
    ppf: {
      name: 'PPF',
      a: ['Yearly Deposit (₹)', 150000, 500, 150000, 500],
      b: ['PPF Interest Rate (% p.a.)', 7.1, 5, 10, 0.1],
      c: ['Tenure (Years)', 15, 15, 30, 5],
      seo: '<h3>PPF Maturity Calculator</h3><p>Calculates tax-free Public Provident Fund maturity at 7.1% p.a. compounded annually under EEE tax status (max ₹1.5 Lakh/year).</p>',
      calc: function (p, r, y) {
        var tot = 0, rate = r / 100;
        for (var i = 0; i < y; i++) tot = (tot + p) * (1 + rate);
        var inv = p * y;
        return ['PPF Maturity Value', tot, 'Total Deposited', inv, 'Tax-Free Interest', tot - inv];
      }
    },
    epf: {
      name: 'EPF',
      a: ['Monthly Basic + DA (₹)', 40000, 5000, 200000, 1000],
      b: ['EPF Interest Rate (% p.a.)', 8.25, 6, 10, 0.05],
      c: ['Service Years', 20, 1, 40, 1],
      seo: '<h3>EPF Calculator</h3><p>Computes Employee Provident Fund corpus using 12% employee + 3.67% employer EPF contribution at 8.25% p.a. notified by EPFO.</p>',
      calc: function (sal, r, y) {
        var mDep = sal * 0.1567, mr = r / 1200, n = y * 12;
        var tot = mDep * (((Math.pow(1 + mr, n) - 1) / mr) * (1 + mr));
        var inv = mDep * n;
        return ['EPF Retirement Corpus', tot, 'Total Contribution', inv, 'Interest Earned', tot - inv];
      }
    },
    swp: {
      name: 'SWP',
      a: ['Initial Corpus (₹)', 2500000, 100000, 10000000, 50000],
      b: ['Expected Return (% p.a.)', 8, 4, 15, 0.5],
      c: ['Withdrawal Years', 15, 1, 30, 1],
      seo: '<h3>SWP Calculator</h3><p>Estimates remaining mutual fund balance when withdrawing 0.5% of initial corpus monthly for regular retirement income.</p>',
      calc: function (corp, r, y) {
        var w = corp * 0.005, mr = r / 1200, bal = corp;
        for (var m = 0; m < y * 12; m++) bal = Math.max(0, (bal - w) * (1 + mr));
        return ['Final Remaining Balance', bal, 'Monthly Withdrawal', w, 'Total Withdrawn', w * y * 12];
      }
    },
    cagr: {
      name: 'CAGR',
      a: ['Initial Investment (₹)', 100000, 1000, 5000000, 5000],
      b: ['Final Value (₹)', 250000, 1000, 10000000, 5000],
      c: ['Duration (Years)', 5, 1, 30, 1],
      seo: '<h3>CAGR Calculator</h3><p>Computes Compound Annual Growth Rate using (Final / Initial)^(1/n) - 1 to compare investments across different tenures.</p>',
      calc: function (init, fin, y) {
        var cagr = (Math.pow(fin / Math.max(1, init), 1 / y) - 1) * 100;
        return ['CAGR (% p.a.)', cagr, 'Initial Value', init, 'Absolute Gain', fin - init, true];
      }
    },
    ci: {
      name: 'Compound Interest',
      a: ['Principal (₹)', 100000, 1000, 5000000, 5000],
      b: ['Interest Rate (% p.a.)', 8, 1, 25, 0.5],
      c: ['Time Period (Years)', 5, 1, 30, 1],
      seo: '<h3>Compound Interest Calculator</h3><p>Calculates A = P(1 + r)^n with annual compounding to show principal vs. interest growth.</p>',
      calc: function (p, r, y) {
        var tot = p * Math.pow(1 + r / 100, y);
        return ['Total Maturity Amount', tot, 'Principal', p, 'Compound Interest', tot - p];
      }
    },
    si: {
      name: 'Simple Interest',
      a: ['Principal (₹)', 100000, 1000, 5000000, 5000],
      b: ['Interest Rate (% p.a.)', 8, 1, 25, 0.5],
      c: ['Time Period (Years)', 5, 1, 30, 1],
      seo: '<h3>Simple Interest Calculator</h3><p>Calculates SI = (P × R × T) / 100 for short-term loans and flat-rate deposits.</p>',
      calc: function (p, r, y) {
        var si = (p * r * y) / 100;
        return ['Total Amount', p + si, 'Principal', p, 'Simple Interest', si];
      }
    },
    hra: {
      name: 'HRA',
      a: ['Monthly Basic Salary (₹)', 50000, 5000, 300000, 1000],
      b: ['Monthly Rent Paid (₹)', 20000, 2000, 150000, 1000],
      c: ['Metro City (1=Yes, 0=No)', 1, 0, 1, 1],
      seo: '<h3>HRA Exemption Calculator</h3><p>Computes annual House Rent Allowance tax exemption under Old Tax Regime (50% metro / 40% non-metro vs rent minus 10% basic).</p>',
      calc: function (basic, rent, metro) {
        var annB = basic * 12, annR = rent * 12;
        var cap = annB * (metro >= 1 ? 0.5 : 0.4);
        var ex = Math.max(0, Math.min(cap, annR - 0.1 * annB));
        return ['Annual HRA Exemption', ex, 'Annual Basic', annB, 'Annual Rent Paid', annR];
      }
    },
    gratuity: {
      name: 'Gratuity',
      a: ['Last Drawn Basic+DA (₹)', 60000, 5000, 300000, 1000],
      b: ['Days Factor (15)', 15, 15, 15, 1],
      c: ['Years of Service', 10, 5, 40, 1],
      seo: '<h3>Gratuity Calculator</h3><p>Calculates statutory gratuity under the Payment of Gratuity Act: (15 × Last Drawn Salary × Years) / 26.</p>',
      calc: function (sal, d, y) {
        var g = (15 * sal * y) / 26;
        return ['Estimated Gratuity', g, 'Monthly Salary', sal, 'Service Years', y];
      }
    },
    gst: {
      name: 'GST',
      a: ['Net Amount (₹)', 10000, 100, 1000000, 500],
      b: ['GST Slab (%)', 18, 5, 28, 1],
      c: ['Quantity', 1, 1, 100, 1],
      seo: '<h3>GST Calculator India</h3><p>Calculates Goods & Services Tax (5%, 12%, 18%, 28%) and total invoice value.</p>',
      calc: function (amt, rate, qty) {
        var base = amt * qty, tax = base * (rate / 100);
        return ['Total Invoice Value', base + tax, 'Net Amount', base, 'GST Amount', tax];
      }
    },
    nps: {
      name: 'NPS',
      a: ['Monthly NPS Contribution (₹)', 10000, 500, 100000, 500],
      b: ['Expected Return (% p.a.)', 10, 5, 15, 0.5],
      c: ['Years to Age 60', 25, 1, 40, 1],
      seo: '<h3>NPS Calculator</h3><p>Projects National Pension System Tier-1 corpus with 60% tax-free lump sum and 40% annuity allocation at age 60.</p>',
      calc: function (p, r, y) {
        var mr = r / 1200, n = y * 12;
        var tot = p * (((Math.pow(1 + mr, n) - 1) / mr) * (1 + mr));
        return ['Total NPS Corpus', tot, '60% Tax-Free Lump Sum', tot * 0.6, '40% Annuity Corpus', tot * 0.4];
      }
    },
    inflation: {
      name: 'Inflation',
      a: ['Current Cost (₹)', 100000, 1000, 5000000, 5000],
      b: ['Inflation Rate (% p.a.)', 6, 1, 15, 0.5],
      c: ['Years Ahead', 10, 1, 40, 1],
      seo: '<h3>Inflation Calculator India</h3><p>Estimates future cost of goals using Future Cost = Present Cost × (1 + inflation)^years.</p>',
      calc: function (p, r, y) {
        var fut = p * Math.pow(1 + r / 100, y);
        return ['Future Cost', fut, 'Today\'s Cost', p, 'Inflation Impact', fut - p];
      }
    },
    goal: {
      name: 'Goal Planner',
      a: ['Target Corpus (₹)', 5000000, 100000, 50000000, 100000],
      b: ['Expected Return (% p.a.)', 12, 5, 20, 0.5],
      c: ['Time Horizon (Years)', 10, 1, 35, 1],
      seo: '<h3>Financial Goal SIP Planner</h3><p>Calculates the monthly SIP required to reach your target rupee goal.</p>',
      calc: function (target, r, y) {
        var mr = r / 1200, n = y * 12;
        var sip = target / (((Math.pow(1 + mr, n) - 1) / mr) * (1 + mr));
        return ['Required Monthly SIP', sip, 'Target Corpus', target, 'Total SIP Invested', sip * n];
      }
    },
    ssy: {
      name: 'SSY',
      a: ['Yearly SSY Deposit (₹)', 100000, 250, 150000, 500],
      b: ['SSY Interest Rate (% p.a.)', 8.2, 6, 10, 0.1],
      c: ['Maturity (21 Years)', 21, 21, 21, 1],
      seo: '<h3>Sukanya Samriddhi Yojana (SSY) Calculator</h3><p>Calculates 21-year SSY maturity (15 years of deposits + 6 years compounding) at 8.2% p.a.</p>',
      calc: function (p, r, y) {
        var tot = 0, rate = r / 100;
        for (var i = 0; i < 21; i++) tot = (tot + (i < 15 ? p : 0)) * (1 + rate);
        var inv = p * 15;
        return ['SSY Maturity (21 Yrs)', tot, 'Total Deposited (15 Yrs)', inv, 'Tax-Free Interest', tot - inv];
      }
    },
    scss: {
      name: 'SCSS',
      a: ['SCSS Deposit (₹)', 1500000, 1000, 3000000, 10000],
      b: ['SCSS Interest Rate (% p.a.)', 8.2, 6, 10, 0.1],
      c: ['Tenure (Years)', 5, 5, 8, 1],
      seo: '<h3>Senior Citizens Savings Scheme (SCSS) Calculator</h3><p>Calculates quarterly and total interest payout on SCSS deposits up to ₹30 Lakh at 8.2% p.a.</p>',
      calc: function (p, r, y) {
        var q = (p * (r / 100)) / 4;
        var totInt = q * 4 * y;
        return ['Quarterly Interest Payout', q, 'Principal Deposit', p, 'Total Interest (' + y + ' Yrs)', totInt];
      }
    }
  };

  if (tabsEl) {
    Object.keys(EXTRA_CALCS).forEach(function (key) {
      if (!tabsEl.querySelector('[data-tab="' + key + '"]')) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calc-tab';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', 'false');
        btn.setAttribute('data-tab', key);
        btn.textContent = EXTRA_CALCS[key].name;
        tabsEl.appendChild(btn);
      }
    });
  }

  var activeExtra = null;

  function renderExtra() {
    if (!activeExtra || !EXTRA_CALCS[activeExtra]) return;
    var cfg = EXTRA_CALCS[activeExtra];
    var a = parseFloat(aIn.value) || 0;
    var b = parseFloat(bIn.value) || 0;
    var c = parseFloat(cIn.value) || 1;
    if (aVal) aVal.textContent = a.toLocaleString('en-IN');
    if (bVal) bVal.textContent = b.toLocaleString('en-IN');
    if (cVal) cVal.textContent = c.toLocaleString('en-IN');
    var out = cfg.calc(a, b, c);
    if (resLabel) resLabel.textContent = out[0];
    if (resVal) resVal.textContent = out[6] ? out[1].toFixed(2) + '%' : fmtINR(out[1]);
    if (k1Label) k1Label.textContent = out[2];
    if (k1Val) k1Val.textContent = fmtINR(out[3]);
    if (k2Label) k2Label.textContent = out[4];
    if (k2Val) k2Val.textContent = fmtINR(out[5]);
    if (barInv && barRet) {
      var tot = Math.max(1, Math.abs(out[3]) + Math.abs(out[5]));
      barInv.style.width = Math.round((Math.abs(out[3]) / tot) * 100) + '%';
      barRet.style.width = Math.round((Math.abs(out[5]) / tot) * 100) + '%';
    }
  }

  function activateExtra(key) {
    var cfg = EXTRA_CALCS[key];
    activeExtra = key;
    var labels = widget.querySelectorAll('.field label');
    var setups = [
      [aIn, aRange, cfg.a, labels[0]],
      [bIn, bRange, cfg.b, labels[1]],
      [cIn, cRange, cfg.c, labels[2]]
    ];
    setups.forEach(function (s) {
      if (s[3]) s[3].textContent = s[2][0];
      if (s[0]) { s[0].min = s[2][2]; s[0].max = s[2][3]; s[0].step = s[2][4]; s[0].value = s[2][1]; }
      if (s[1]) { s[1].min = s[2][2]; s[1].max = s[2][3]; s[1].step = s[2][4]; s[1].value = s[2][1]; }
    });
    if (seoBox) seoBox.innerHTML = cfg.seo;
    renderExtra();
  }

  widget.addEventListener('click', function (e) {
    var btn = e.target.closest('.calc-tab');
    if (!btn) return;
    var tab = btn.getAttribute('data-tab');
    if (EXTRA_CALCS[tab]) {
      widget.querySelectorAll('.calc-tab').forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activateExtra(tab);
    } else {
      activeExtra = null;
      if (seoBox) seoBox.innerHTML = '<h3>' + btn.textContent + ' Calculator</h3><p>Interactive Indian personal finance calculator with live compounding and tax rules.</p>';
    }
    try { history.replaceState(null, '', '?calc=' + tab + '#home-calc-widget'); } catch (err) {}
  });

  [aIn, aRange, bIn, bRange, cIn, cRange].forEach(function (el) {
    if (el) el.addEventListener('input', function () { if (activeExtra) renderExtra(); });
  });

  var initCalc = new URLSearchParams(window.location.search).get('calc');
  if (initCalc && EXTRA_CALCS[initCalc]) {
    var targetBtn = widget.querySelector('.calc-tab[data-tab="' + initCalc + '"]');
    if (targetBtn) targetBtn.click();
  }
})();


// Phase 10: Unique SEO Explanatory Content for Core 5 Calculators (in addition to 15 EXTRA_CALCS)
(function () {
  var CORE_SEO = {
    sip: '<h3>About the SIP Calculator</h3><p>Estimates the future value of monthly Systematic Investment Plan (SIP) contributions in mutual funds using beginning-of-period compounding: <code>FV = P × [((1 + r/12)^n − 1) / (r/12)] × (1 + r/12)</code>. Useful for long-term wealth goals; returns are market-linked estimates, not guaranteed.</p>',
    lumpsum: '<h3>About the Lumpsum Calculator</h3><p>Calculates the maturity value of a one-time mutual fund or investment deposit using <code>FV = P × (1 + r)^n</code>. Helpful when deploying bonuses or windfalls over 3–15+ year horizons.</p>',
    emi: '<h3>About the Home Loan EMI Calculator</h3><p>Computes fixed monthly loan repayments using <code>EMI = P × r × (1+r)^n / ((1+r)^n − 1)</code>, splitting total outgo into principal and interest.</p>',
    fd: '<h3>About the Fixed Deposit (FD) Calculator</h3><p>Estimates bank or post-office Fixed Deposit maturity value with quarterly compounding, showing principal vs. interest earned (interest is taxable per your slab).</p>',
    tax: '<h3>About the Income Tax Calculator (FY 2026-27)</h3><p>Compares estimated tax liability under the New Tax Regime (default, with ₹75,000 standard deduction and Section 87A rebate) vs. the Old Tax Regime (with Section 80C/80D deductions).</p>'
  };
  var widget = document.getElementById('home-calc-widget');
  var seoBox = document.getElementById('hc-seo-box');
  if (!widget || !seoBox) return;
  function syncCoreSeo(tab) {
    if (CORE_SEO[tab]) seoBox.innerHTML = CORE_SEO[tab];
  }
  widget.addEventListener('click', function (e) {
    var btn = e.target.closest('.calc-tab');
    if (btn) syncCoreSeo(btn.getAttribute('data-tab'));
  });
  var init = new URLSearchParams(window.location.search).get('calc') || 'sip';
  if (CORE_SEO[init]) syncCoreSeo(init);
})();

document.querySelectorAll(".calc-strip-inner").forEach(function(el){ el.addEventListener("wheel", function(e){ if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false }); });
