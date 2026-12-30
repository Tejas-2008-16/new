/* pages/home.js — the hero working paper on the homepage.
 *
 * paper.js types one calculation onto the sheet; when it finishes, the next
 * calculator takes over. The first thing a visitor sees is therefore what the
 * site does: it writes the sum out, with the numbers in it.
 *
 * The same lines are already in the HTML, so the sheet is readable without
 * JavaScript. With prefers-reduced-motion the script does nothing and the
 * static sheet stays.
 */
'use strict';

document.addEventListener('DOMContentLoaded', function () {
  var paper = window.CalculatorshipPaper;
  var listEl = document.getElementById('paper-lines');
  if (!paper || !listEl) return;

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* older browsers */ }
  if (reduce) return;

  var SHEETS = [
    {
      name: 'EMI Calculator',
      short: 'EMI calculator',
      href: '/emi-calculator',
      caption: 'What the EMI calculator writes under your result.',
      lines: [
        'Loan ₹30,00,000 at 8.5% a year for 20 years',
        'Monthly rate r = 8.5 ÷ 12 ÷ 100 = 0.007083',
        'n = 20 × 12 = 240 months',
        'EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)',
        'EMI = ₹26,035'
      ]
    },
    {
      name: 'SIP Calculator',
      short: 'SIP calculator',
      href: '/sip-calculator',
      caption: 'What the SIP calculator writes under your result.',
      lines: [
        '₹10,000 invested at the start of every month for 10 years at 12% a year',
        'Monthly rate r = 12 ÷ 12 ÷ 100 = 0.01, n = 120 months',
        'FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r)',
        'Invested = ₹10,000 × 120 = ₹12,00,000',
        'Total value = ₹23,23,391'
      ]
    },
    {
      name: 'FD Calculator',
      short: 'FD calculator',
      href: '/fd-calculator',
      caption: 'What the FD calculator writes under your result.',
      lines: [
        'Deposit ₹1,00,000 at 7% for 5 years, compounded quarterly',
        'Rate per quarter = 7 ÷ 4 = 1.7500%, quarters = 20',
        'A = ₹1,00,000 × (1 + 0.01750)^20',
        'Interest = ₹41,478',
        'Maturity value = ₹1,41,478'
      ]
    },
    {
      name: 'Percentage Calculator',
      short: 'percentage calculator',
      href: '/percentage-calculator',
      caption: 'What the percentage calculator writes under your result.',
      lines: [
        'Find 15% of 2,000',
        '(15 ÷ 100) × 2,000 = 300',
        'Answer: 300'
      ]
    },
    {
      name: 'Income Tax Calculator',
      short: 'income tax calculator',
      href: '/income-tax-calculator',
      caption: 'What the income tax calculator writes under your result.',
      lines: [
        'Income ₹15,00,000, new regime',
        'Taxable = ₹15,00,000 − ₹75,000 standard deduction = ₹14,25,000',
        'Slab tax = ₹93,750',
        'Cess 4% = ₹3,750',
        'Total tax = ₹97,500'
      ]
    },
    {
      name: 'BMI Calculator',
      short: 'BMI calculator',
      href: '/bmi-calculator',
      caption: 'What the BMI calculator writes under your result.',
      lines: [
        'Height 170 cm = 1.70 m, weight 65 kg',
        'BMI = 65 ÷ (1.70 × 1.70)',
        'BMI = 65 ÷ 2.89 = 22.5',
        'Category: Normal weight',
        'BMI = 22.5'
      ]
    }
  ];

  var nameEl = document.getElementById('hero-paper-name');
  var captionEl = document.getElementById('hero-paper-caption');
  var next = 0;

  function show() {
    var sheet = SHEETS[next % SHEETS.length];
    if (nameEl) nameEl.textContent = sheet.name;
    if (captionEl) {
      captionEl.innerHTML = sheet.caption + ' <a href="' + sheet.href + '">Open the ' +
        sheet.short + ' &rarr;</a>';
    }
    paper.play(sheet.lines, function () {
      next++;
      window.setTimeout(show, 2800);
    });
  }

  show();
});
