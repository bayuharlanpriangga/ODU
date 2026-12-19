import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeThumbStarAngle,
  normalizeSliderRange,
  pickClosestThumbIndex,
  sliderRatioToValue,
  sliderValueToPercent,
  snapSliderValue,
} from '../../../lib/utils/Bars/slider.ts';

test('snapSliderValue clamps and snaps cleanly including decimal steps', () => {
  assert.equal(snapSliderValue(53, 0, 100, 5), 55);
  assert.equal(snapSliderValue(-20, 0, 100, 5), 0);
  assert.equal(snapSliderValue(150, 0, 100, 5), 100);
  assert.equal(snapSliderValue(3.74, 1, 15, 0.5), 3.5);
  assert.equal(snapSliderValue(3.76, 1, 15, 0.5), 4);
});

test('sliderValueToPercent and sliderRatioToValue invert accurately', () => {
  assert.equal(sliderValueToPercent(50, 0, 100), 50);
  assert.equal(sliderValueToPercent(8, 1, 15), 50);
  assert.equal(sliderRatioToValue(0.5, 1, 15, 0.5), 8);
  assert.equal(sliderRatioToValue(1.4, 0, 10, 1), 10);
  assert.equal(sliderRatioToValue(-0.3, 0, 10, 1), 0);
});

test('normalizeSliderRange and pickClosestThumbIndex keep dual thumbs ordered with minGap', () => {
  assert.deepEqual(normalizeSliderRange([80, 20], 0, 100, 5, 10), [20, 80]);
  assert.deepEqual(normalizeSliderRange([45, 48], 0, 100, 5, 15), [45, 60]);
  assert.equal(pickClosestThumbIndex(18, [20, 80]), 0);
  assert.equal(pickClosestThumbIndex(74, [20, 80]), 1);
  assert.equal(pickClosestThumbIndex(50, [50, 50]), 1);
});

test('computeThumbStarAngle maps percentage to full 0..360 rotation', () => {
  assert.equal(computeThumbStarAngle(0), 0);
  assert.equal(computeThumbStarAngle(50), 180);
  assert.equal(computeThumbStarAngle(100), 360);
});
