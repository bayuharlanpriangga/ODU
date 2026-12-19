import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_MBTI_VECTOR_CODES,
  computeTiltAngles,
  getMbtiArtworkJsxSnippet,
  hasMbtiVectorArt,
  sanitizeSvgUid,
} from '../../../lib/utils/Typology/mbtiArt';

test('MBTI vector set covers all 16 handcrafted MBTI character types', () => {
  assert.equal(ORIAS_MBTI_VECTOR_CODES.length, 16);
  for (const code of ORIAS_MBTI_VECTOR_CODES) {
    assert.equal(hasMbtiVectorArt(code), true, `Expected vector art for ${code}`);
  }
});

test('sanitizeSvgUid strips React useId colons cleanly', () => {
  assert.equal(sanitizeSvgUid(':r12:'), 'r12');
  assert.equal(sanitizeSvgUid('orias-mbti_1'), 'orias-mbti_1');
});

test('computeTiltAngles clamps normalized pointer coordinates', () => {
  assert.deepEqual(computeTiltAngles(0, 0, 8), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeTiltAngles(2, -2, 6), { rotateX: 6, rotateY: 6 });
  assert.deepEqual(computeTiltAngles(-1, 1, 6), { rotateX: -6, rotateY: -6 });
});

test('getMbtiArtworkJsxSnippet formats compact JSX props', () => {
  assert.equal(
    getMbtiArtworkJsxSnippet('ESTP'),
    '<OriasMbtiStage type="ESTP" />'
  );
  assert.equal(
    getMbtiArtworkJsxSnippet('INTP', { surface: 'prism', interactive: false }),
    '<OriasMbtiStage type="INTP" surface="prism" interactive={false} />'
  );
});
