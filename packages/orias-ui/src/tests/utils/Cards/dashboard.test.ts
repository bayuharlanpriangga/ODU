import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampDashboardPercent,
  computeBreakdownSegments,
  computeChecklistProgress,
  computeTopListBarWidth,
  resolveQuotaMetrics,
} from '../../../lib/utils/Cards/dashboard';

test('clampDashboardPercent bounds values within 0..100 and guards non-finite inputs', () => {
  assert.equal(clampDashboardPercent(42), 42);
  assert.equal(clampDashboardPercent(-12), 0);
  assert.equal(clampDashboardPercent(150), 100);
  assert.equal(clampDashboardPercent(Number.NaN), 0);
  assert.equal(clampDashboardPercent(Number.POSITIVE_INFINITY), 0);
});

test('resolveQuotaMetrics classifies safe, warning, and critical thresholds cleanly', () => {
  const safe = resolveQuotaMetrics(42, 100);
  assert.deepEqual(safe, { percent: 42, remaining: 58, status: 'safe' });

  const warning = resolveQuotaMetrics(80, 100);
  assert.deepEqual(warning, { percent: 80, remaining: 20, status: 'warning' });

  const critical = resolveQuotaMetrics(95, 100);
  assert.deepEqual(critical, { percent: 95, remaining: 5, status: 'critical' });

  const overflow = resolveQuotaMetrics(140, 100);
  assert.deepEqual(overflow, { percent: 100, remaining: 0, status: 'critical' });

  const zeroLimit = resolveQuotaMetrics(20, 0);
  assert.deepEqual(zeroLimit, { percent: 0, remaining: 0, status: 'safe' });
});

test('computeBreakdownSegments normalizes segment percentages and assigns default tones', () => {
  const result = computeBreakdownSegments([
    { id: 'a', label: 'Organik', value: 50 },
    { id: 'b', label: 'Langsung', value: 30, tone: 'ice' },
    { id: 'c', label: 'Sosial', value: 20 },
  ]);

  assert.equal(result.total, 100);
  assert.equal(result.items[0].roundedPercent, 50);
  assert.equal(result.items[0].tone, 'prism');
  assert.equal(result.items[1].roundedPercent, 30);
  assert.equal(result.items[1].tone, 'ice');
  assert.equal(result.items[2].roundedPercent, 20);
  assert.equal(result.items[2].tone, 'citrine');

  const empty = computeBreakdownSegments([]);
  assert.equal(empty.total, 0);
  assert.deepEqual(empty.items, []);
});

test('computeTopListBarWidth scales relative to max value safely', () => {
  assert.equal(computeTopListBarWidth(100, 100), 100);
  assert.equal(computeTopListBarWidth(50, 100), 50);
  assert.equal(computeTopListBarWidth(0, 100), 0);
  assert.equal(computeTopListBarWidth(40, 0), 0);
});

test('computeChecklistProgress summarizes completed steps and allDone state', () => {
  assert.deepEqual(computeChecklistProgress([]), {
    completed: 0,
    total: 0,
    percent: 0,
    allDone: false,
  });

  assert.deepEqual(
    computeChecklistProgress([{ completed: true }, { completed: false }, { completed: true }, { completed: false }]),
    { completed: 2, total: 4, percent: 50, allDone: false },
  );

  assert.deepEqual(
    computeChecklistProgress([{ completed: true }, { completed: true }]),
    { completed: 2, total: 2, percent: 100, allDone: true },
  );
});
