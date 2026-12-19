import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BAZI_ELEMENT_META,
  BAZI_ELEMENT_ORDER,
  ORIAS_BAZI_BRANCHES,
  ORIAS_BAZI_STEMS,
  ORIAS_BAZI_SYMBOLS,
  filterBaziSymbols,
  getBaziSymbolByHanzi,
  getBaziSymbolById,
  getBaziSymbolsByElement,
  resolveBaziSymbolFromText,
} from '../../../lib/catalogs/Metaphysics/bazi.ts';

test('ORIAS_BAZI_SYMBOLS contains 10 Heavenly Stems and 12 Earthly Branches with unique IDs and Hanzi', () => {
  assert.equal(ORIAS_BAZI_STEMS.length, 10);
  assert.equal(ORIAS_BAZI_BRANCHES.length, 12);
  assert.equal(ORIAS_BAZI_SYMBOLS.length, 22);

  const uniqueIds = new Set(ORIAS_BAZI_SYMBOLS.map((s) => s.id));
  const uniqueHanzi = new Set(ORIAS_BAZI_SYMBOLS.map((s) => s.hanzi));
  assert.equal(uniqueIds.size, 22);
  assert.equal(uniqueHanzi.size, 22);
});

test('Every BaZi element has complete metadata and expected symbol counts', () => {
  assert.deepEqual(BAZI_ELEMENT_ORDER, ['wood', 'fire', 'earth', 'metal', 'water']);

  assert.equal(getBaziSymbolsByElement('wood').length, 4);
  assert.equal(getBaziSymbolsByElement('fire').length, 4);
  assert.equal(getBaziSymbolsByElement('earth').length, 6);
  assert.equal(getBaziSymbolsByElement('metal').length, 4);
  assert.equal(getBaziSymbolsByElement('water').length, 4);

  for (const el of BAZI_ELEMENT_ORDER) {
    assert.ok(BAZI_ELEMENT_META[el].palette.primary.startsWith('#'));
  }
});

test('Lookup helpers distinguish Wu Stem (戊) vs Wu Branch (午) and resolve pillar strings', () => {
  const wuStem = getBaziSymbolById('wu-stem');
  const wuBranch = getBaziSymbolById('wu-branch');
  assert.equal(wuStem?.hanzi, '戊');
  assert.equal(wuStem?.element, 'earth');
  assert.equal(wuBranch?.hanzi, '午');
  assert.equal(wuBranch?.element, 'fire');

  assert.equal(getBaziSymbolByHanzi('甲')?.id, 'jia');
  assert.equal(resolveBaziSymbolFromText('戊 Wu', 'stem')?.id, 'wu-stem');
  assert.equal(resolveBaziSymbolFromText('午 Wu', 'branch')?.id, 'wu-branch');
  assert.equal(resolveBaziSymbolFromText('寅 Yin')?.id, 'yin');
  assert.equal(filterBaziSymbols('earth', 'naga').length, 1);
});
