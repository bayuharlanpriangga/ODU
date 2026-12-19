import test from 'node:test';
import assert from 'node:assert/strict';
import { TYPE_SCALE } from '../../../lib/tokens/Typography/typography';

test('TYPE_SCALE defines Orias 6-step typography scale', () => {
  assert.equal(TYPE_SCALE.length, 6);
  assert.equal(TYPE_SCALE[0].id, 'display');
  assert.equal(TYPE_SCALE[TYPE_SCALE.length - 1].id, 'mono');
});
