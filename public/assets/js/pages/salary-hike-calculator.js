/* pages/salary-hike-calculator.js — wires the salary-hike form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var fmt = window.CalculatorshipUI.formatINR;
  window.CalculatorshipUI.init({
    id: 'salary-hike-calculator',
    readInputs: function (form) {
      return {
        ctc: parseFloat(form.elements['ctc'].value),
        hike: parseFloat(form.elements['hike'].value)
      };
    },
    compute: function (v) { return core.salaryHike(v.ctc, v.hike); },
    renderResults: function (out, fmt) {
      return '<div class="stat-row"><span>New CTC</span><strong>' + fmt(out.newCtc) + '</strong></div>' +
             '<div class="stat-row"><span>Hike amount</span><strong>' + fmt(out.hikeAmount) + '</strong></div>' +
             '<div class="stat-row"><span>Monthly CTC after</span><strong>' + fmt(out.monthlyNew) + '</strong></div>' +
             '<div class="stat-row"><span>Increase per month</span><strong>' + fmt(out.monthlyIncrease) + '</strong></div>';
    },
    working: function (v, out) {
      return [
        'Hike amount = ' + fmt(v.ctc) + ' × ' + v.hike + ' ÷ 100 = ' + fmt(out.hikeAmount),
        'New CTC = ' + fmt(v.ctc) + ' + ' + fmt(out.hikeAmount) + ' = ' + fmt(out.newCtc),
        'Monthly CTC before = ' + fmt(v.ctc) + ' ÷ 12 = ' + fmt(out.monthlyNow),
        'Monthly CTC after = ' + fmt(out.newCtc) + ' ÷ 12 = ' + fmt(out.monthlyNew),
        'Increase per month = ' + fmt(out.monthlyIncrease)
      ];
    }
  });
});
