import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MBTI_GROUP_META,
  MBTI_GROUP_ORDER,
  ORIAS_MBTI_BY_CODE,
  ORIAS_MBTI_CHARACTERS,
  filterMbtiCharacters,
  getMbtiCharacter,
  getMbtiCharactersByGroup,
} from '../../../lib/catalogs/Typology/typology';

test('catalog defines exactly 16 unique MBTI characters across 4 balanced groups', () => {
  assert.equal(ORIAS_MBTI_CHARACTERS.length, 16);

  const codes = new Set(ORIAS_MBTI_CHARACTERS.map((c) => c.code));
  assert.equal(codes.size, 16);

  for (const group of MBTI_GROUP_ORDER) {
    const members = getMbtiCharactersByGroup(group);
    assert.equal(members.length, 4, `Group ${group} must have 4 MBTI types`);
    assert.ok(MBTI_GROUP_META[group].primaryHex.startsWith('#'));
  }
});

test('group color assignments match purple analyst, green diplomat, blue sentinel, yellow explorer', () => {
  assert.equal(MBTI_GROUP_META.analyst.colorLabel, 'Ungu');
  assert.equal(MBTI_GROUP_META.diplomat.colorLabel, 'Hijau');
  assert.equal(MBTI_GROUP_META.sentinel.colorLabel, 'Biru');
  assert.equal(MBTI_GROUP_META.explorer.colorLabel, 'Kuning');

  assert.equal(ORIAS_MBTI_BY_CODE.INTJ.group, 'analyst');
  assert.equal(ORIAS_MBTI_BY_CODE.ENFJ.group, 'diplomat');
  assert.equal(ORIAS_MBTI_BY_CODE.ISTJ.group, 'sentinel');
  assert.equal(ORIAS_MBTI_BY_CODE.ESTP.group, 'explorer');
});

test('each MBTI character has a unique top costume and signature prop', () => {
  const tops = new Set(ORIAS_MBTI_CHARACTERS.map((c) => c.costume.top));
  const props = new Set(ORIAS_MBTI_CHARACTERS.map((c) => c.costume.prop));
  const hairs = new Set(ORIAS_MBTI_CHARACTERS.map((c) => c.costume.hair));

  assert.equal(tops.size, 16, 'Every MBTI type must have a unique top costume');
  assert.equal(props.size, 16, 'Every MBTI type must have a unique hand prop');
  assert.equal(hairs.size, 16, 'Every MBTI type must have a unique hairstyle');

  // Verify specific user examples
  assert.equal(ORIAS_MBTI_BY_CODE.ISTJ.costume.top, 'formal-shirt-tie');
  assert.equal(ORIAS_MBTI_BY_CODE.ESTP.costume.top, 'rebel-biker-jacket');
  assert.equal(ORIAS_MBTI_BY_CODE.ESTP.costume.eyewear, 'rebel-shades');
  assert.equal(ORIAS_MBTI_BY_CODE.ESTP.costume.footwear, 'rebel-hightops');
  assert.equal(ORIAS_MBTI_BY_CODE.ENFJ.costume.top, 'diplomat-tunic');
});

test('getMbtiCharacter and filterMbtiCharacters handle queries and case normalization', () => {
  assert.equal(getMbtiCharacter('estp')?.code, 'ESTP');
  assert.equal(getMbtiCharacter(' EnFj ')?.code, 'ENFJ');
  assert.equal(getMbtiCharacter('UNKNOWN'), undefined);

  assert.equal(filterMbtiCharacters({ group: 'explorer' }).length, 4);
  assert.equal(filterMbtiCharacters({ query: 'rebel' }).length, 1);
  assert.equal(filterMbtiCharacters({ query: 'rebel' })[0].code, 'ESTP');
  assert.equal(filterMbtiCharacters({ group: 'sentinel', query: 'kemeja' })[0].code, 'ISTJ');
});
