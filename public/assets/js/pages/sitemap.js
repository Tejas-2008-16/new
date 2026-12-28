/* pages/sitemap.js — Live filter and '/' shortcut for the HTML sitemap */
"use strict";

document.addEventListener('DOMContentLoaded', function () {
  var input = document.getElementById('sitemap-filter');
  var countEl = document.getElementById('sitemap-count');
  var emptyEl = document.getElementById('sitemap-empty');
  var cards = document.querySelectorAll('.sitemap-card');
  if (!input || !cards.length) return;

  function applyFilter() {
    var q = input.value.trim().toLowerCase();
    var visible = 0;
    for (var i = 0; i < cards.length; i++) {
      var items = cards[i].querySelectorAll('li');
      var cardVisible = 0;
      for (var j = 0; j < items.length; j++) {
        var link = items[j].querySelector('a');
        var href = link ? (link.getAttribute('href') || '').toLowerCase() : '';
        var match = !q || items[j].textContent.toLowerCase().indexOf(q) !== -1 || href.indexOf(q) !== -1;
        items[j].hidden = !match;
        if (match) {
          visible++;
          cardVisible++;
        }
      }
      cards[i].hidden = cardVisible === 0;
      cards[i].style.display = cardVisible === 0 ? 'none' : '';
    }
    if (countEl) countEl.textContent = visible + ' page' + (visible === 1 ? '' : 's');
    if (emptyEl) {
      emptyEl.hidden = visible > 0;
      emptyEl.textContent = 'No matching pages found.';
    }
  }

  input.addEventListener('input', applyFilter);

  /* Count the pages from the list itself on load, so the number can never
     drift from the links above it. */
  applyFilter();

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input) {
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        input.focus();
      }
    }
  });
});
