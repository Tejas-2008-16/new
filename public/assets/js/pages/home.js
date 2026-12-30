/* pages/home.js — the hero working paper on the homepage.
 *
 * paper.js writes the Calculatorship "ad" onto the sheet — the name, what the
 * site is, and who built it — then waits a few seconds and writes it again.
 * The same lines are in the HTML, so the sheet reads fine without JavaScript,
 * and prefers-reduced-motion leaves the static sheet as it is.
 */
'use strict';

document.addEventListener('DOMContentLoaded', function () {
  var paper = window.CalculatorshipPaper;
  var listEl = document.getElementById('paper-lines');
  if (!paper || !listEl) return;

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* older browsers */ }
  if (reduce) return;

  var LINES = [
    'Calculatorship',
    '27 free calculators for India',
    'EMI · SIP · FD · PPF · tax · age · BMI',
    'Every answer written out, step by step',
    'Built by Tejas Waghmare'
  ];

  var PAUSE_MS = 4500;

  function play() {
    paper.play(LINES, function () {
      window.setTimeout(play, PAUSE_MS);
    });
  }

  play();
});
