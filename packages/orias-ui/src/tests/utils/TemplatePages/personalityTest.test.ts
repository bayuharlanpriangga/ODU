import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_DEFAULT_MBTI_DIMENSIONS,
  ORIAS_DEFAULT_MBTI_QUESTIONS,
  ORIAS_LIKERT_OPTIONS,
  ORIAS_MBTI_ARCHETYPES,
  computePersonalityScores,
  resolvePersonalityArchetype,
  type OriasLikertValue,
} from '../../../lib/utils/TemplatePages/personalityTest.ts';

test('ORIAS_MBTI_ARCHETYPES defines all 16 MBTI types and 7-point Likert scale', () => {
  assert.equal(Object.keys(ORIAS_MBTI_ARCHETYPES).length, 16);
  assert.equal(ORIAS_LIKERT_OPTIONS.length, 7);
  assert.equal(ORIAS_LIKERT_OPTIONS[0].value, 3);
  assert.equal(ORIAS_LIKERT_OPTIONS[3].value, 0);
  assert.equal(ORIAS_LIKERT_OPTIONS[6].value, -3);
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
