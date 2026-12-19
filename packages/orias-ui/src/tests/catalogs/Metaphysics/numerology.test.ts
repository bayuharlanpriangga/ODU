import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NUMEROLOGY_GROUP_META,
  ORIAS_NUMEROLOGY_NUMBERS,
  getNumerologyByGroup,
  getNumerologyById,
} from '../../../lib/catalogs/Metaphysics/numerology.ts';

test('ORIAS_NUMEROLOGY_NUMBERS defines 9 core numbers (1-9) and 3 master numbers (11, 22, 33)', () => {
  assert.equal(ORIAS_NUMEROLOGY_NUMBERS.length, 12);
  assert.equal(getNumerologyByGroup('core').length, 9);
  assert.equal(getNumerologyByGroup('master').length, 3);

  const uniqueIds = new Set(ORIAS_NUMEROLOGY_NUMBERS.map((item) => item.id));
  assert.equal(uniqueIds.size, 12);
  assert.ok(NUMEROLOGY_GROUP_META.core.label.includes('1–9'));
  assert.ok(NUMEROLOGY_GROUP_META.master.label.includes('11, 22, 33'));
});

test('getNumerologyById resolves string and numeric inputs cleanly', () => {
  assert.equal(getNumerologyById(1)?.archetype, 'The Solar Pioneer');
  assert.equal(getNumerologyById('7')?.archetype, 'The Astral Mystic');
  assert.equal(getNumerologyById(11)?.group, 'master');
  assert.equal(getNumerologyById('22')?.value, 22);
  assert.equal(getNumerologyById('33')?.archetypeId, 'Mahaguru Penyihir');
  assert.equal(getNumerologyById('99'), undefined);
});
