(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GoldJewelleryCalc = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var KARATS = {
    '24K': 24,
    '22K': 22,
    '18K': 18,
    '14K': 14
  };

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function formatINR(n) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(round2(n));
  }

  function calculateGoldJewelleryPrice(input) {
    var purity = input && KARATS[input.purity] ? input.purity : '22K';
    var karat = KARATS[purity];
    var use24kRate = Boolean(input && input.use24kRate);
    var rawRate = Number(input && input.rate);
    var netWeight = Number(input && input.netWeight);
    var makingType = (input && input.makingType) || 'percent';
    var makingValue = input && input.makingValue !== '' && input.makingValue !== undefined ? Number(input.makingValue) : 0;
    var otherCharges = input && input.otherCharges !== '' && input.otherCharges !== undefined ? Number(input.otherCharges) : 0;
    var purchaseType = (input && input.purchaseType) === 'job-work' ? 'job-work' : 'ready-made';
    var hasExplicitGst = input && input.gstRate !== '' && input.gstRate !== null && input.gstRate !== undefined;
    if (purchaseType === 'job-work' && !hasExplicitGst) {
      return { valid: false, empty: false, error: 'Please enter the applicable GST rate (%) for job work or custom remaking. Statutory 5% applies only to qualifying job work for a GST-registered owner under CGST Act Section 2(68).' };
    }
    var gstRate = hasExplicitGst ? Number(input.gstRate) : 3;

    if (
      input.rate === '' || input.rate === null || input.rate === undefined ||
      input.netWeight === '' || input.netWeight === null || input.netWeight === undefined ||
      rawRate === 0 || netWeight === 0
    ) {
      return { valid: false, empty: true, error: null };
    }

    if (
      !Number.isFinite(rawRate) || !Number.isFinite(netWeight) ||
      !Number.isFinite(makingValue) || !Number.isFinite(otherCharges) || !Number.isFinite(gstRate)
    ) {
      return { valid: false, empty: false, error: 'Please enter valid numbers in all fields.' };
    }

    if (rawRate < 0 || netWeight < 0 || makingValue < 0 || otherCharges < 0 || gstRate < 0) {
      return { valid: false, empty: false, error: 'Values cannot be negative.' };
    }

    if (rawRate > 1000000 || netWeight > 100000 || gstRate > 100) {
      return { valid: false, empty: false, error: 'Entered value exceeds sensible maximum limits.' };
    }

    var rateForPurity = use24kRate ? rawRate * (karat / 24) : rawRate;
    var goldValue = netWeight * rateForPurity;

    var makingCharges = 0;
    if (makingType === 'percent') {
      makingCharges = goldValue * (makingValue / 100);
    } else if (makingType === 'per-gram') {
      makingCharges = netWeight * makingValue;
    } else {
      makingCharges = makingValue;
    }

    var taxableAmount = purchaseType === 'ready-made'
      ? (goldValue + makingCharges + otherCharges)
      : (makingCharges + otherCharges);

    var gstAmount = taxableAmount * (gstRate / 100);
    var cgst = gstAmount / 2;
    var sgst = gstAmount / 2;

    var finalPrice = purchaseType === 'ready-made'
      ? (goldValue + makingCharges + otherCharges + gstAmount)
      : (makingCharges + otherCharges + gstAmount);

    var makingSharePct = finalPrice > 0 ? (makingCharges / finalPrice) * 100 : 0;
    var effectivePerGram = netWeight > 0 ? (finalPrice / netWeight) : 0;

    return {
      valid: true,
      empty: false,
      error: null,
      purity: purity,
      karat: karat,
      use24kRate: use24kRate,
      rateForPurity: round2(rateForPurity),
      netWeight: netWeight,
      purchaseType: purchaseType,
      gstRate: gstRate,
      goldValue: round2(goldValue),
      makingCharges: round2(makingCharges),
      otherCharges: round2(otherCharges),
      taxableAmount: round2(taxableAmount),
      gstAmount: round2(gstAmount),
      cgst: round2(cgst),
      sgst: round2(sgst),
      finalPrice: round2(finalPrice),
      makingSharePct: round2(makingSharePct),
      effectivePerGram: round2(effectivePerGram)
    };
  }

  return {
    KARATS: KARATS,
    formatINR: formatINR,
    calculateGoldJewelleryPrice: calculateGoldJewelleryPrice
  };
}));
