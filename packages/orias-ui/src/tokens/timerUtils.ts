/**
 * Pure timer & Pomodoro state math, clock formatting, Time-Timer pie wedge geometry,
 * and 5x7 Starlight Dot Matrix glyph definitions for Orias Timer Suite.
 */

export type OriasTimerStyle =
  | 'hourglass'
  | 'flip'
  | 'wedge'
  | 'orbit'
  | 'potion'
  | 'candle'
  | 'zen'
  | 'matrix';

export type OriasTimerMode = 'countdown' | 'pomodoro' | 'stopwatch';
export type OriasPomodoroPhase = 'focus' | 'short-break' | 'long-break';
export type OriasTimerStatus = 'idle' | 'running' | 'paused' | 'completed';
export type OriasTimerSize = 'compact' | 'md' | 'lg';

export interface OriasPomodoroConfig {
  focusSeconds: number;
  shortBreakSeconds: number;
  longBreakSeconds: number;
  longBreakEvery: number;
}

export const DEFAULT_POMODORO_CONFIG: OriasPomodoroConfig = {
  focusSeconds: 25 * 60,
  shortBreakSeconds: 5 * 60,
  longBreakSeconds: 15 * 60,
  longBreakEvery: 4,
};

export interface FormattedTimerParts {
  hours: string;
  minutes: string;
  seconds: string;
  showHours: boolean;
  display: string;
  /** 4 main digits [m1, m2, s1, s2] (or [h1, h2, m1, m2] when >= 1 hour) */
  fourDigits: [string, string, string, string];
}

/**
 * Formats milliseconds cleanly into MM:SS or HH:MM:SS for tabular & flip/matrix faces.
 * Uses ceil on countdown so 00:01 displays cleanly until 0ms; floor on stopwatch.
 */
export function formatTimerClock(
  ms: number,
  mode: OriasTimerMode = 'countdown'
): FormattedTimerParts {
  const safeMs = Math.max(0, Number.isFinite(ms) ? ms : 0);
  const totalSec =
    mode === 'stopwatch'
      ? Math.floor(safeMs / 1000)
      : Math.ceil(safeMs / 1000);

  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  const hours = String(h).padStart(2, '0');
  const minutes = String(m).padStart(2, '0');
  const seconds = String(s).padStart(2, '0');
  const showHours = h > 0;

  const display = showHours
    ? `${hours}:${minutes}:${seconds}`
    : `${minutes}:${seconds}`;

  const fourDigits: [string, string, string, string] = showHours
    ? [hours[0], hours[1], minutes[0], minutes[1]]
    : [minutes[0], minutes[1], seconds[0], seconds[1]];

  return {
    hours,
    minutes,
    seconds,
    showHours,
    display,
    fourDigits,
  };
}

/**
 * Computes normalized progress in [0, 1].
 * - Countdown / Pomodoro: elapsed fraction (0 at start -> 1 at finish).
 * - Stopwatch: smooth 60-second sweeping cycle fraction for visual dials.
 */
export function computeTimerProgress(
  currentMs: number,
  totalMs: number,
  mode: OriasTimerMode
): number {
  const safeCur = Math.max(0, Number.isFinite(currentMs) ? currentMs : 0);
  if (mode === 'stopwatch') {
    const cycleMs = 60_000;
    return Number((((safeCur % cycleMs) / cycleMs)).toFixed(4));
  }
  const safeTotal = Math.max(1, Number.isFinite(totalMs) ? totalMs : 1);
  const elapsed = safeTotal - Math.min(safeTotal, safeCur);
  return Number(Math.max(0, Math.min(1, elapsed / safeTotal)).toFixed(4));
}

/**
 * Computes the next Pomodoro phase and duration after a phase finishes.
 */
export function getNextPomodoroPhase(
  currentPhase: OriasPomodoroPhase,
  completedFocusCount: number,
  config: OriasPomodoroConfig = DEFAULT_POMODORO_CONFIG
): {
  nextPhase: OriasPomodoroPhase;
  nextDurationSeconds: number;
  nextFocusCount: number;
} {
  if (currentPhase === 'focus') {
    const nextFocusCount = completedFocusCount + 1;
    const isLongBreak =
      nextFocusCount % Math.max(1, config.longBreakEvery) === 0;
    return {
      nextPhase: isLongBreak ? 'long-break' : 'short-break',
      nextDurationSeconds: isLongBreak
        ? config.longBreakSeconds
        : config.shortBreakSeconds,
      nextFocusCount,
    };
  }

  return {
    nextPhase: 'focus',
    nextDurationSeconds: config.focusSeconds,
    nextFocusCount: completedFocusCount,
  };
}

export function getPomodoroPhaseMeta(phase: OriasPomodoroPhase): {
  label: string;
  shortLabel: string;
  accentHex: string;
  softBg: string;
} {
  if (phase === 'short-break') {
    return {
      label: 'Istirahat Pendek',
      shortLabel: 'Rehat',
      accentHex: '#49A6F2',
      softBg: '#E5F4FF',
    };
  }
  if (phase === 'long-break') {
    return {
      label: 'Istirahat Panjang',
      shortLabel: 'Rehat Panjang',
      accentHex: '#E5B800',
      softBg: '#FFF8D4',
    };
  }
  return {
    label: 'Sesi Fokus',
    shortLabel: 'Fokus',
    accentHex: '#5227CC',
    softBg: '#EFEAFE',
  };
}

/**
 * Builds an SVG pie-wedge sector path starting at 12 o'clock sweeping clockwise
 * by `fraction` (0..1) — used by the Irisan Waktu (Time Timer) face.
 */
export function buildWedgeSectorPath(
  cx: number,
  cy: number,
  radius: number,
  fraction: number
): string {
  const f = Math.max(0, Math.min(1, fraction));
  if (f <= 0.0005) return '';
  if (f >= 0.9995) {
    // Full circle as two semicircles so SVG arc never degenerates
    return `M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 1 ${cx} ${cy + radius} A ${radius} ${radius} 0 1 1 ${cx} ${cy - radius} Z`;
  }
  const angleRad = f * Math.PI * 2 - Math.PI / 2;
  const endX = cx + radius * Math.cos(angleRad);
  const endY = cy + radius * Math.sin(angleRad);
  const largeArc = f > 0.5 ? 1 : 0;
  return `M ${cx} ${cy} L ${cx} ${cy - radius} A ${radius} ${radius} 0 ${largeArc} 1 ${endX.toFixed(2)} ${endY.toFixed(2)} Z`;
}

/**
 * Crisp 5x7 Starlight Dot Matrix bitmap font for digits 0-9.
 */
export const DOT_MATRIX_DIGITS: Record<string, readonly string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
};
