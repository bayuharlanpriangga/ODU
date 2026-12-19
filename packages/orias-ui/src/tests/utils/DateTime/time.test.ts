import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clockDegToPoint,
  formatOriasTime,
  getCelestialSkyPhase,
  parseOriasTime,
  pointToClockDeg,
  pointerToClockHour,
  pointerToClockMinute,
} from '../../../lib/utils/DateTime/time.ts';

test('parseOriasTime and formatOriasTime support 24h and 12h formats accurately', () => {
  const t1 = parseOriasTime('04:27');
  assert.deepEqual(t1, { hours: 4, minutes: 27 });
  assert.equal(formatOriasTime(t1, '24h'), '04:27');
  assert.equal(formatOriasTime(t1, '12h'), '04:27 AM');

  const t2 = parseOriasTime('2:15 PM');
  assert.deepEqual(t2, { hours: 14, minutes: 15 });
  assert.equal(formatOriasTime(t2, '24h'), '14:15');
  assert.equal(formatOriasTime(t2, '12h'), '02:15 PM');

  assert.equal(parseOriasTime('25:99'), null);
});

test('getCelestialSkyPhase classifies Fajar, Siang, Senja, and Malam accurately', () => {
  assert.equal(getCelestialSkyPhase(6).id, 'fajar');
  assert.equal(getCelestialSkyPhase(12).id, 'siang');
  assert.equal(getCelestialSkyPhase(17).id, 'senja');
  assert.equal(getCelestialSkyPhase(22).id, 'malam');
  assert.equal(getCelestialSkyPhase(2).id, 'malam');
});

test('Clock dial polar angle math maps 12/3/6/9 o-clock and dual-ring hours cleanly', () => {
  assert.equal(Math.round(pointToClockDeg(0, -100)), 0); // 12 o'clock
  assert.equal(Math.round(pointToClockDeg(100, 0)), 90); // 3 o'clock
  assert.equal(Math.round(pointToClockDeg(0, 100)), 180); // 6 o'clock
  assert.equal(Math.round(pointToClockDeg(-100, 0)), 270); // 9 o'clock

  const topPt = clockDegToPoint(0, 110, 110, 80);
  assert.ok(Math.abs(topPt.x - 110) < 0.01 && Math.abs(topPt.y - 30) < 0.01);

  // Outer ring at 3 o'clock => 3, Inner ring at 3 o'clock => 15
  assert.equal(pointerToClockHour(80, 0, 0.9, '24h'), 3);
  assert.equal(pointerToClockHour(45, 0, 0.5, '24h'), 15);
  // Inner ring at 12 o'clock => 00, Outer ring at 12 o'clock => 12
  assert.equal(pointerToClockHour(0, -45, 0.5, '24h'), 0);
  assert.equal(pointerToClockHour(0, -80, 0.9, '24h'), 12);
  // Minutes at 3 o'clock => 15, 6 o'clock => 30
  assert.equal(pointerToClockMinute(100, 0), 15);
  assert.equal(pointerToClockMinute(0, 100), 30);
});
