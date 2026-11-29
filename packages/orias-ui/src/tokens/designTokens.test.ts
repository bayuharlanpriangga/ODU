import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_COLOR_TOKENS,
  COLOR_FAMILIES,
  ICON_CATALOG,
  MOTION_TOKENS,
  TYPE_SCALE,
  calculateContrastRatio,
  filterIcons,
  getIconKineticProfile,
  getMotionTokenCss,
  getWcagRating,
  hexToRgb,
} from './designTokens';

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

test('COLOR_FAMILIES and TYPE_SCALE define Orias 4-color crystal palette and typography scale', () => {
  assert.equal(COLOR_FAMILIES.length, 4);
  assert.equal(ALL_COLOR_TOKENS.length, 16);
  assert.equal(TYPE_SCALE.length, 6);
});

test('filterIcons filters accurately by category and search query', () => {
  assert.equal(filterIcons(ICON_CATALOG, 'all', '').length, ICON_CATALOG.length);
  const navOnly = filterIcons(ICON_CATALOG, 'navigasi', '');
  assert.ok(navOnly.length > 0 && navOnly.every((i) => i.category === 'navigasi'));
  const searchResult = filterIcons(ICON_CATALOG, 'all', 'tagihan');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'billing');
});

test('getIconKineticProfile maps every catalog icon to a valid click animation profile', () => {
  const seenTypes = new Set<string>();
  for (const icon of ICON_CATALOG) {
    const profile = getIconKineticProfile(icon.id);
    assert.ok(profile.keyframe.startsWith('orias-icon-'));
    assert.ok(profile.durationMs >= 300);
    seenTypes.add(profile.type);
  }
  assert.equal(seenTypes.size, 5, 'Expected all 5 distinct kinetic profiles in use');
});

test('getMotionTokenCss produces compositor-only transition string', () => {
  const css = getMotionTokenCss(MOTION_TOKENS[0]);
  assert.ok(css.includes('transform'));
  assert.ok(css.includes('opacity'));
  assert.ok(css.includes(MOTION_TOKENS[0].cssVar));
});
