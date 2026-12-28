/* pages/loan-prepayment-calculator.js — wires the prepayment form to calc-core and the paper. */
document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var fmt = window.CalculatorshipUI.formatINR;
  window.CalculatorshipUI.init({
    id: 'loan-prepayment-calculator',
    readInputs: function (form) {
      return {
        principal: parseFloat(form.elements['principal'].value),
        rate: parseFloat(form.elements['rate'].value),
        years: parseFloat(form.elements['years'].value),
        extra: parseFloat(form.elements['extra'].value) || 0
      };
    },
    compute: function (v) { return core.loanPrepayment(v.principal, v.rate, v.years, v.extra); },
    renderResults: function (out, fmt) {
      return '<div class="stat-row"><span>Interest saved</span><strong>' + fmt(out.interestSaved) + '</strong></div>' +
             '<div class="stat-row"><span>Loan clears in</span><strong>' + out.newMonths + ' months</strong></div>' +
             '<div class="stat-row"><span>Months saved</span><strong>' + out.monthsSaved + '</strong></div>' +
             '<div class="stat-row"><span>New total interest</span><strong>' + fmt(out.newInterest) + '</strong></div>';
    },
    working: function (v, out) {
      var r = v.rate / 12 / 100;
      return [
        'EMI on ' + fmt(v.principal) + ' at ' + v.rate + '% for ' + Math.round(v.years * 12) + ' months = ' + fmt(out.emi),
        'Monthly payment with the extra = ' + fmt(out.emi) + ' + ' + fmt(v.extra) + ' = ' + fmt(out.emi + v.extra),
        'Each month: interest = balance × ' + r.toFixed(6) + ', then the balance falls by payment − interest',
        'The loan clears in ' + out.newMonths + ' months instead of ' + Math.round(v.years * 12) + ' — ' + out.monthsSaved + ' months earlier',
        'Interest paid = ' + fmt(out.newInterest) + ' against ' + fmt(out.baseInterest),
        'Interest saved = ' + fmt(out.interestSaved)
      ];
    }
  });
});
