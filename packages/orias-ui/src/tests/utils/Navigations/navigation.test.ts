import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateScrollProgress,
  formatNavIndex,
  getActiveSectionId,
} from '../../../lib/utils/Navigations/navigation';

test('formatNavIndex zero-pads architectural index rail numbers', () => {
  assert.equal(formatNavIndex(0), '01');
  assert.equal(formatNavIndex(8), '09');
  assert.equal(formatNavIndex(9), '10');
});

test('calculateScrollProgress clamps ratios between 0 and 1 cleanly', () => {
  assert.equal(calculateScrollProgress(0, 1200, 900), 0);
  assert.equal(calculateScrollProgress(150, 1200, 900), 0.5);
  assert.equal(calculateScrollProgress(300, 1200, 900), 1);
  assert.equal(calculateScrollProgress(500, 1200, 900), 1);
  assert.equal(calculateScrollProgress(0, 800, 900), 0);
});

test('getActiveSectionId selects the last section at or above threshold', () => {
  const sections = [
    { id: 'sec-1', top: -220 },
    { id: 'sec-2', top: 90 },
    { id: 'sec-3', top: 480 },
  ];
  assert.equal(getActiveSectionId(sections, 140), 'sec-2');
  assert.equal(getActiveSectionId([], 140), null);
});
