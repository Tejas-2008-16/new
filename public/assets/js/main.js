/* main.js — Accessible navigation, sticky header shadow, scroll reveal & count-up helper */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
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

  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
  }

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

document.addEventListener('DOMContentLoaded', function () {
  var strip = document.querySelector('.calc-strip');
  var activeChip = strip ? strip.querySelector('.calc-strip-link.is-active') : null;
  if (strip && activeChip) {
    var left = activeChip.offsetLeft - (strip.clientWidth / 2) + (activeChip.offsetWidth / 2);
    strip.scrollLeft = Math.max(0, left);
  }

  var main = document.getElementById('main-content');
  var article = main ? main.querySelector(':scope > article.content-section') : null;
  if (main && article) {
    var headings = article.querySelectorAll('h2');
    var tocItems = [];
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      if (!h.id) {
        h.id = 'sec-' + (i + 1) + '-' + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
      }
      tocItems.push({ id: h.id, text: h.textContent.trim() });
    }

    var grid = document.createElement('div');
    grid.className = 'article-editorial-grid';

    var rightAside = document.createElement('aside');
    rightAside.className = 'article-rail-right';
    rightAside.setAttribute('aria-label', 'Table of Contents and Related Calculators');

    var railHtml = '';
    if (tocItems.length) {
      railHtml += '<div class="article-rail-box"><p class="article-toc-title">On this page</p><ul class="article-toc-list">' +
        tocItems.map(function (item) {
          return '<li><a href="#' + item.id + '">' + item.text + '</a></li>';
        }).join('') + '</ul></div>';

      var mobileToc = document.createElement('details');
      mobileToc.className = 'article-toc-mobile';
      mobileToc.innerHTML = '<summary>On this page</summary><ul>' +
        tocItems.map(function (item) {
          return '<li><a href="#' + item.id + '">' + item.text + '</a></li>';
        }).join('') + '</ul>';
      main.insertBefore(mobileToc, article);
    }

    railHtml += '<div class="article-rail-box"><h3>Related Calculators</h3><ul class="article-rail-links">' +
      '<li><a href="/percentage-calculator">Percentage Calculator</a></li>' +
      '<li><a href="/gst-calculator">GST Calculator</a></li>' +
      '<li><a href="/">SIP Calculator</a></li>' +
      '<li><a href="/income-tax-calculator">Income Tax Calculator</a></li>' +
      '<li><a href="/calculators">All Calculators</a></li>' +
      '</ul></div>';

    rightAside.innerHTML = railHtml;

    main.insertBefore(grid, article);
    grid.appendChild(article);
    grid.appendChild(rightAside);

    if (tocItems.length && 'IntersectionObserver' in window) {
      var tocLinks = rightAside.querySelectorAll('.article-toc-list a');
      var observer = new IntersectionObserver(function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            var activeId = entries[j].target.id;
            for (var k = 0; k < tocLinks.length; k++) {
              tocLinks[k].classList.toggle('is-active', tocLinks[k].getAttribute('href') === '#' + activeId);
            }
          }
        }
      }, { rootMargin: '-80px 0px -70% 0px' });
      for (var m = 0; m < headings.length; m++) observer.observe(headings[m]);
    }
  }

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
