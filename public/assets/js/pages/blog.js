'use strict';

(function () {
  var searchInput = document.getElementById('blog-search');
  var clearBtn = document.getElementById('blog-search-clear');
  var grid = document.getElementById('blog-grid');
  var countEl = document.getElementById('blog-count');
  var emptyEl = document.getElementById('blog-empty');

  if (!grid || !searchInput) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.blog-card'));
  var total = cards.length;

  function getSearchText(card) {
    var titleEl = card.querySelector('.blog-card-title');
    var summaryEl = card.querySelector('.blog-card-summary');
    var tagEl = card.querySelector('.blog-tag');
    return [
      card.getAttribute('data-title') || '',
      card.getAttribute('data-summary') || '',
      card.getAttribute('data-category') || '',
      titleEl ? titleEl.textContent : '',
      summaryEl ? summaryEl.textContent : '',
      tagEl ? tagEl.textContent : ''
    ].join(' ').toLowerCase();
  }

  var index = cards.map(function (card) {
    return { card: card, text: getSearchText(card) };
  });

  function update() {
    var raw = searchInput.value;
    var q = raw.trim().toLowerCase();
    var terms = q ? q.split(/\s+/) : [];
    var visible = 0;

    index.forEach(function (item) {
      var matches = terms.every(function (term) {
        return item.text.indexOf(term) !== -1;
      });
      item.card.hidden = !matches;
      item.card.style.display = matches ? '' : 'none';
      if (matches) visible += 1;
    });

    if (clearBtn) {
      clearBtn.hidden = !raw.length;
    }

    if (countEl) {
      if (!q) {
        countEl.textContent = total + (total === 1 ? ' article' : ' articles');
      } else {
        countEl.textContent = visible + ' of ' + total + (total === 1 ? ' article' : ' articles');
      }
    }

    if (emptyEl) {
      emptyEl.hidden = visible > 0;
      emptyEl.style.display = visible > 0 ? 'none' : '';
    }
  }

  searchInput.addEventListener('input', update);
  searchInput.addEventListener('search', update);
  searchInput.addEventListener('keyup', update);

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      searchInput.value = '';
      update();
      searchInput.focus();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== searchInput && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput && searchInput.value) {
      searchInput.value = '';
      update();
    }
  });

  update();
})();
