import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_TZOLKIN_CASTLES,
  ORIAS_TZOLKIN_NAWALS,
  TZOLKIN_CASTLE_COLOR_ORDER,
  TZOLKIN_NAWAL_COLOR_ORDER,
  filterTzolkinNawals,
  getTzolkinCastleById,
  getTzolkinNawalById,
  getTzolkinNawalsByColor,
} from '../../../lib/catalogs/Metaphysics/tzolkin.ts';

test('ORIAS_TZOLKIN_NAWALS contains all 20 unique solar seals split evenly into 4 color families (5 each)', () => {
  assert.equal(ORIAS_TZOLKIN_NAWALS.length, 20);
  const uniqueIds = new Set(ORIAS_TZOLKIN_NAWALS.map((n) => n.id));
  assert.equal(uniqueIds.size, 20);

  for (const color of TZOLKIN_NAWAL_COLOR_ORDER) {
    const group = getTzolkinNawalsByColor(color);
    assert.equal(group.length, 5);
    assert.ok(group.every((n) => n.color === color));
  }
});

test('Specific named nawals (Blue Eagle, Red Serpent, White Wizard, Yellow Sun) resolve with matching color', () => {
  const eagle = getTzolkinNawalById('blue-eagle');
  assert.ok(eagle && eagle.color === 'blue');

  const serpent = getTzolkinNawalById('red-serpent');
  assert.ok(serpent && serpent.color === 'red');

  const wizard = getTzolkinNawalById('white-wizard');
  assert.ok(wizard && wizard.color === 'white');

  const sun = getTzolkinNawalById('yellow-sun');
  assert.ok(sun && sun.color === 'yellow');
});

test('ORIAS_TZOLKIN_CASTLES contains all 5 color-matched castles (Red, White, Blue, Yellow, Green)', () => {
  assert.equal(ORIAS_TZOLKIN_CASTLES.length, 5);
  for (const color of TZOLKIN_CASTLE_COLOR_ORDER) {
    const castle = getTzolkinCastleById(`${color}-castle`);
    assert.ok(castle);
    assert.equal(castle.color, color);
  }

  assert.equal(filterTzolkinNawals('blue', 'eagle').length, 1);
});
