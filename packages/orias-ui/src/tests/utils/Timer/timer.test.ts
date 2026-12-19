import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_POMODORO_CONFIG,
  DOT_MATRIX_DIGITS,
  buildWedgeSectorPath,
  computeTimerProgress,
  formatTimerClock,
  getNextPomodoroPhase,
} from '../../../lib/utils/Timer/timer.ts';

test('formatTimerClock formats countdown and stopwatch durations accurately', () => {
  const cd = formatTimerClock(25 * 60 * 1000, 'countdown');
  assert.equal(cd.display, '25:00');
  assert.deepEqual(cd.fourDigits, ['2', '5', '0', '0']);
  assert.equal(cd.showHours, false);

  const subSecond = formatTimerClock(400, 'countdown');
  assert.equal(subSecond.display, '00:01');

  const sw = formatTimerClock(3665_900, 'stopwatch');
  assert.equal(sw.display, '01:01:05');
  assert.equal(sw.showHours, true);
});

test('computeTimerProgress tracks countdown elapsed ratio and stopwatch 60s cycle', () => {
  assert.equal(computeTimerProgress(10000, 10000, 'countdown'), 0);
  assert.equal(computeTimerProgress(5000, 10000, 'countdown'), 0.5);
  assert.equal(computeTimerProgress(0, 10000, 'countdown'), 1);

  assert.equal(computeTimerProgress(30_000, 60_000, 'stopwatch'), 0.5);
  assert.equal(computeTimerProgress(90_000, 60_000, 'stopwatch'), 0.5);
});

test('getNextPomodoroPhase cycles focus -> short-break and triggers long-break every 4th session', () => {
  const after1 = getNextPomodoroPhase('focus', 0, DEFAULT_POMODORO_CONFIG);
  assert.equal(after1.nextPhase, 'short-break');
  assert.equal(after1.nextFocusCount, 1);

  const afterBreak = getNextPomodoroPhase('short-break', 1, DEFAULT_POMODORO_CONFIG);
  assert.equal(afterBreak.nextPhase, 'focus');
  assert.equal(afterBreak.nextFocusCount, 1);

  const after4 = getNextPomodoroPhase('focus', 3, DEFAULT_POMODORO_CONFIG);
  assert.equal(after4.nextPhase, 'long-break');
  assert.equal(after4.nextFocusCount, 4);
  assert.equal(after4.nextDurationSeconds, DEFAULT_POMODORO_CONFIG.longBreakSeconds);
});

test('buildWedgeSectorPath and DOT_MATRIX_DIGITS produce valid visual geometry', () => {
  assert.equal(buildWedgeSectorPath(100, 100, 80, 0), '');
  assert.ok(buildWedgeSectorPath(100, 100, 80, 0.25).includes('A 80 80 0 0 1'));
  assert.ok(buildWedgeSectorPath(100, 100, 80, 0.75).includes('A 80 80 0 1 1'));
  assert.ok(buildWedgeSectorPath(100, 100, 80, 1).endsWith('Z'));

  for (let d = 0; d <= 9; d += 1) {
    const glyph = DOT_MATRIX_DIGITS[String(d)];
    assert.equal(glyph.length, 7);
    assert.ok(glyph.every((row) => row.length === 5));
  }
});
