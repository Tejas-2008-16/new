/* Lightweight site interactions: nav drawer, scroll progress, back-to-top, slider fill */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const navWrap = document.getElementById('nav-wrap');
  if (!toggle || !navWrap) return;

  const setOpen = (open) => {
    navWrap.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initScrollUI() {
  const progress = document.getElementById('reading-progress');
  const backToTop = document.getElementById('back-to-top');
  let ticking = false;

  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    if (progress && maxScroll > 0) {
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      progress.style.width = `${pct.toFixed(2)}%`;
    }
    if (backToTop) {
      backToTop.hidden = window.scrollY < 320;
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  update();
}

function updateSliderFill(el) {
  const min = parseFloat(el.min) || 0;
  const max = parseFloat(el.max) || 100;
  const val = parseFloat(el.value) || 0;
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  el.style.setProperty('--fill', `${pct}%`);
}

function initSliders() {
  document.querySelectorAll('input[type="range"]').forEach(updateSliderFill);
  document.addEventListener('input', (e) => {
    if (e.target instanceof HTMLInputElement && e.target.type === 'range') {
      updateSliderFill(e.target);
    }
  });
}

initNav();
initScrollUI();
initSliders();

(function initArticleEditorialLayout() {
  var main = document.getElementById('main-content');
  var article = main ? main.querySelector(':scope > article.content-section') : null;
  if (!main || !article) return;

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
})();
