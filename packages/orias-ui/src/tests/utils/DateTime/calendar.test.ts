import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addCalendarMonths,
  buildMonthGrid,
  compareCalendarDays,
  createCalendarDate,
  formatOriasDate,
  formatOriasDateRange,
  getCalendarDaysDifference,
  isDateDisabled,
  isDateInRange,
  isSameCalendarDay,
  toCalendarIsoKey,
} from '../../../lib/utils/DateTime/calendar';

test('buildMonthGrid always produces 42 cells aligned to Monday or Sunday start', () => {
  // November 2026 starts on Sunday (Nov 1, 2026 = Sunday)
  const monGrid = buildMonthGrid(2026, 10, {
    weekStartsOn: 1,
    today: createCalendarDate(2026, 10, 28),
  });
  assert.equal(monGrid.length, 42);
  assert.equal(monGrid[0].date.getDay(), 1); // Monday
  assert.equal(monGrid[6].isoKey, '2026-11-01');
  assert.equal(monGrid[6].isCurrentMonth, true);
  assert.ok(monGrid.some((c) => c.isoKey === '2026-11-28' && c.isToday));

  const sunGrid = buildMonthGrid(2026, 10, { weekStartsOn: 0 });
  assert.equal(sunGrid.length, 42);
  assert.equal(sunGrid[0].isoKey, '2026-11-01');
  assert.equal(sunGrid[0].isCurrentMonth, true);
});

test('buildMonthGrid handles leap year February accurately', () => {
  const feb2024 = buildMonthGrid(2024, 1, { weekStartsOn: 1 });
  assert.ok(feb2024.some((c) => c.isoKey === '2024-02-29' && c.isCurrentMonth));

  const feb2026 = buildMonthGrid(2026, 1, { weekStartsOn: 1 });
  assert.ok(!feb2026.some((c) => c.isoKey === '2026-02-29'));
});

test('date comparisons, range inclusion, and min/max disabling work accurately', () => {
  const d1 = createCalendarDate(2026, 10, 10);
  const d2 = createCalendarDate(2026, 10, 15);
  const d3 = createCalendarDate(2026, 10, 20);

  assert.equal(isSameCalendarDay(d1, createCalendarDate(2026, 10, 10)), true);
  assert.equal(compareCalendarDays(d1, d2), -1);
  assert.equal(compareCalendarDays(d3, d2), 1);
  assert.equal(isDateInRange(d2, d1, d3), true);
  assert.equal(isDateInRange(d2, d3, d1), true);
  assert.equal(isDateInRange(createCalendarDate(2026, 10, 25), d1, d3), false);

  assert.equal(isDateDisabled(createCalendarDate(2026, 10, 9), d1, d3), true);
  assert.equal(isDateDisabled(d2, d1, d3), false);
  assert.equal(isDateDisabled(createCalendarDate(2026, 10, 21), d1, d3), true);
  assert.equal(getCalendarDaysDifference(d1, d3), 11);
});

test('addCalendarMonths and Indonesian date/range formatters format cleanly', () => {
  const dec = addCalendarMonths(createCalendarDate(2026, 10, 28), 1);
  assert.equal(toCalendarIsoKey(dec), '2026-12-01');

  const d = createCalendarDate(2026, 10, 28);
  assert.equal(formatOriasDate(d, 'short'), '28 Nov 2026');
  assert.equal(formatOriasDate(d, 'long'), 'Sabtu, 28 November 2026');

  assert.equal(
    formatOriasDateRange({
      start: createCalendarDate(2026, 10, 12),
      end: createCalendarDate(2026, 10, 20),
    }),
    '12 Nov 2026 – 20 Nov 2026'
  );
  assert.equal(
    formatOriasDateRange({ start: d, end: d }),
    '28 Nov 2026'
  );
});
