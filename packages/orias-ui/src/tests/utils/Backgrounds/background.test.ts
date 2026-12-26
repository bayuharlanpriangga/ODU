import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_BACKGROUND_CATALOG,
  normalizeOriasBackgroundStyle,
  resolveBackgroundOpacityScale,
} from '../../../lib/utils/Backgrounds/background.ts';

test('resolveBackgroundOpacityScale orders subtle < medium < vivid', () => {
  const s = resolveBackgroundOpacityScale('subtle');
  const m = resolveBackgroundOpacityScale('medium');
  const v = resolveBackgroundOpacityScale('vivid');
  assert.ok(s < m && m < v);
});

test('ORIAS_BACKGROUND_CATALOG defines 8 unique static cute illustrated wallpapers', () => {
  assert.equal(ORIAS_BACKGROUND_CATALOG.length, 8);
  const ids = new Set(ORIAS_BACKGROUND_CATALOG.map((b) => b.id));
  assert.equal(ids.size, 8);
  assert.ok(ORIAS_BACKGROUND_CATALOG.every((b) => b.swatches.length === 3 && b.name.length > 0));
});

test('normalizeOriasBackgroundStyle preserves current themes and maps legacy animated IDs cleanly', () => {
  assert.equal(normalizeOriasBackgroundStyle('starlight-mix'), 'starlight-mix');
  assert.equal(normalizeOriasBackgroundStyle('witch-cats'), 'witch-cats');
  assert.equal(normalizeOriasBackgroundStyle('aurora-prism'), 'starlight-mix');
  assert.equal(normalizeOriasBackgroundStyle('firefly-cloudscape'), 'sleepy-clouds');
  assert.equal(normalizeOriasBackgroundStyle('spell-bloom'), 'crystal-garden');
  assert.equal(normalizeOriasBackgroundStyle('unknown-legacy'), 'starlight-mix');
});
