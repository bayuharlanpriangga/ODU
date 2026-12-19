import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSmoothAreaPath,
  computeDonutSegments,
  computeNiceYScale,
  formatChartCompactValue,
  getOriasSeriesStyle,
} from '../../../lib/utils/Charts/base';

test('getOriasSeriesStyle maps Orias 4-color crystal palette cyclically and by explicit tone', () => {
  assert.equal(getOriasSeriesStyle(0).tone, 'amethyst');
  assert.equal(getOriasSeriesStyle(1).tone, 'ice');
  assert.equal(getOriasSeriesStyle(2).tone, 'citrine');
  assert.equal(getOriasSeriesStyle(3).tone, 'deepIce');
  assert.equal(getOriasSeriesStyle(4).tone, 'amethyst');
  assert.equal(getOriasSeriesStyle(0, 'citrine').stroke, '#E5B800');
});

test('computeNiceYScale produces clean ticks covering max data value and safe empty defaults', () => {
  const emptyScale = computeNiceYScale([]);
  assert.equal(emptyScale.min, 0);
  assert.equal(emptyScale.max, 100);
  assert.deepEqual(emptyScale.ticks, [0, 25, 50, 75, 100]);

  const scale = computeNiceYScale([18, 42, 87, 65], 4);
  assert.equal(scale.min, 0);
  assert.ok(scale.max >= 87);
  assert.equal(scale.ticks[0], 0);
  assert.equal(scale.ticks[scale.ticks.length - 1], scale.max);
  assert.equal(scale.step, 25);
});

test('buildSmoothAreaPath generates valid monotone SVG line and closed area paths', () => {
  assert.deepEqual(buildSmoothAreaPath([], 200), { linePath: '', areaPath: '' });

  const single = buildSmoothAreaPath([{ x: 10, y: 80 }], 200);
  assert.equal(single.linePath, 'M 10 80');
  assert.ok(single.areaPath.endsWith('Z'));

  const multi = buildSmoothAreaPath(
    [
      { x: 0, y: 180 },
      { x: 100, y: 60 },
      { x: 200, y: 120 },
      { x: 300, y: 40 },
    ],
    200
  );
  assert.ok(multi.linePath.startsWith('M 0 180 C '));
  assert.ok(multi.areaPath.includes('L 300 200 L 0 200 Z'));
});

test('computeDonutSegments calculates normalized percentages and arc dash lengths', () => {
  const zero = computeDonutSegments([{ id: 'a', label: 'A', value: 0 }], 60);
  assert.equal(zero.total, 0);
  assert.equal(zero.segments.length, 0);

  const result = computeDonutSegments(
    [
      { id: 'web', label: 'Web', value: 50, tone: 'amethyst' },
      { id: 'mobile', label: 'Mobile', value: 30, tone: 'ice' },
      { id: 'api', label: 'API', value: 20, tone: 'citrine' },
    ],
    60
  );
  assert.equal(result.total, 100);
  assert.equal(result.segments.length, 3);
  assert.equal(result.segments[0].percentage, 50);
  assert.equal(result.segments[1].percentage, 30);
  assert.equal(result.segments[2].percentage, 20);
  assert.ok(result.segments[0].dashLength > result.segments[1].dashLength);
  assert.equal(result.segments[2].endAngleDeg, 360);
});

test('formatChartCompactValue formats tabular Indonesian compact numbers with optional affix', () => {
  assert.equal(formatChartCompactValue(850), '850');
  assert.equal(formatChartCompactValue(1250), '1.250');
  assert.equal(formatChartCompactValue(48500), '48,5rb');
  assert.equal(formatChartCompactValue(2400000, { prefix: 'Rp ' }), 'Rp 2,4jt');
  assert.equal(formatChartCompactValue(94.6, { suffix: '%' }), '94,6%');
});
