import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateContrastRatio,
  getWcagRating,
  hexToRgb,
} from '../../../lib/utils/Colors/contrast';

test('hexToRgb parses valid 6-digit hex codes and rejects invalid input', () => {
  assert.deepEqual(hexToRgb('#5227CC'), { r: 82, g: 39, b: 204 });
  assert.deepEqual(hexToRgb('#FFD426'), { r: 255, g: 212, b: 38 });
  assert.equal(hexToRgb('invalid'), null);
});

test('calculateContrastRatio matches WCAG 2.1 benchmarks for Orias palette', () => {
  assert.equal(calculateContrastRatio('#FFFFFF', '#000000'), 21);
  assert.ok(calculateContrastRatio('#1A1429', '#F4F5F8') >= 15);
  assert.ok(calculateContrastRatio('#5227CC', '#FFFFFF') >= 7);
  assert.ok(calculateContrastRatio('#1A1429', '#FFD426') >= 11);
});

test('getWcagRating classifies AAA, AA, AA Besar, and Gagal accurately', () => {
  assert.equal(getWcagRating('#1A1429', '#FFFFFF').level, 'AAA');
  assert.equal(getWcagRating('#0A549E', '#E5F4FF').passesNormalText, true);
  assert.equal(getWcagRating('#FFD426', '#FFFFFF').level, 'Gagal');
});
