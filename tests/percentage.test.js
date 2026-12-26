'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../public/assets/js/calc-core.js');

test('percentage: X% of a number', () => {
  const r = core.percentage(15, 2000, 'of');
  assert.equal(r.result, 300);
  const zero = core.percentage(0, 2000, 'of');
  assert.equal(zero.result, 0);
});

test('percentage: X is what percent of Y', () => {
  const r = core.percentage(25, 200, 'whatPercent');
  assert.equal(r.result, 12.5);
  assert.throws(() => core.percentage(25, 0, 'whatPercent'), /zero/i);
});

test('percentage: percentage increase or decrease', () => {
  const inc = core.percentage(2000, 2500, 'change');
  assert.equal(inc.result, 25);
  assert.equal(inc.diff, 500);
  const dec = core.percentage(1000, 800, 'change');
  assert.equal(dec.result, -20);
  assert.equal(dec.diff, -200);
  assert.throws(() => core.percentage(0, 500, 'change'), /zero/i);
});

test('percentage: marks obtained out of maximum marks', () => {
  const r = core.percentage(425, 500, 'marks');
  assert.equal(r.result, 85);
  assert.throws(() => core.percentage(425, 0, 'marks'), /greater than zero/i);
  assert.throws(() => core.percentage(-10, 500, 'marks'), /negative/i);
});

test('percentage: invalid / NaN / mode', () => {
  assert.throws(() => core.percentage(NaN, 100, 'of'), /valid number/i);
  assert.throws(() => core.percentage(10, NaN, 'of'), /valid number/i);
  assert.throws(() => core.percentage(10, 100, 'unknown'), /Invalid percentage mode/i);
});
