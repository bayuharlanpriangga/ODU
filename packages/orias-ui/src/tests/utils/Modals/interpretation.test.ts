import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INTERPRETATION_TONE_PALETTES,
  buildEnergyBoltGeometry,
  buildFractalLightningSegments,
  resolveNextInterpretationIndex,
} from '../../../lib/utils/Modals/interpretation';

test('INTERPRETATION_TONE_PALETTES defines complete palettes for all 6 tones', () => {
  const keys = Object.keys(INTERPRETATION_TONE_PALETTES);
  assert.deepEqual(keys, ['prism', 'gold', 'emerald', 'rose', 'indigo', 'sky']);
  for (const key of keys) {
    const p = INTERPRETATION_TONE_PALETTES[key as keyof typeof INTERPRETATION_TONE_PALETTES];
    assert.ok(p.accent.startsWith('#'));
    assert.ok(p.edgeA.length > 0);
    assert.ok(p.wash.includes('linear-gradient'));
  }
});

test('buildEnergyBoltGeometry returns deterministic paths and 8 impact sparks', () => {
  const a = buildEnergyBoltGeometry({ x: 100, y: 80 }, { x: 420, y: 360 }, 5);
  const b = buildEnergyBoltGeometry({ x: 100, y: 80 }, { x: 420, y: 360 }, 5);

  assert.equal(a.mainPath, b.mainPath);
  assert.equal(a.branchPath, b.branchPath);
  assert.ok(a.mainPath.startsWith('M 100.0 80.0'));
  assert.ok(a.mainPath.endsWith('420.0 360.0'));
  assert.ok(a.branchPath.startsWith('M '));
  assert.equal(a.sparks.length, 8);
});

test('resolveNextInterpretationIndex wraps cleanly in both directions', () => {
  assert.equal(resolveNextInterpretationIndex(0, 5, -1), 4);
  assert.equal(resolveNextInterpretationIndex(4, 5, 1), 0);
  assert.equal(resolveNextInterpretationIndex(2, 5, 1), 3);
  assert.equal(resolveNextInterpretationIndex(-1, 5, 1), 0);
  assert.equal(resolveNextInterpretationIndex(0, 0, 1), -1);
});

test('buildFractalLightningSegments generates deterministic multi-branch lightning', () => {
  const segsA = buildFractalLightningSegments({ x: 50, y: 50 }, { x: 450, y: 350 }, 7, {
    branchChance: 0.9,
  });
  const segsB = buildFractalLightningSegments({ x: 50, y: 50 }, { x: 450, y: 350 }, 7, {
    branchChance: 0.9,
  });

  assert.deepEqual(segsA, segsB);
  assert.ok(segsA.length >= 2);
  assert.equal(segsA[0].depth, 0);
  assert.equal(segsA[0].points[0].x, 50);
  assert.equal(segsA[0].points[segsA[0].points.length - 1].x, 450);
});
