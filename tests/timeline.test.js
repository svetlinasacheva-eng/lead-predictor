import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTimeline, countMonths } from '../js/timeline.js';

test('counts campaign months', () => {
  assert.equal(countMonths('2026-05-08', '2026-11-04'), 6);
  assert.equal(countMonths('2026-05-08', '2026-11-08'), 6);
  assert.equal(countMonths('2026-05-08', '2026-11-09'), 7);
  assert.equal(countMonths('2026-12-20', '2027-01-05'), 1);
  assert.equal(countMonths('2026-05-08', '2026-05-09'), 1);
});

test('month 3 of 6 matches the tooltip in the task', () => {
  const rows = buildTimeline({ prospects: 125, leads: 25, customers: 10 }, 6);
  const { prospects, leads, customers } = rows[2];
  assert.deepEqual([prospects, leads, customers].map(Math.round), [63, 13, 5]);
});

test('the last month reaches the full totals', () => {
  const rows = buildTimeline({ prospects: 125, leads: 25, customers: 10 }, 7);
  assert.deepEqual(rows.at(-1), { month: 7, prospects: 125, leads: 25, customers: 10 });
});
