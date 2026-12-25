import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_DEFAULT_MBTI_DIMENSIONS,
  ORIAS_DEFAULT_MBTI_QUESTIONS,
  ORIAS_LIKERT_OPTIONS,
  ORIAS_MBTI_ARCHETYPES,
  buildCloudSphereNodes,
  clampScryingLensX,
  computePersonalityScores,
  computeTargetRotationForPoint,
  findNextUnansweredIndex,
  projectSpherePoint,
  resolvePersonalityArchetype,
  type OriasLikertValue,
} from '../../../lib/utils/TemplatePages/personalityTest.ts';

test('ORIAS_MBTI_ARCHETYPES defines all 16 MBTI types and 7-point Likert scale', () => {
  assert.equal(Object.keys(ORIAS_MBTI_ARCHETYPES).length, 16);
  assert.equal(ORIAS_LIKERT_OPTIONS.length, 7);
  assert.equal(ORIAS_LIKERT_OPTIONS[0].value, -3);
  assert.equal(ORIAS_LIKERT_OPTIONS[3].value, 0);
  assert.equal(ORIAS_LIKERT_OPTIONS[6].value, 3);
});

test('computePersonalityScores accurately computes bipolar percentages and MBTI type codes', () => {
  // Answer strongly toward I, N, F, J
  const answers: Record<string, OriasLikertValue> = {};
  for (const q of ORIAS_DEFAULT_MBTI_QUESTIONS) {
    if (q.dimensionId === 'EI') {
      // Favor rightPole (I): agree when direction=-1, disagree when direction=1
      answers[q.id] = q.direction === -1 ? 3 : -3;
    } else {
      // Favor leftPole (N, F, J): agree when direction=1, disagree when direction=-1
      answers[q.id] = q.direction === -1 ? -3 : 3;
    }
  }

  const result = computePersonalityScores(
    ORIAS_DEFAULT_MBTI_DIMENSIONS,
    ORIAS_DEFAULT_MBTI_QUESTIONS,
    answers
  );

  assert.equal(result.typeCode, 'INFJ');
  assert.equal(result.archetype.code, 'INFJ');
  assert.equal(result.answeredCount, ORIAS_DEFAULT_MBTI_QUESTIONS.length);
  assert.equal(result.dimensions[0].dominantCode, 'I');
  assert.ok(result.dimensions[0].rightPct >= 95);
  assert.equal(result.dimensions[1].dominantCode, 'N');
  assert.ok(result.dimensions[1].leftPct >= 95);
});

test('resolvePersonalityArchetype falls back cleanly for custom or unknown codes', () => {
  const fallback = resolvePersonalityArchetype('XYZW');
  assert.equal(fallback.code, 'XYZW');
  assert.ok(fallback.strengths.length > 0);
});

test('clampScryingLensX keeps floating Kaca Magis safely inside container bounds', () => {
  // Left edge node (#1) clamps inward so the 288px lens does not clip left
  assert.equal(clampScryingLensX(24, 680, 288, 10), 154);
  // Right edge node (#12) clamps inward so the 288px lens does not clip right
  assert.equal(clampScryingLensX(660, 680, 288, 10), 526);
  // Center node stays centered directly above the crystal
  assert.equal(clampScryingLensX(340, 680, 288, 10), 340);
});

test('findNextUnansweredIndex wraps around cleanly and returns -1 when complete', () => {
  const qs = ORIAS_DEFAULT_MBTI_QUESTIONS.slice(0, 4);
  const partial: Record<string, OriasLikertValue> = {
    [qs[0].id]: 2,
    [qs[2].id]: -1,
    [qs[3].id]: 1,
  };
  // After index 2, wraps around to index 1 (the only unanswered question)
  assert.equal(findNextUnansweredIndex(qs, partial, 2), 1);

  const full: Record<string, OriasLikertValue> = {
    [qs[0].id]: 2,
    [qs[1].id]: 0,
    [qs[2].id]: -1,
    [qs[3].id]: 1,
  };
  assert.equal(findNextUnansweredIndex(qs, full, 0), -1);
});

test('buildCloudSphereNodes distributes 12 to 200 questions cleanly across a 3D unit sphere', () => {
  const nodes12 = buildCloudSphereNodes(12);
  const nodes180 = buildCloudSphereNodes(180);
  assert.equal(nodes12.length, 12);
  assert.equal(nodes180.length, 180);

  for (const n of nodes180) {
    const len = Math.hypot(n.x, n.y, n.z);
    assert.ok(Math.abs(len - 1) < 1e-6, 'point should lie on unit sphere');
    assert.ok(n.radialFactor >= 0.85 && n.radialFactor <= 1.07);
  }
});

test('computeTargetRotationForPoint spins any 3D cloud node directly to front center (+Z)', () => {
  const nodes = buildCloudSphereNodes(48);
  for (const sample of [nodes[0], nodes[17], nodes[35], nodes[47]]) {
    const { rotX, rotY } = computeTargetRotationForPoint(sample);
    const projected = projectSpherePoint(sample, rotX, rotY, 160);
    assert.ok(Math.abs(projected.sx) < 1e-4, 'target node should center horizontally');
    assert.ok(Math.abs(projected.sy) < 1e-4, 'target node should center vertically');
    assert.ok(projected.sz > 0.7, 'target node should face the viewer (+Z)');
    assert.ok(projected.depthNorm > 0.8);
  }
});
