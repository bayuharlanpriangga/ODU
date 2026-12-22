import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ICON_CATALOG,
  ICON_DOMAIN_CATEGORIES,
  filterIcons,
  getIconMetaById,
  getIconsByCategory,
} from '../../../lib/catalogs/Icons/uiIcons';
import { hasOriasClayIcon } from '../../../components/Icons/UIIcons/index';

test('ICON_CATALOG defines all 166 unique Orias Tactile Clay 3D UI icons across 9 English 1-word domains', () => {
  assert.equal(ICON_DOMAIN_CATEGORIES.length, 9);
  assert.deepEqual(
    ICON_DOMAIN_CATEGORIES.map((c) => c.label),
    ['Navigation', 'Action', 'Magic', 'Social', 'Finance', 'Productivity', 'Media', 'System', 'Security']
  );
  for (const cat of ICON_DOMAIN_CATEGORIES) {
    assert.equal(cat.label.includes('&'), false, `Category ${cat.label} must be 1 word without &`);
    assert.ok(getIconsByCategory(cat.id).length >= 12);
  }

  assert.equal(ICON_CATALOG.length, 166);
  const ids = new Set(ICON_CATALOG.map((icon) => icon.id));
  assert.equal(ids.size, 166, 'Every icon ID in ICON_CATALOG must be unique');

  for (const icon of ICON_CATALOG) {
    assert.equal(
      hasOriasClayIcon(icon.id),
      true,
      `Every catalog icon (${icon.id}) must have a Tactile Clay 3D implementation`
    );
  }

  for (const sysId of ['astrology', 'bazi', 'numerology', 'human-design', 'zi-wei-dou-shu', 'tzolkin']) {
    assert.equal(getIconMetaById(sysId)?.category, 'magis', `${sysId} must belong to magis`);
  }
});

test('filterIcons and getIconMetaById resolve new Orias 2.0 icons cleanly', () => {
  assert.equal(getIconMetaById('wallet')?.category, 'keuangan');
  assert.equal(getIconMetaById('flame')?.category, 'magis');
  assert.equal(getIconMetaById('fingerprint')?.category, 'keamanan');
  assert.equal(filterIcons(ICON_CATALOG, 'magis', 'dompet').length, 0);
  assert.equal(filterIcons(ICON_CATALOG, 'keuangan', 'dompet')[0]?.id, 'wallet');
});

test('filterIcons filters accurately by category and search query', () => {
  assert.equal(filterIcons(ICON_CATALOG, 'all', '').length, ICON_CATALOG.length);
  const navOnly = filterIcons(ICON_CATALOG, 'navigasi', '');
  assert.ok(navOnly.length > 0 && navOnly.every((i) => i.category === 'navigasi'));
  const searchResult = filterIcons(ICON_CATALOG, 'all', 'tagihan');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'billing');
});

