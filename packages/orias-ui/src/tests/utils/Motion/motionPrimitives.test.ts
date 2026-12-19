import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhisperDecodeFrame,
  computeMagneticPrismTilt,
  computeSpellStaggerDelay,
  resolvePortalClipPaths,
  tokenizeAlchemicalNumber,
} from '../../../lib/utils/Motion/motionPrimitives';

test('resolvePortalClipPaths returns paired closed and open clip paths for all 4 Orias shapes', () => {
  const shapes = ['star-iris', 'diamond-rift', 'prism-curtain', 'crystal-arc'] as const;
  for (const shape of shapes) {
    const res = resolvePortalClipPaths(shape);
    assert.ok(res.closed.length > 0);
    assert.ok(res.open.length > 0);
    assert.notEqual(res.closed, res.open);
  }
});

test('computeSpellStaggerDelay propagates cleanly from any origin in radial and diagonal patterns', () => {
  // 3x3 grid, center index = 4
  assert.equal(computeSpellStaggerDelay(4, 3, 4, 70, 600, 'radial'), 0);
  // Orthogonal neighbors (1, 3, 5, 7) have equal distance 1 => 70ms
  assert.equal(computeSpellStaggerDelay(1, 3, 4, 70, 600, 'radial'), 70);
  assert.equal(computeSpellStaggerDelay(5, 3, 4, 70, 600, 'radial'), 70);
  // Corner (0) has radial distance sqrt(2) * 70 ~= 99ms, strictly > orthogonal neighbor
  const cornerRadial = computeSpellStaggerDelay(0, 3, 4, 70, 600, 'radial');
  assert.ok(cornerRadial > 70 && cornerRadial < 110);
  // Diagonal distance to corner (0) from center (4) is Manhattan distance 2 => 140ms
  assert.equal(computeSpellStaggerDelay(0, 3, 4, 70, 600, 'diagonal'), 140);
  // Respects maxDelayMs cap
  assert.equal(computeSpellStaggerDelay(8, 1, 0, 120, 250, 'linear'), 250);
});

test('computeMagneticPrismTilt clamps out-of-range pointer inputs and maps glare accurately', () => {
  const center = computeMagneticPrismTilt(0, 0, 10, 8);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.glareX, 50);
  assert.equal(center.glareY, 50);

  const corner = computeMagneticPrismTilt(4, -3, 10, 8);
  assert.equal(corner.rotateY, 10);
  assert.equal(corner.rotateX, 10);
  assert.equal(corner.translateX, 8);
  assert.equal(corner.translateY, -8);
  assert.ok(corner.glareX > 80 && corner.glareY < 20);
});

test('tokenizeAlchemicalNumber splits digits and grouping separators with stable right-aligned keys', () => {
  const tokens = tokenizeAlchemicalNumber(12450, { locale: 'id-ID', decimals: 0 });
  const digits = tokens.filter((t) => t.kind === 'digit').map((t) => t.digit);
  assert.deepEqual(digits, [1, 2, 4, 5, 0]);
  assert.ok(tokens.some((t) => t.kind === 'static'));

  const withDecimals = tokenizeAlchemicalNumber(98.5, { locale: 'en-US', decimals: 1 });
  assert.equal(withDecimals.map((t) => t.char).join(''), '98.5');
});

test('buildWhisperDecodeFrame preserves whitespace, scrambles early frames, and locks exact text at progress 1', () => {
  const phrase = 'Mantra Bintang';
  const start = buildWhisperDecodeFrame(phrase, 0, 1);
  assert.equal(Array.from(start).length, Array.from(phrase).length);
  assert.equal(Array.from(start)[6], ' ');
  assert.notEqual(start, phrase);

  const mid = buildWhisperDecodeFrame(phrase, 0.5, 2);
  assert.ok(mid.startsWith('Mantra '));

  const done = buildWhisperDecodeFrame(phrase, 1, 5);
  assert.equal(done, phrase);
});
