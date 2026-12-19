import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_COLOR_TOKENS,
  COLOR_FAMILIES,
} from '../../../lib/tokens/Colors/color';

test('COLOR_FAMILIES defines Orias 4-color crystal palette with 16 tokens', () => {
  assert.equal(COLOR_FAMILIES.length, 4);
  assert.equal(ALL_COLOR_TOKENS.length, 16);
});
