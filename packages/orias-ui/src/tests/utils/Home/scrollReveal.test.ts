import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyInitialRevealElements,
  computeRevealStaggerDelay,
} from '../../../lib/utils/Home/scrollReveal';

test('classifyInitialRevealElements marks in-view and above-view sections as above-fold and offscreen sections as below-fold', () => {
  const rects = [
    { top: -200, bottom: -40 }, // already scrolled above viewport
    { top: 80, bottom: 320 },   // clearly inside viewport
    { top: 400, bottom: 720 },  // inside viewport
    { top: 880, bottom: 1120 }, // just below threshold (900 - 24 = 876)
    { top: 1200, bottom: 1500 },
  ];

  const states = classifyInitialRevealElements(rects, 64, 900, 24);
  assert.deepEqual(states, [
    'above-fold',
    'above-fold',
    'above-fold',
    'below-fold',
    'below-fold',
  ]);
});

test('computeRevealStaggerDelay scales linearly and caps cleanly at maxDelayMs', () => {
  assert.equal(computeRevealStaggerDelay(0), 0);
  assert.equal(computeRevealStaggerDelay(-2), 0);
  assert.equal(computeRevealStaggerDelay(1), 75);
  assert.equal(computeRevealStaggerDelay(2), 150);
  assert.equal(computeRevealStaggerDelay(6), 300);
  assert.equal(computeRevealStaggerDelay(3, 60, 150), 150);
});
