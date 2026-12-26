const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateGoldJewelleryPrice } = require('../public/assets/js/gold-jewellery-calc.js');

test('Gold Jewellery: percentage making charges + ready-made 3% GST', () => {
  const res = calculateGoldJewelleryPrice({
    purity: '22K',
    rate: 7000,
    use24kRate: false,
    netWeight: 10,
    makingType: 'percent',
    makingValue: 12,
    otherCharges: 500,
    purchaseType: 'ready-made',
    gstRate: 3
  });
  assert.equal(res.valid, true);
  assert.equal(res.goldValue, 70000);
  assert.equal(res.makingCharges, 8400);
  assert.equal(res.taxableAmount, 78900);
  assert.equal(res.gstAmount, 2367);
  assert.equal(res.cgst, 1183.5);
  assert.equal(res.sgst, 1183.5);
  assert.equal(res.finalPrice, 81267);
});

test('Gold Jewellery: per-gram making charges', () => {
  const res = calculateGoldJewelleryPrice({
    purity: '22K',
    rate: 6500,
    use24kRate: false,
    netWeight: 8,
    makingType: 'per-gram',
    makingValue: 600,
    otherCharges: 0,
    purchaseType: 'ready-made',
    gstRate: 3
  });
  assert.equal(res.valid, true);
  assert.equal(res.goldValue, 52000);
  assert.equal(res.makingCharges, 4800);
  assert.equal(res.taxableAmount, 56800);
  assert.equal(res.gstAmount, 1704);
  assert.equal(res.finalPrice, 58504);
});

test('Gold Jewellery: fixed making charges', () => {
  const res = calculateGoldJewelleryPrice({
    purity: '18K',
    rate: 5500,
    use24kRate: false,
    netWeight: 5,
    makingType: 'fixed',
    makingValue: 3000,
    otherCharges: 200,
    purchaseType: 'ready-made',
    gstRate: 3
  });
  assert.equal(res.valid, true);
  assert.equal(res.goldValue, 27500);
  assert.equal(res.makingCharges, 3000);
  assert.equal(res.taxableAmount, 30700);
  assert.equal(res.gstAmount, 921);
  assert.equal(res.finalPrice, 31621);
});

test('Gold Jewellery: 24K to 22K/18K/14K conversion', () => {
  const r22 = calculateGoldJewelleryPrice({ purity: '22K', rate: 7200, use24kRate: true, netWeight: 10, makingType: 'fixed', makingValue: 0, gstRate: 0 });
  assert.equal(r22.rateForPurity, 6600);
  const r18 = calculateGoldJewelleryPrice({ purity: '18K', rate: 7200, use24kRate: true, netWeight: 10, makingType: 'fixed', makingValue: 0, gstRate: 0 });
  assert.equal(r18.rateForPurity, 5400);
  const r14 = calculateGoldJewelleryPrice({ purity: '14K', rate: 7200, use24kRate: true, netWeight: 10, makingType: 'fixed', makingValue: 0, gstRate: 0 });
  assert.equal(r14.rateForPurity, 4200);
});

test('Gold Jewellery: job-work GST applies only to making + other charges', () => {
  const res = calculateGoldJewelleryPrice({
    purity: '22K',
    rate: 7000,
    use24kRate: false,
    netWeight: 10,
    makingType: 'percent',
    makingValue: 10,
    otherCharges: 500,
    purchaseType: 'job-work',
    gstRate: 5
  });
  assert.equal(res.valid, true);
  assert.equal(res.goldValue, 70000);
  assert.equal(res.makingCharges, 7000);
  assert.equal(res.taxableAmount, 7500);
  assert.equal(res.gstAmount, 375);
  assert.equal(res.finalPrice, 7875);
});

test('Gold Jewellery: job-work without explicit GST rate returns validation error', () => {
  const res = calculateGoldJewelleryPrice({
    purity: '22K',
    rate: 7000,
    use24kRate: false,
    netWeight: 10,
    makingType: 'percent',
    makingValue: 10,
    otherCharges: 500,
    purchaseType: 'job-work',
    gstRate: ''
  });
  assert.equal(res.valid, false);
  assert.equal(res.empty, false);
  assert.match(res.error, /Section 2\(68\)/);
});

test('Gold Jewellery: job-work with explicit 18% GST applies only to making + other charges', () => {
  const res = calculateGoldJewelleryPrice({
    purity: '22K',
    rate: 7000,
    use24kRate: false,
    netWeight: 10,
    makingType: 'percent',
    makingValue: 10,
    otherCharges: 500,
    purchaseType: 'job-work',
    gstRate: 18
  });
  assert.equal(res.valid, true);
  assert.equal(res.taxableAmount, 7500);
  assert.equal(res.gstAmount, 1350);
  assert.equal(res.finalPrice, 8850);
});

test('Gold Jewellery: zero and empty inputs return empty state', () => {
  const empty = calculateGoldJewelleryPrice({ purity: '22K', rate: '', netWeight: '' });
  assert.equal(empty.valid, false);
  assert.equal(empty.empty, true);
  const zero = calculateGoldJewelleryPrice({ purity: '22K', rate: 0, netWeight: 10 });
  assert.equal(zero.valid, false);
  assert.equal(zero.empty, true);
});
