/* ==========================================================================
   main.js — shared page behaviour, loaded on every page.

   Five small jobs, all of them about the page chrome rather than a calculator:
     1. the mobile menu (open / close / Escape / aria-current on the current link)
     2. a shadow on the sticky header once the page is scrolled
     3. the scroll-reveal animation for .reveal elements
     4. window.CalculatorshipMotion.countUp — the number count-up helper
     5. the copy-email button, the calculator strip centring and the hub filter

   Nothing here does calculator maths — that is calc-core.js.
   ========================================================================== */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  /* ---- 1. Mobile menu --------------------------------------------------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('nav-wrap');
  if (toggle && nav) {
    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    }
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
      document.body.classList.toggle('nav-open', !expanded);
      if (!expanded) {
        var firstLink = nav.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
    var links = nav.querySelectorAll('a');
    var currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', closeMenu);
      var href = links[i].getAttribute('href');
      if (href && (href === currentPath || (href === '/' && currentPath === '/index.html'))) {
        links[i].setAttribute('aria-current', 'page');
      }
    }
  }

  /* ---- 2. Sticky header: add a shadow once the page has scrolled -------- */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  /* ---- 3. Scroll reveal: fade .reveal elements in as they come into view -- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add('is-visible');
          io.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.15 });
    for (var k = 0; k < reveals.length; k++) io.observe(reveals[k]);
  } else {
    for (var m = 0; m < reveals.length; m++) reveals[m].classList.add('is-visible');
  }

});

/* ---- 4. Count-up: animate a number from 0 to its final value -----------
   Used by result cards. Skips the animation if the reader prefers reduced
   motion, or if the browser has no requestAnimationFrame. */
window.CalculatorshipMotion = {
  countUp: function (el, target, fmt) {
    if (!el || !Number.isFinite(target)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = fmt(target);
      return;
    }
    var start = performance.now();
    var duration = 350;
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(target * eased);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(step);
  }
};


/* ---- 5a. Copy-email button (contact page) ------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  var copyEmailBtn = document.getElementById('doc-copy-email');
  if (copyEmailBtn && navigator.clipboard) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.getAttribute('data-email') || '';
      if (!email) return;
      navigator.clipboard.writeText(email).then(function () {
        copyEmailBtn.textContent = 'Copied';
        setTimeout(function () { copyEmailBtn.textContent = 'Copy email'; }, 2000);
      });
    });
  }
});

/* ---- 5b. Centre the active link in the horizontal calculator strip ----- */
document.addEventListener('DOMContentLoaded', function () {
  var strip = document.querySelector('.calc-strip');
  var activeChip = strip ? strip.querySelector('.calc-strip-link.is-active') : null;
  if (strip && activeChip) {
    var left = activeChip.offsetLeft - (strip.clientWidth / 2) + (activeChip.offsetWidth / 2);
    strip.scrollLeft = Math.max(0, left);
  }

  /* ---- 5c. Category filter buttons on the calculators hub -------------- */
  var hubFilters = document.querySelector('.hub-filters');
  var hubGrids = document.querySelectorAll('.hub-grid, .grid');
  if (hubFilters && hubGrids.length) {
    hubFilters.addEventListener('click', function (e) {
      var btn = e.target.closest('.hub-filter-btn');
      if (!btn) return;
      var filter = btn.getAttribute('data-filter') || 'all';
      var buttons = hubFilters.querySelectorAll('.hub-filter-btn');
      for (var b = 0; b < buttons.length; b++) {
        var active = buttons[b] === btn;
        buttons[b].classList.toggle('is-active', active);
        buttons[b].setAttribute('aria-pressed', String(active));
      }
      for (var g = 0; g < hubGrids.length; g++) {
        var gridEl = hubGrids[g];
        var cards = gridEl.querySelectorAll('.hub-card');
        if (!cards.length) continue;
        var visibleCount = 0;
        for (var c = 0; c < cards.length; c++) {
          var match = filter === 'all' || cards[c].getAttribute('data-category') === filter;
          cards[c].hidden = !match;
          if (match) visibleCount++;
        }
        gridEl.hidden = visibleCount === 0;
        var prev = gridEl.previousElementSibling;
        if (prev && prev.tagName === 'H2') {
          prev.hidden = visibleCount === 0;
        }
      }
    });
  }
});

/* Hide empty category headings on calculators hub when filtering */
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.hub-filter-btn');
  if (!btn) return;
  var filter = btn.getAttribute('data-filter');
  var headings = document.querySelectorAll('main h2');
  Array.prototype.forEach.call(headings, function (h2) {
    var next = h2.nextElementSibling;
    if (!next || !next.classList.contains('grid')) return;
    if (filter === 'all') {
      h2.style.display = '';
      next.style.display = '';
      return;
    }
    var hasVisible = next.querySelector('.hub-card[data-category="' + filter + '"]');
    h2.style.display = hasVisible ? '' : 'none';
    next.style.display = hasVisible ? '' : 'none';
  });
});

/* ---- 6. Page transitions -------------------------------------------------
   Fade the page out, then follow the link. Skipped for new-tab clicks,
   in-page anchors, downloads and external links, and for readers who asked
   for reduced motion. On a back/forward navigation (bfcache) the leaving
   class is removed again so the page is not left invisible. */
(function () {
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  window.addEventListener('pageshow', function () {
    document.body.classList.remove('is-leaving');
  });

  if (reduce) return;

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;
    if (a.hostname && a.hostname !== window.location.hostname) return;

    e.preventDefault();
    document.body.classList.add('is-leaving');
    window.setTimeout(function () { window.location.href = a.href; }, 160);
  });
}());

/* ---- 7. Calculator finder in the header ----------------------------------
   Reads the data-name on each link in the Calculators dropdown, then turns
   the header search box into a jump-to: type "PPF", press Enter, land on the
   PPF calculator. No match goes to the calculators page. */
(function () {
  var form = document.getElementById('header-find');
  if (!form) return;
  var input = form.querySelector('input');
  var links = document.querySelectorAll('.nav-dropdown-menu a[data-name]');
  var items = [];
  for (var i = 0; i < links.length; i++) {
    items.push({ name: links[i].getAttribute('data-name').toLowerCase(), url: links[i].getAttribute('href') });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = (input.value || '').trim().toLowerCase();
    if (!q) { window.location.href = '/calculators'; return; }
    for (var j = 0; j < items.length; j++) {
      if (items[j].name.indexOf(q) !== -1) { window.location.href = items[j].url; return; }
    }
    window.location.href = '/calculators';
  });
}());
