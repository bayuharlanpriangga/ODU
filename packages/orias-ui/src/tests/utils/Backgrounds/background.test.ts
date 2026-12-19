import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateBokehOrbs,
  generateFireflies,
  generateLevitationShards,
  generateMeteorTrails,
  generateRuneFlakes,
  generateStarlightField,
  resolveBackgroundOpacityScale,
} from '../../../lib/utils/Backgrounds/background.ts';

test('resolveBackgroundOpacityScale orders subtle < medium < vivid', () => {
  const s = resolveBackgroundOpacityScale('subtle');
  const m = resolveBackgroundOpacityScale('medium');
  const v = resolveBackgroundOpacityScale('vivid');
  assert.ok(s < m && m < v);
});

test('all deterministic Orias background generators produce stable, bounded outputs', () => {
  const starsA = generateStarlightField(20, 2026);
  const starsB = generateStarlightField(20, 2026);
  assert.equal(starsA.length, 20);
  assert.deepEqual(starsA, starsB);

  const meteors = generateMeteorTrails(8, 7741);
  assert.equal(meteors.length, 8);

  const orbs = generateBokehOrbs(10, 5519);
  assert.equal(orbs.length, 10);

  const runes = generateRuneFlakes(18, 9183);
  assert.equal(runes.length, 18);
  assert.ok(runes.every((r) => r.glyph.length > 0 && r.durationSec >= 10));

  const shards = generateLevitationShards(4421);
  assert.equal(shards.length, 6);
  assert.equal(shards.filter((s) => s.side === 'left').length, 3);
  assert.equal(shards.filter((s) => s.side === 'right').length, 3);

  const flies = generateFireflies(14, 6302);
  assert.equal(flies.length, 14);
  assert.ok(flies.every((f) => f.bottomPct >= 10 && f.bottomPct <= 80));
});
