import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASTROLOGY_ELEMENT_META,
  ORIAS_ASTROLOGY_ICONS,
  ORIAS_ASTROLOGY_PLANETS,
  ORIAS_ASTROLOGY_SIGNS,
  filterAstrologyIcons,
  getAstrologyIconById,
  getZodiacSignsByElement,
} from '../../../lib/catalogs/Metaphysics/astrology.ts';

test('ORIAS_ASTROLOGY_ICONS contains 15 celestial bodies/points and 12 zodiac signs with unique IDs', () => {
  assert.equal(ORIAS_ASTROLOGY_PLANETS.length, 15);
  assert.equal(ORIAS_ASTROLOGY_SIGNS.length, 12);
  assert.equal(ORIAS_ASTROLOGY_ICONS.length, 27);

  const uniqueIds = new Set(ORIAS_ASTROLOGY_ICONS.map((icon) => icon.id));
  assert.equal(uniqueIds.size, 27);
});

test('Required special bodies (North Node, Chiron, Lilith, Fortune) are included and resolvable', () => {
  for (const id of ['mercury', 'north-node', 'south-node', 'chiron', 'lilith', 'fortune']) {
    const found = getAstrologyIconById(id);
    assert.ok(found, `Expected astrology icon ${id}`);
    assert.equal(found.group, 'planet');
  }
});

test('All 12 zodiac signs map evenly across 4 elements (3 per element) with element-matched palettes', () => {
  for (const element of ['api', 'bumi', 'udara', 'air'] as const) {
    const signs = getZodiacSignsByElement(element);
    assert.equal(signs.length, 3);
    for (const sign of signs) {
      assert.equal(sign.palette.stroke, ASTROLOGY_ELEMENT_META[element].palette.stroke);
      assert.equal(sign.palette.fill, ASTROLOGY_ELEMENT_META[element].palette.fill);
    }
  }
});

test('filterAstrologyIcons filters accurately by group, element, and search query', () => {
  assert.equal(filterAstrologyIcons('planet').length, 15);
  assert.equal(filterAstrologyIcons('sign').length, 12);
  assert.equal(filterAstrologyIcons('sign', '', 'api').length, 3);
  assert.equal(filterAstrologyIcons('planet', 'chiron').length, 1);
  assert.equal(filterAstrologyIcons('sign', 'leo').length, 1);
});
