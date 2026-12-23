import test from 'node:test';
import assert from 'node:assert/strict';
import {
  angularDistance,
  buildEqualHouseCusps,
  computeBirthChartAspects,
  computeSynastryAspects,
  computeSynastryHouseOverlays,
  eclipticToWheelPoint,
  longitudeToSignDegree,
  resolveHouseNumber,
  resolvePlanetLayouts,
} from '../../../lib/utils/Metaphysics/astrology.ts';

test('longitudeToSignDegree maps 0-360 longitudes to exact zodiac signs and degrees', () => {
  const aries = longitudeToSignDegree(14.5);
  assert.equal(aries.signId, 'aries');
  assert.equal(aries.degree, 14);
  assert.equal(aries.minutes, 30);

  const leo = longitudeToSignDegree(135.25);
  assert.equal(leo.signId, 'leo');
  assert.equal(leo.degree, 15);

  const pisces = longitudeToSignDegree(359);
  assert.equal(pisces.signId, 'pisces');
  assert.equal(pisces.degree, 29);
});

test('eclipticToWheelPoint places AC at 9 o-clock, IC at 6, DC at 3, MC at 12', () => {
  const asc = 120; // 0° Leo Rising
  const cx = 250;
  const cy = 250;
  const r = 100;

  const ac = eclipticToWheelPoint(asc, asc, cx, cy, r);
  assert.ok(Math.abs(ac.x - 150) < 0.01 && Math.abs(ac.y - 250) < 0.01);

  const ic = eclipticToWheelPoint(asc + 90, asc, cx, cy, r);
  assert.ok(Math.abs(ic.x - 250) < 0.01 && Math.abs(ic.y - 350) < 0.01);

  const dc = eclipticToWheelPoint(asc + 180, asc, cx, cy, r);
  assert.ok(Math.abs(dc.x - 350) < 0.01 && Math.abs(dc.y - 250) < 0.01);

  const mc = eclipticToWheelPoint(asc + 270, asc, cx, cy, r);
  assert.ok(Math.abs(mc.x - 250) < 0.01 && Math.abs(mc.y - 150) < 0.01);
});

test('resolvePlanetLayouts separates tight conjunctions while preserving true longitude and house', () => {
  const cusps = buildEqualHouseCusps(0);
  const layouts = resolvePlanetLayouts(
    [
      { id: 'sun', longitude: 10 },
      { id: 'mercury', longitude: 11 },
      { id: 'venus', longitude: 12 },
    ],
    cusps,
    10
  );

  assert.equal(layouts.length, 3);
  assert.equal(layouts[0].trueLongitude, 10);
  assert.equal(resolveHouseNumber(10, cusps), 1);

  const sep01 = angularDistance(layouts[0].displayLongitude, layouts[1].displayLongitude);
  const sep12 = angularDistance(layouts[1].displayLongitude, layouts[2].displayLongitude);
  assert.ok(sep01 >= 9.5, `Expected >= 9.5 deg separation, got ${sep01}`);
  assert.ok(sep12 >= 9.5, `Expected >= 9.5 deg separation, got ${sep12}`);
});

test('computeBirthChartAspects detects classical aspects accurately and skips node opposition', () => {
  const aspects = computeBirthChartAspects([
    { id: 'sun', longitude: 10 },
    { id: 'moon', longitude: 130 }, // Trine (120°)
    { id: 'mars', longitude: 100 }, // Square to Sun (90°)
    { id: 'jupiter', longitude: 190 }, // Opposition to Sun (180°), Sextile to Moon (60°)
    { id: 'north-node', longitude: 45 },
    { id: 'south-node', longitude: 225 },
  ]);

  assert.ok(aspects.some((a) => a.from === 'sun' && a.to === 'moon' && a.type === 'trine'));
  assert.ok(aspects.some((a) => a.from === 'sun' && a.to === 'mars' && a.type === 'square'));
  assert.ok(aspects.some((a) => a.from === 'sun' && a.to === 'jupiter' && a.type === 'opposition'));
  assert.ok(aspects.some((a) => a.from === 'moon' && a.to === 'jupiter' && a.type === 'sextile'));
  assert.ok(!aspects.some((a) => a.from === 'north-node' && a.to === 'south-node'));
});

test('computeSynastryAspects detects strictly cross-chart aspects sorted by tightest orb', () => {
  const personA = [
    { id: 'sun' as const, longitude: 10 },
    { id: 'venus' as const, longitude: 100 },
  ];
  const personB = [
    { id: 'moon' as const, longitude: 11.2 }, // Conjunction to A Sun (orb 1.2°)
    { id: 'mars' as const, longitude: 133 }, // Trine to A Sun (orb 3.0°)
    { id: 'saturn' as const, longitude: 192.5 }, // Opposition to A Sun (orb 2.5°), Square to A Venus (orb 2.5°)
  ];

  const aspects = computeSynastryAspects(personA, personB, 0.85);
  assert.ok(aspects.length >= 3);
  // Sorted tightest orb first
  assert.equal(aspects[0].fromA, 'sun');
  assert.equal(aspects[0].toB, 'moon');
  assert.equal(aspects[0].type, 'conjunction');
  assert.equal(aspects[0].nature, 'fusion');

  assert.ok(
    aspects.some(
      (a) =>
        a.fromA === 'sun' &&
        a.toB === 'mars' &&
        a.type === 'trine' &&
        a.nature === 'harmonious'
    )
  );
  assert.ok(
    aspects.some(
      (a) =>
        a.fromA === 'sun' &&
        a.toB === 'saturn' &&
        a.type === 'opposition' &&
        a.nature === 'challenging'
    )
  );
});

test('computeSynastryHouseOverlays resolves which inner house each partner planet falls into', () => {
  const cuspsA = buildEqualHouseCusps(120); // 0° Leo Rising -> House 1 = 120..150, House 7 = 300..330
  const overlays = computeSynastryHouseOverlays(
    [
      { id: 'sun', longitude: 135 }, // House 1 of A
      { id: 'venus', longitude: 315 }, // House 7 of A
    ],
    cuspsA
  );

  assert.equal(overlays.length, 2);
  assert.equal(overlays[0].houseInPartner, 1);
  assert.equal(overlays[1].houseInPartner, 7);
});
