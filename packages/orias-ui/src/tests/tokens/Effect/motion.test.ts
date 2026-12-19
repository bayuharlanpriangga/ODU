import test from 'node:test';
import assert from 'node:assert/strict';
import { MOTION_TOKENS, getMotionTokenCss } from '../../../lib/tokens/Effect/motion';

test('getMotionTokenCss produces compositor-only transition string', () => {
  const css = getMotionTokenCss(MOTION_TOKENS[0]);
  assert.ok(css.includes('transform'));
  assert.ok(css.includes('opacity'));
  assert.ok(css.includes(MOTION_TOKENS[0].cssVar));
});
