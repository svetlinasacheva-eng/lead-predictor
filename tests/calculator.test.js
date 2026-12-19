import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from '../js/calculator.js';

test('matches the example from the task', () => {
  assert.deepEqual(
    calculate({ revenue: 10000, orderValue: 1000, leadRate: 40, prospectRate: 20 }),
    { customers: 10, leads: 25, prospects: 125, shares: { prospects: 100, leads: 20, customers: 8 } },
  );
});

test('rounds people up so the goal is always reached', () => {
  const result = calculate({ revenue: 10000, orderValue: 3000, leadRate: 40, prospectRate: 20 });
  assert.equal(result.customers, 4);
  assert.equal(result.leads, 10);
  assert.equal(result.prospects, 50);
});

test('zero revenue needs nobody', () => {
  const result = calculate({ revenue: 0, orderValue: 1000, leadRate: 40, prospectRate: 20 });
  assert.equal(result.prospects, 0);
});
