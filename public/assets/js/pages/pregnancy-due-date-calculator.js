/* pages/pregnancy-due-date-calculator.js — wires the due-date form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
                'August', 'September', 'October', 'November', 'December'];

  /* "8 August 2027" — written out, the way a paper would say it. */
  function longDate(d) {
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  window.CalculatorshipUI.init({
    id: 'pregnancy-due-date-calculator',
    readInputs: function (form) {
      return {
        lmp: form.elements['lmp'].value,
        cycle: parseFloat(form.elements['cycle'].value) || 28
      };
    },
    compute: function (v) { return core.pregnancyDueDate(v.lmp, v.cycle); },
    renderResults: function (out) {
      var rows = '<div class="stat-row"><span>Due date</span><strong>' + longDate(out.dueDate) + '</strong></div>';
      if (out.weeksPregnant > 0) {
        rows += '<div class="stat-row"><span>Weeks pregnant today</span><strong>' + out.weeksPregnant + ' weeks ' + out.daysPregnant + ' days</strong></div>' +
                '<div class="stat-row"><span>Stage</span><strong>' + out.trimester + '</strong></div>';
      }
      rows += '<div class="stat-row"><span>Days to go</span><strong>' + out.daysLeft + ' days</strong></div>';
      return rows;
    },
    working: function (v, out) {
      var lmp = new Date(v.lmp + 'T00:00:00');
      var adjust = v.cycle - 28;
      return [
        "Naegele's rule: due date = first day of the last period + 280 days",
        'Last period: ' + longDate(lmp) + ' → + 280 days',
        'Cycle adjustment: ' + v.cycle + ' − 28 = ' + adjust + ' days',
        'Due date = ' + longDate(out.dueDate),
        'Conception is estimated around ' + longDate(out.conception)
      ];
    }
  });
});
