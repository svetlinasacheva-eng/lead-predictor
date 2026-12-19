import test from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../js/validation.js';

const valid = { revenue: 10000, orderValue: 1000, start: '2026-05-08', end: '2026-11-04' };
const invalidFields = (changes) => Object.keys(validate({ ...valid, ...changes }));

test('accepts valid input', () => assert.deepEqual(invalidFields({}), []));
test('rejects empty or negative revenue', () => {
  assert.deepEqual(invalidFields({ revenue: NaN }), ['revenue']);
  assert.deepEqual(invalidFields({ revenue: -1 }), ['revenue']);
});
test('rejects an order value of zero', () => assert.deepEqual(invalidFields({ orderValue: 0 }), ['order']));
test('rejects missing dates', () => assert.deepEqual(invalidFields({ start: '', end: '' }), ['start', 'end']));
test('rejects an end date that is not after the start', () => {
  assert.deepEqual(invalidFields({ end: '2026-05-08' }), ['end']);
});
