/* paper.js — the animated "working paper".
   A calculator hands over an array of lines (the formula, then the numbers
   put into it). This writes them onto the paper one at a time: a line slides
   in, its text is typed out, then the next line. The last line is the answer
   and gets underlined.
   If the reader has asked for reduced motion, every line is shown at once. */
(function (root) {
  'use strict';

  var reduce = false;
  try { reduce = root.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* older browsers */ }

  var TYPE_MS = 9;          // milliseconds per character while typing
  var LINE_GAP_MS = 160;    // pause between one line finishing and the next starting
  var DEBOUNCE_MS = 320;    // wait this long after the last keystroke before replaying

  var listEl = null;
  var replayBtn = null;
  var lastLines = [];
  var runId = 0;            // bumps on every play() so an old animation stops
  var debounceTimer = null;
  var typeTimer = null;

  /* Build one line: the step number on the left, the text on the right. */
  function buildLine(index) {
    var li = document.createElement('li');
    li.className = 'paper-line';

    var num = document.createElement('span');
    num.className = 'paper-step';
    num.textContent = String(index + 1);

    var text = document.createElement('span');
    text.className = 'paper-text';

    li.appendChild(num);
    li.appendChild(text);
    return { li: li, text: text };
  }

  /* Play a fresh animation for the given lines. */
  function play(lines) {
    if (!listEl) return;
    runId++;
    var id = runId;
    if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
    listEl.innerHTML = '';
    if (replayBtn) replayBtn.hidden = true;
    lastLines = lines || [];

    /* Reduced motion: no typing, no slide — just the finished sheet. */
    if (reduce) {
      lastLines.forEach(function (line, i) {
        var b = buildLine(i);
        b.text.textContent = line;
        b.li.classList.add('is-shown', 'is-done');
        listEl.appendChild(b.li);
      });
      return;
    }

    var i = 0;
    function nextLine() {
      if (id !== runId) return;                 // a newer run took over
      if (i >= lastLines.length) {
        if (replayBtn) replayBtn.hidden = false;
        return;
      }
      var line = lastLines[i];
      var b = buildLine(i);
      listEl.appendChild(b.li);

      /* Read the layout once, then add the class: the line still slides in
         (the browser sees the change between two style calculations) and the
         text is never left invisible if animation frames are paused. */
      void b.li.offsetWidth;
      b.li.classList.add('is-shown');

      var chars = 0;
      typeTimer = setInterval(function () {
        if (id !== runId) { clearInterval(typeTimer); return; }
        chars++;
        b.text.textContent = line.slice(0, chars);
        if (chars >= line.length) {
          clearInterval(typeTimer);
          typeTimer = null;
          b.li.classList.add('is-done');
          i++;
          setTimeout(nextLine, LINE_GAP_MS);
        }
      }, TYPE_MS);
    }
    nextLine();
  }

  /* Called on every input change: wait for typing to settle, then replay. */
  function update(lines) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () { play(lines); }, DEBOUNCE_MS);
  }

  function init() {
    listEl = document.getElementById('paper-lines');
    replayBtn = document.getElementById('paper-replay');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () { play(lastLines); });
    }

    /* The home page's sample sheet has data-autoplay: its lines are already
       in the HTML, so read them back and type them once on arrival. */
    if (listEl && listEl.hasAttribute('data-autoplay')) {
      var lines = [];
      var items = listEl.querySelectorAll('.paper-text');
      for (var i = 0; i < items.length; i++) lines.push(items[i].textContent.trim());
      if (lines.length) setTimeout(function () { play(lines); }, 260);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  root.CalculatorshipPaper = { play: play, update: update };
}(window));
