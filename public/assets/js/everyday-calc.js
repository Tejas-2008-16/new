/* everyday-calc.js — Pure, timezone-safe math helpers for Age, Discount, Fuel Cost, and Date Difference calculators */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EverydayCalc = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function isLeapYear(y) {
    return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  }

  function daysInMonth(y, m) {
    // m is 1..12
    var table = [31, isLeapYear(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return table[m - 1];
  }

  function parseISODate(str) {
    if (typeof str !== 'string') return null;
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
    if (!match) return null;
    var y = Number(match[1]);
    var m = Number(match[2]);
    var d = Number(match[3]);
    if (y < 1 || y > 9999 || m < 1 || m > 12) return null;
    if (d < 1 || d > daysInMonth(y, m)) return null;
    return { y: y, m: m, d: d };
  }

  function toUtcDayNumber(date) {
    return Math.floor(Date.UTC(date.y, date.m - 1, date.d) / 86400000);
  }

  function formatISODate(date) {
    var mm = String(date.m).padStart(2, '0');
    var dd = String(date.d).padStart(2, '0');
    return date.y + '-' + mm + '-' + dd;
  }

  function compareDates(a, b) {
    if (a.y !== b.y) return a.y - b.y;
    if (a.m !== b.m) return a.m - b.m;
    return a.d - b.d;
  }

  function addMonthsClamped(date, totalMonths) {
    var zeroBasedMonth = (date.m - 1) + totalMonths;
    var y = date.y + Math.floor(zeroBasedMonth / 12);
    var m = (zeroBasedMonth % 12) + 1;
    var maxDay = daysInMonth(y, m);
    var d = date.d > maxDay ? maxDay : date.d;
    return { y: y, m: m, d: d };
  }

  function diffCalendarYMD(start, end) {
    // Assumes start <= end. Uses forward month stepping with end-of-month clamping
    // so month-end spans (e.g., 2025-01-31 -> 2025-03-01) never yield negative days.
    var totalMonths = (end.y - start.y) * 12 + (end.m - start.m);
    if (totalMonths < 0) totalMonths = 0;

    var anchor = addMonthsClamped(start, totalMonths);
    while (totalMonths > 0 && compareDates(anchor, end) > 0) {
      totalMonths -= 1;
      anchor = addMonthsClamped(start, totalMonths);
    }

    var y = Math.floor(totalMonths / 12);
    var m = totalMonths % 12;
    var d = toUtcDayNumber(end) - toUtcDayNumber(anchor);
    return { years: y, months: m, days: d };
  }

  function birthdayInYear(dob, year) {
    if (dob.m === 2 && dob.d === 29 && !isLeapYear(year)) {
      return { y: year, m: 2, d: 28, adjustedLeapDay: true };
    }
    return { y: year, m: dob.m, d: dob.d, adjustedLeapDay: false };
  }

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  /**
   * 1. Age Calculator
   */
  function calculateAge(dobStr, asOfStr) {
    var dob = parseISODate(dobStr);
    if (!dob) {
      throw new Error('Please enter a valid date of birth.');
    }
    var asOf = parseISODate(asOfStr);
    if (!asOf) {
      throw new Error('Please enter a valid "as of" date.');
    }
    if (compareDates(dob, asOf) > 0) {
      throw new Error('Date of birth cannot be later than the selected date.');
    }

    var ymd = diffCalendarYMD(dob, asOf);
    var totalDays = toUtcDayNumber(asOf) - toUtcDayNumber(dob);

    var nextBday = birthdayInYear(dob, asOf.y);
    if (compareDates(nextBday, asOf) <= 0) {
      nextBday = birthdayInYear(dob, asOf.y + 1);
    }
    var daysUntilNextBirthday = toUtcDayNumber(nextBday) - toUtcDayNumber(asOf);
    var nextBreakdown = diffCalendarYMD(asOf, nextBday);

    return {
      years: ymd.years,
      months: ymd.months,
      days: ymd.days,
      totalDays: totalDays,
      nextBirthday: formatISODate(nextBday),
      nextBirthdayAdjustedLeapDay: nextBday.adjustedLeapDay,
      daysUntilNextBirthday: daysUntilNextBirthday,
      monthsUntilNextBirthday: nextBreakdown.months,
      daysRemainderUntilNextBirthday: nextBreakdown.days
    };
  }

  /**
   * 2. Discount Calculator (supports optional stacked second discount)
   */
  function calculateDiscount(originalPrice, discountPercent, extraDiscountPercent) {
    if (typeof originalPrice !== 'number' || !Number.isFinite(originalPrice) || originalPrice < 0) {
      throw new Error('Original price must be a non-negative number.');
    }
    if (typeof discountPercent !== 'number' || !Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
      throw new Error('Discount percentage must be between 0 and 100.');
    }
    var extra = (extraDiscountPercent === undefined || extraDiscountPercent === null || Number.isNaN(extraDiscountPercent)) ? 0 : extraDiscountPercent;
    if (typeof extra !== 'number' || !Number.isFinite(extra) || extra < 0 || extra > 100) {
      throw new Error('Additional discount percentage must be between 0 and 100.');
    }

    var firstDiscount = (originalPrice * discountPercent) / 100;
    var priceAfterFirst = originalPrice - firstDiscount;
    var secondDiscount = (priceAfterFirst * extra) / 100;
    var finalPrice = priceAfterFirst - secondDiscount;
    var totalSavings = firstDiscount + secondDiscount;
    var effectiveDiscountPct = originalPrice > 0 ? (totalSavings / originalPrice) * 100 : 0;

    return {
      originalPrice: round2(originalPrice),
      firstDiscount: round2(firstDiscount),
      priceAfterFirst: round2(priceAfterFirst),
      secondDiscount: round2(secondDiscount),
      totalSavings: round2(totalSavings),
      finalPrice: round2(finalPrice),
      effectiveDiscountPercent: round2(effectiveDiscountPct)
    };
  }

  /**
   * 3. Fuel Cost Calculator
   */
  function calculateFuelCost(distanceKm, mileageKmPerLitre, fuelPricePerLitre, isRoundTrip) {
    if (typeof distanceKm !== 'number' || !Number.isFinite(distanceKm) || distanceKm <= 0) {
      throw new Error('Distance must be greater than zero.');
    }
    if (typeof mileageKmPerLitre !== 'number' || !Number.isFinite(mileageKmPerLitre) || mileageKmPerLitre <= 0) {
      throw new Error('Vehicle mileage must be greater than zero.');
    }
    if (typeof fuelPricePerLitre !== 'number' || !Number.isFinite(fuelPricePerLitre) || fuelPricePerLitre <= 0) {
      throw new Error('Fuel price per litre must be greater than zero.');
    }

    var totalDistance = isRoundTrip ? distanceKm * 2 : distanceKm;
    var fuelRequired = totalDistance / mileageKmPerLitre;
    var totalCost = fuelRequired * fuelPricePerLitre;
    var costPerKm = totalCost / totalDistance;

    return {
      totalDistance: round2(totalDistance),
      fuelRequiredLitres: round2(fuelRequired),
      totalCost: round2(totalCost),
      costPerKm: round2(costPerKm),
      isRoundTrip: Boolean(isRoundTrip)
    };
  }

  /**
   * 4. Date Difference Calculator
   */
  function calculateDateDifference(startStr, endStr, inclusive) {
    var start = parseISODate(startStr);
    if (!start) {
      throw new Error('Please enter a valid start date.');
    }
    var end = parseISODate(endStr);
    if (!end) {
      throw new Error('Please enter a valid end date.');
    }

    var reversed = false;
    if (compareDates(start, end) > 0) {
      var tmp = start;
      start = end;
      end = tmp;
      reversed = true;
    }

    var totalDays = toUtcDayNumber(end) - toUtcDayNumber(start);
    var effectiveEnd = end;
    if (inclusive) {
      totalDays += 1;
      var nextD = end.d + 1;
      var nextM = end.m;
      var nextY = end.y;
      if (nextD > daysInMonth(nextY, nextM)) {
        nextD = 1;
        nextM += 1;
        if (nextM > 12) {
          nextM = 1;
          nextY += 1;
        }
      }
      effectiveEnd = { y: nextY, m: nextM, d: nextD };
    }

    var ymd = diffCalendarYMD(start, effectiveEnd);
    var weeks = Math.floor(totalDays / 7);
    var remainingDays = totalDays % 7;

    return {
      years: ymd.years,
      months: ymd.months,
      days: ymd.days,
      totalDays: totalDays,
      weeks: weeks,
      remainingDays: remainingDays,
      inclusive: Boolean(inclusive),
      reversed: reversed
    };
  }

  return {
    isLeapYear: isLeapYear,
    daysInMonth: daysInMonth,
    parseISODate: parseISODate,
    calculateAge: calculateAge,
    calculateDiscount: calculateDiscount,
    calculateFuelCost: calculateFuelCost,
    calculateDateDifference: calculateDateDifference
  };
}));
