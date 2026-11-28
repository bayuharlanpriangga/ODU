import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_COLOR_TOKENS,
  DOC_PAGES,
  DOC_PAGE_ICON_MAP,
  ICON_CATALOG,
  MOTION_TOKENS,
  calculateContrastRatio,
  filterIcons,
  generateCssVariables,
  generateJsonTokens,
  generateTailwindTheme,
  getIconKineticProfile,
  getMotionTokenCss,
  getWcagRating,
  hexToRgb,
  searchDocPages,
  validateDemoForm,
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

test('searchDocPages finds pages by title, group, or keyword', () => {
  assert.equal(searchDocPages('').length, DOC_PAGES.length);
  const iconMatches = searchDocPages('duotone');
  assert.ok(iconMatches.some((p) => p.id === 'icons'));
  const tabMatches = searchDocPages('slingshot');
  assert.ok(tabMatches.some((p) => p.id === 'tabs'));
  const dropdownMatches = searchDocPages('dropdown');
  assert.ok(dropdownMatches.some((p) => p.id === 'dropdown'));
  const navMatches = searchDocPages('sidebar');
  assert.ok(navMatches.some((p) => p.id === 'navigation'));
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

test('DOC_PAGE_ICON_MAP assigns a Orias icon and kinetic profile to every doc page', () => {
  for (const page of DOC_PAGES) {
    const iconId = DOC_PAGE_ICON_MAP[page.id];
    assert.ok(iconId && iconId.length > 0, `Missing icon for page ${page.id}`);
    const profile = getIconKineticProfile(iconId);
    assert.ok(profile.keyframe.startsWith('orias-icon-'));
  }
});

test('getMotionTokenCss produces compositor-only transition string', () => {
  const css = getMotionTokenCss(MOTION_TOKENS[0]);
  assert.ok(css.includes('transform'));
  assert.ok(css.includes('opacity'));
  assert.ok(css.includes(MOTION_TOKENS[0].cssVar));
});

test('validateDemoForm enforces required workspace name and valid email', () => {
  const emptyResult = validateDemoForm({
    projectName: '',
    email: '',
    scope: 'Sistem Desain',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.projectName);
  assert.ok(emptyResult.errors.email);

  const valid = validateDemoForm({
    projectName: 'Ruang Kerja SaaS',
    email: 'produk@orias.id',
    scope: 'Sistem Desain',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('export generators include all four signature color families and motion tokens', () => {
  const css = generateCssVariables();
  const tw = generateTailwindTheme();
  const json = JSON.parse(generateJsonTokens());

  for (const token of ALL_COLOR_TOKENS) {
    assert.ok(css.includes(token.cssVar), `CSS missing ${token.cssVar}`);
    assert.ok(tw.includes(token.hex), `Tailwind theme missing ${token.hex}`);
  }
  for (const motion of MOTION_TOKENS) {
    assert.ok(css.includes(motion.cssVar), `CSS missing motion ${motion.cssVar}`);
    assert.ok(json.motion[motion.id], `JSON missing motion ${motion.id}`);
  }
  assert.ok(json.colors.silver && json.colors.ice && json.colors.amethyst && json.colors.citrine);
  assert.ok(css.includes('--orias-scrollbar-gradient-y'));
  assert.ok(css.includes('::-webkit-scrollbar-thumb'));
  assert.ok(css.includes('.orias-nav-active'));
  assert.ok(css.includes('.orias-tab-active'));
  assert.ok(searchDocPages('scrollbar').some((p) => p.id === 'colors'));
});
