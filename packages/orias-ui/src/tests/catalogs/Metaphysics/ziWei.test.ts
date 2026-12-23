import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ORIAS_ZIWEI_MAJOR_STARS,
  ORIAS_ZIWEI_SI_HUA,
  getZiWeiSanFangSiZheng,
  getZiWeiSiHuaById,
  getZiWeiStarById,
} from '../../../lib/catalogs/Metaphysics/ziWei';

test('ORIAS_ZIWEI_MAJOR_STARS defines 14 unique stars (6 Northern + 8 Southern)', () => {
  assert.equal(ORIAS_ZIWEI_MAJOR_STARS.length, 14);
  const north = ORIAS_ZIWEI_MAJOR_STARS.filter((s) => s.group === 'north');
  const south = ORIAS_ZIWEI_MAJOR_STARS.filter((s) => s.group === 'south');
  assert.equal(north.length, 6);
  assert.equal(south.length, 8);
  assert.equal(new Set(ORIAS_ZIWEI_MAJOR_STARS.map((s) => s.id)).size, 14);
});

test('ORIAS_ZIWEI_SI_HUA defines all 4 transformations and lookup helpers resolve by id, name, or hanzi', () => {
  assert.equal(ORIAS_ZIWEI_SI_HUA.length, 4);
  assert.equal(getZiWeiStarById('zi-wei')?.hanzi, '紫微');
  assert.equal(getZiWeiStarById('Ju Men')?.id, 'ju-men');
  assert.equal(getZiWeiStarById('天同')?.id, 'tian-tong');
  assert.equal(getZiWeiSiHuaById('hua-lu')?.shortHanzi, '禄');
  assert.equal(getZiWeiSiHuaById('化忌')?.id, 'hua-ji');
});

test('getZiWeiSanFangSiZheng returns exact opposite and triad branches', () => {
  const hai = getZiWeiSanFangSiZheng('Hai');
  assert.equal(hai.self, 'Hai');
  assert.equal(hai.opposite, 'Si');
  assert.deepEqual(hai.triad, ['Mao', 'Wei']);
  assert.equal(hai.all.length, 4);
});
