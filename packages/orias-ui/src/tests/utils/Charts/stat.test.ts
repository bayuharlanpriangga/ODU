import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBoxPlotSummary,
  computeHistogram,
  computeLinearRegression,
  computeQQPlot,
  computeQuantile,
  getOriasHeatmapCellStyle,
  inverseNormalCdf,
} from '../../../lib/utils/Charts/stat.ts';

test('computeHistogram bins values accurately and overlays Gaussian bell curve', () => {
  const sample = [42, 46, 48, 50, 50, 51, 52, 53, 55, 58, 60];
  const res = computeHistogram(sample, 6);

  assert.equal(res.bins.length, 6);
  const sumCounts = res.bins.reduce((s, b) => s + b.count, 0);
  assert.equal(sumCounts, sample.length);
  assert.ok(res.mean > 49 && res.mean < 53);
  assert.ok(res.stdDev > 0);
  assert.ok(res.normalCurve.length > 10);
});

test('computeBoxPlotSummary computes quartiles, Tukey whiskers, and detects outliers', () => {
  const group = [20, 22, 24, 25, 26, 27, 28, 30, 68];
  const summary = computeBoxPlotSummary('g1', 'Kelompok A', group);

  assert.equal(summary.median, 26);
  assert.equal(summary.q1, 24);
  assert.equal(summary.q3, 28);
  assert.equal(summary.iqr, 4);
  assert.deepEqual(summary.outliers, [68]);
  assert.equal(summary.whiskerHigh, 30);
});

test('computeLinearRegression fits exact line for linear data and computes R^2 and 95% band', () => {
  const pts = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
    { x: 4, y: 9 },
    { x: 5, y: 11 },
  ];
  const reg = computeLinearRegression(pts);

  assert.equal(reg.slope, 2);
  assert.equal(reg.intercept, 1);
  assert.equal(reg.r, 1);
  assert.equal(reg.rSquared, 1);
  assert.ok(reg.band.length > 5);
});

test('inverseNormalCdf and computeQQPlot produce symmetric quantiles and high fit for normal data', () => {
  assert.ok(Math.abs(inverseNormalCdf(0.5)) < 1e-6);
  assert.ok(Math.abs(inverseNormalCdf(0.8413447) - 1) < 0.002);

  // Clean symmetric near-normal dataset
  const normalData = [36, 41, 44, 46, 48, 49, 50, 51, 52, 54, 56, 59, 64];
  const qq = computeQQPlot(normalData);
  assert.equal(qq.points.length, normalData.length);
  assert.ok(qq.rSquared > 0.96);
  assert.equal(qq.normalityLabel, 'Sangat Normal');
});

test('computeQuantile and getOriasHeatmapCellStyle classify correlation extremes cleanly', () => {
  assert.equal(computeQuantile([10, 20, 30, 40], 0.5), 25);

  const posStrong = getOriasHeatmapCellStyle(0.88);
  const negStrong = getOriasHeatmapCellStyle(-0.82);
  const neutral = getOriasHeatmapCellStyle(0.05);

  assert.equal(posStrong.isStrong, true);
  assert.equal(negStrong.isStrong, true);
  assert.equal(neutral.isStrong, false);
});
