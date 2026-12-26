/* Calculatorship calculator engine.
   One file drives every calculator: each page declares data-calc="<slug>",
   the engine reads its inputs, computes, and rewrites the result panel and
   the "show the working" steps. No dependencies. */
(function () {
  "use strict";

  var inr0 = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
  var inr2 = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var num0 = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
  var num2 = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function rs(n) { return "\u20B9" + inr0.format(Math.round(n)); }
  function rs2(n) { return "\u20B9" + inr2.format(n); }
  function n0(n) { return num0.format(Math.round(n)); }
  function n2(n) { return num2.format(n).replace(/\.00$/, ""); }

  function pct(n) {
    return (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "") + "%";
  }

  function yrMo(m) {
    var y = Math.floor(m / 12), mo = m % 12;
    var out = [];
    if (y) out.push(y + (y === 1 ? " year" : " years"));
    if (mo) out.push(mo + (mo === 1 ? " month" : " months"));
    return out.length ? out.join(" ") : "0 months";
  }

  /* Income tax for the new regime, FY 2026-27 — used by the hike calculator. */
  function taxNew(income) {
    var taxable = Math.max(0, income - 75000);
    var slabs = [[400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15],
                 [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]];
    var tax = 0, prev = 0;
    for (var i = 0; i < slabs.length; i++) {
      var cap = slabs[i][0], rate = slabs[i][1];
      if (taxable > prev) { tax += (Math.min(taxable, cap) - prev) * rate; prev = cap; }
    }
    if (taxable <= 1200000) tax = 0;
    else if (tax > taxable - 1200000) tax = taxable - 1200000;
    var cess = tax * 0.04;
    return { taxable: taxable, slab: tax, cess: cess, total: tax + cess };
  }

  /* Annual in-hand from a CTC, using the same assumptions as the page copy. */
  function inHandMonthly(ctc) {
    var t = taxNew(ctc);
    return (ctc - t.total - 21600 - 2400) / 12;
  }

  /* ------------------------------------------------------------------ */
  /* compute(v)  -> { rows:[[label, value, cls]], note, working:[html] } */
  /* ------------------------------------------------------------------ */

  var CALCS = {

    /* 1. Reverse EMI ---------------------------------------------------- */
    "reverse-emi-calculator": {
      compute: function (v) {
        var r = v.rate / 12 / 100;
        var n = Math.round(v.years * 12);
        var f = Math.pow(1 + r, n);
        var p = v.emi * (f - 1) / (r * f);
        var total = v.emi * n;
        return {
          rows: [
            ["Loan this EMI supports", rs(p), "big"],
            ["Total paid over the tenure", rs(total), ""],
            ["Interest in that total", rs(total - p), ""]
          ],
          note: "Assumes a fixed rate and equal monthly instalments on a reducing balance. Lender fees, " +
                "insurance and stamp duty are excluded.",
          working: [
            "Monthly rate r = " + pct(v.rate) + " \u00F7 12 \u00F7 100 = " + r.toFixed(6),
            "Tenure n = " + v.years + " \u00D7 12 = " + n + " months",
            "P = EMI \u00D7 [(1 + r)<sup>n</sup> \u2212 1] \u00F7 [r \u00D7 (1 + r)<sup>n</sup>]",
            "P = " + rs(v.emi) + " \u00D7 " + (f - 1).toFixed(4) + " \u00F7 " + (r * f).toFixed(6) +
              " = <strong>" + rs(p) + "</strong>",
            "Total paid = " + rs(v.emi) + " \u00D7 " + n + " = " + rs(total),
            "Interest = " + rs(total) + " \u2212 " + rs(p) + " = <strong>" + rs(total - p) + "</strong>"
          ]
        };
      }
    },

    /* 2. Loan prepayment ------------------------------------------------ */
    "loan-prepayment-calculator": {
      compute: function (v) {
        var r = v.rate / 12 / 100;
        var n = Math.round(v.years * 12);
        var f = Math.pow(1 + r, n);
        var emi = v.principal * r * f / (f - 1);
        var baseInterest = emi * n - v.principal;

        var pay = emi + v.extra;
        var bal = v.principal, months = 0, interest = 0;
        while (bal > 0.5 && months < n + 1) {
          var i = bal * r;
          interest += i;
          bal = bal + i - pay;
          months++;
        }
        var saved = Math.max(0, baseInterest - interest);
        return {
          rows: [
            ["Loan clears in", yrMo(months), ""],
            ["Interest saved", rs(saved), "big"],
            ["Months saved", String(n - months), ""],
            ["Interest with the extra", rs(interest), ""],
            ["Monthly payment", rs(pay), ""]
          ],
          note: "Assumes the extra is paid every month from the first, and a fixed rate. Any prepayment " +
                "penalty is ignored.",
          working: [
            "EMI = " + rs(emi) + " on " + rs(v.principal) + " at " + pct(v.rate) + " for " + n + " months",
            "Monthly payment with the extra = " + rs(emi) + " + " + rs(v.extra) + " = <strong>" + rs(pay) + "</strong>",
            "Each month: interest = balance \u00D7 " + r.toFixed(6) + ", then the balance falls by " +
              rs(pay) + " \u2212 interest",
            "The loan clears in " + months + " months instead of " + n + " \u2014 " + (n - months) +
              " months earlier",
            "Interest paid = " + rs(interest) + " against " + rs(baseInterest),
            "Interest saved = <strong>" + rs(saved) + "</strong>"
          ]
        };
      }
    },

    /* 3. SIP goal ------------------------------------------------------- */
    "sip-goal-calculator": {
      compute: function (v) {
        var r = v.rate / 12 / 100;
        var n = Math.round(v.years * 12);
        var factor = ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
        var sip = v.target / factor;
        var invested = sip * n;
        return {
          rows: [
            ["Monthly SIP needed", rs(sip), "big"],
            ["Total invested", rs(invested), ""],
            ["Growth to reach the target", rs(v.target - invested), ""]
          ],
          note: "Estimate only. The rate is an assumption; a real fund's return varies every year. Expense " +
                "ratio, exit load and tax are excluded.",
          working: [
            "Monthly rate r = " + pct(v.rate) + " \u00F7 12 \u00F7 100 = " + r.toFixed(6),
            "Months n = " + v.years + " \u00D7 12 = " + n,
            "Factor = [((1 + r)<sup>n</sup> \u2212 1) \u00F7 r] \u00D7 (1 + r) = " + factor.toFixed(2),
            "Monthly SIP = " + rs(v.target) + " \u00F7 " + factor.toFixed(2) + " = <strong>" + rs(sip) + "</strong>",
            "Total invested = " + rs(sip) + " \u00D7 " + n + " = " + rs(invested),
            "Growth = " + rs(v.target) + " \u2212 " + rs(invested) + " = <strong>" + rs(v.target - invested) + "</strong>"
          ]
        };
      }
    },

    /* 4. Step-up SIP ---------------------------------------------------- */
    "step-up-sip-calculator": {
      compute: function (v) {
        function run(step) {
          var r = v.rate / 12 / 100, months = Math.round(v.years * 12);
          var invested = 0, corpus = 0, monthly = v.amount;
          for (var m = 1; m <= months; m++) {
            if (m > 1 && (m - 1) % 12 === 0 && step > 0) monthly *= (1 + step / 100);
            invested += monthly;
            corpus = (corpus + monthly) * (1 + r);
          }
          return { invested: invested, corpus: corpus };
        }
        var up = run(v.stepup), flat = run(0);
        return {
          rows: [
            ["Value at the end", rs(up.corpus), "big"],
            ["Total invested", rs(up.invested), ""],
            ["Estimated returns", rs(up.corpus - up.invested), ""],
            ["Without the step-up", rs(flat.corpus), ""]
          ],
          note: "Estimate only, not a promise. The rate is an assumption and the step-up is a plan you can " +
                "change. Expense ratio, exit load and tax are excluded.",
          working: [
            "Monthly rate r = " + pct(v.rate) + " \u00F7 12 \u00F7 100 = " + (v.rate / 1200).toFixed(6),
            "The instalment rises " + pct(v.stepup) + " at the start of each 12-month block, so each year " +
              "has a different payment",
            "Total invested = " + rs(up.invested) + " over " + Math.round(v.years * 12) + " months",
            "Value at the end = <strong>" + rs(up.corpus) + "</strong>",
            "The same starting SIP with no step-up would reach " + rs(flat.corpus)
          ]
        };
      }
    },

    /* 5. Lumpsum vs SIP ------------------------------------------------- */
    "lumpsum-vs-sip-calculator": {
      compute: function (v) {
        var lump = v.amount * Math.pow(1 + v.rate / 100, v.years);
        var r = v.rate / 12 / 100;
        var n = Math.round(v.years * 12);
        var monthly = v.amount / n;
        var sipVal = 0;
        for (var i = 0; i < n; i++) sipVal = (sipVal + monthly) * (1 + r);
        var diff = lump - sipVal;
        return {
          rows: [
            ["Lumpsum, invested today", rs(lump), ""],
            ["Same amount as a monthly SIP", rs(sipVal), ""],
            ["Lumpsum is ahead by", rs(diff), "big"]
          ],
          note: "Both sides use the same total amount and the same assumed rate. This compares the arithmetic " +
                "of two timings — it cannot predict what the market will do.",
          working: [
            "Lumpsum: " + rs(v.amount) + " \u00D7 (1 + " + (v.rate / 100).toFixed(2) + ")<sup>" + v.years +
              "</sup> = <strong>" + rs(lump) + "</strong>",
            "SIP: " + rs(v.amount) + " \u00F7 " + n + " months = " + rs(monthly) + " a month",
            "SIP value = " + rs(monthly) + " \u00D7 [((1 + " + r.toFixed(6) + ")<sup>" + n +
              "</sup> \u2212 1) \u00F7 " + r.toFixed(6) + "] \u00D7 (1 + " + r.toFixed(6) + ") = <strong>" +
              rs(sipVal) + "</strong>",
            "Difference = " + rs(lump) + " \u2212 " + rs(sipVal) + " = <strong>" + rs(diff) + "</strong>",
            "Same rate, same total amount \u2014 the only difference is when the money goes in"
          ]
        };
      }
    },

    /* 6. Salary hike ----------------------------------------------------- */
    "salary-hike-calculator": {
      compute: function (v) {
        var newCtc = v.ctc * (1 + v.hike / 100);
        var t = taxNew(newCtc);
        var oldM = inHandMonthly(v.ctc);
        var newM = inHandMonthly(newCtc);
        return {
          rows: [
            ["New CTC", rs(newCtc), "big"],
            ["New monthly in-hand", rs(newM), ""],
            ["Before the hike", rs(oldM), ""],
            ["Increase per month", rs(newM - oldM), ""]
          ],
          note: "New tax regime for both years, employee PF \u20B921,600 a year and professional tax \u20B92,400 " +
                "a year. Actual in-hand depends on your employer's salary structure.",
          working: [
            "New CTC = " + rs(v.ctc) + " \u00D7 " + (1 + v.hike / 100).toFixed(3) + " = <strong>" + rs(newCtc) + "</strong>",
            "Taxable = " + rs(newCtc) + " \u2212 " + rs(75000) + " standard deduction = " + rs(t.taxable),
            "Slab tax = " + rs(t.slab) + "   \u00B7   cess 4% = " + rs(t.cess) + "   \u00B7   total tax = " + rs(t.total),
            "In-hand = " + rs(newCtc) + " \u2212 " + rs(t.total) + " tax \u2212 " + rs(21600) + " PF \u2212 " +
              rs(2400) + " professional tax = " + rs(newCtc - t.total - 24000) + " a year",
            "Monthly = " + rs(newM) + "  (was " + rs(oldM) + ")"
          ]
        };
      }
    },

    /* 7. Gold jewellery price --------------------------------------------- */
    "gold-jewellery-price-calculator": {
      compute: function (v) {
        var purity = parseFloat(v.purity);
        var perGram = v.rate / 10;
        var metal = v.weight * perGram * (purity / 24);
        var making = metal * v.making / 100;
        var sub = metal + making;
        var gst = sub * 0.03;
        var total = sub + gst;
        return {
          rows: [
            ["Metal value", rs(metal), ""],
            ["Making charges", rs(making), ""],
            ["GST at 3%", rs2(gst), ""],
            ["Total price", rs2(total), "big"]
          ],
          note: "The rate you enter is the 24K rate per 10 grams. Hallmarking charges, stone cost and any " +
                "wastage charge are not included.",
          working: [
            "Rate per gram = " + rs(v.rate) + " \u00F7 10 = " + rs(perGram),
            "Metal = " + v.weight + " g \u00D7 " + rs(perGram) + " \u00D7 " + purity + "/24 = <strong>" + rs(metal) + "</strong>",
            "Making charges = " + pct(v.making) + " \u00D7 " + rs(metal) + " = " + rs(making),
            "Subtotal = " + rs(sub),
            "GST at 3% = " + rs2(gst),
            "Total = <strong>" + rs2(total) + "</strong>"
          ]
        };
      }
    },

    /* 8. Fuel cost -------------------------------------------------------- */
    "fuel-cost-calculator": {
      compute: function (v) {
        var d = v.distance * (v.trip === "round" ? 2 : 1);
        var litres = d / v.mileage;
        var cost = litres * v.price;
        return {
          rows: [
            ["Fuel cost", rs2(cost), "big"],
            ["Fuel needed", n2(litres) + " litres", ""],
            ["Cost per km", "\u20B9" + n2(cost / d), ""],
            ["Distance covered", n0(d) + " km", ""]
          ],
          note: "Fuel only. Tolls, parking and any permits are extra. Real mileage is usually lower than the " +
                "brochure figure \u2014 use a number you have measured.",
          working: [
            "Distance = " + n0(v.distance) + " km" + (v.trip === "round" ? " \u00D7 2 = " + n0(d) + " km" : ""),
            "Fuel = " + n0(d) + " \u00F7 " + v.mileage + " = " + n2(litres) + " litres",
            "Cost = " + n2(litres) + " \u00D7 " + rs(v.price) + " = <strong>" + rs2(cost) + "</strong>",
            "Cost per km = " + rs2(cost) + " \u00F7 " + n0(d) + " = \u20B9" + n2(cost / d)
          ]
        };
      }
    }
  };

  if (typeof window !== "undefined") { window.CalculatorshipCalcs = CALCS; }

  /* ------------------------------------------------------------------ */
  /* wiring                                                             */
  /* ------------------------------------------------------------------ */

  function readValues(form) {
    var v = {};
    var els = form.querySelectorAll("[data-key]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var key = el.getAttribute("data-key");
      if (el.tagName === "SELECT") {
        v[key] = el.value;
      } else {
        var raw = parseFloat(el.value);
        v[key] = isNaN(raw) ? 0 : raw;
      }
    }
    return v;
  }

  function render(slug, form) {
    var calc = CALCS[slug];
    if (!calc) return;
    var out = document.querySelector('[data-out="' + slug + '"]');
    var work = document.querySelector('[data-working="' + slug + '"]');
    var err = form.querySelector(".calc-error");

    try {
      var v = readValues(form);
      var res = calc.compute(v);

      if (out) {
        var ul = out.querySelector(".result-list");
        ul.innerHTML = res.rows.map(function (r) {
          return '<li class="' + (r[2] || "") + '"><span class="k">' + r[0] +
                 '</span><span class="v">' + r[1] + "</span></li>";
        }).join("");
        var note = out.querySelector(".result-note");
        if (note) note.textContent = res.note || "";
      }
      if (work) {
        var ol = work.querySelector("ol");
        ol.innerHTML = (res.working || []).map(function (s) { return "<li>" + s + "</li>"; }).join("");
        work.hidden = !(res.working && res.working.length);
      }
      if (err) err.hidden = true;
    } catch (e) {
      if (err) { err.textContent = e.message; err.hidden = false; }
    }
  }

  function init() {
    var forms = document.querySelectorAll("form[data-calc]");
    for (var i = 0; i < forms.length; i++) {
      (function (form) {
        var slug = form.getAttribute("data-calc");
        var run = function () { render(slug, form); };

        form.addEventListener("input", function (e) {
          if (e.target && e.target.type === "range") {
            var id = e.target.getAttribute("data-sync");
            var box = id && document.getElementById(id);
            if (box) box.value = e.target.value;
          }
          if (e.target && e.target.type === "number") {
            var rng = form.querySelector('input[type=range][data-sync="' + e.target.id + '"]');
            if (rng) rng.value = e.target.value;
          }
          run();
        });
        form.addEventListener("reset", function () { setTimeout(run, 0); });
        run();
      })(forms[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
