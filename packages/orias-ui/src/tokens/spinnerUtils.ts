/**
 * Pure random-selection math, weighted probability, exact Crystal Wheel landing
 * angles, SVG wedge slice geometry, and shuffle helpers for Orias Spinner Suite.
 */

export type OriasSpinnerStyle =
  | 'crystal-wheel'
  | 'arcane-gachapon'
  | 'mystic-card-draw'
  | 'lucky-reel'
  | 'crystal-vortex-draw'
  | 'oracle-coin-cube';

export interface OriasSpinnerEntry {
  id: string;
  label: string;
  weight?: number;
  color?: string;
}

export interface ComputedWheelSegment {
  id: string;
  label: string;
  index: number;
  weight: number;
  startDeg: number;
  endDeg: number;
  midDeg: number;
  spanDeg: number;
  fill: string;
  textColor: string;
}

export const ORIAS_WHEEL_PALETTE: readonly { fill: string; textColor: string }[] = [
  { fill: '#5227CC', textColor: '#FFFFFF' },
  { fill: '#49A6F2', textColor: '#FFFFFF' },
  { fill: '#FFD426', textColor: '#1A1429' },
  { fill: '#7C5AF0', textColor: '#FFFFFF' },
  { fill: '#93D2FF', textColor: '#1A1429' },
  { fill: '#3B1899', textColor: '#FFFFFF' },
  { fill: '#FFE47A', textColor: '#1A1429' },
  { fill: '#0A549E', textColor: '#FFFFFF' },
];

/**
 * Picks a winner index using entry weights (default weight = 1).
 */
export function pickWeightedWinnerIndex(
  entries: readonly OriasSpinnerEntry[],
  rng: () => number = Math.random
): number {
  if (entries.length === 0) return -1;
  const weights = entries.map((e) =>
    Number.isFinite(e.weight) && (e.weight as number) > 0 ? (e.weight as number) : 1
  );
  const total = weights.reduce((sum, w) => sum + w, 0);
  const threshold = Math.max(0, Math.min(0.9999999, rng())) * total;

  let acc = 0;
  for (let i = 0; i < weights.length; i += 1) {
    acc += weights[i];
    if (threshold < acc) return i;
  }
  return entries.length - 1;
}

/**
 * Computes angular segments (0..360 deg clockwise from 12 o'clock) for the Crystal Wheel.
 */
export function computeWheelSegments(
  entries: readonly OriasSpinnerEntry[]
): ComputedWheelSegment[] {
  if (entries.length === 0) return [];
  const weights = entries.map((e) =>
    Number.isFinite(e.weight) && (e.weight as number) > 0 ? (e.weight as number) : 1
  );
  const total = weights.reduce((sum, w) => sum + w, 0);

  let cursor = 0;
  return entries.map((entry, index) => {
    const spanDeg = (weights[index] / total) * 360;
    const startDeg = cursor;
    const endDeg = cursor + spanDeg;
    const midDeg = startDeg + spanDeg / 2;
    cursor = endDeg;

    const palette = ORIAS_WHEEL_PALETTE[index % ORIAS_WHEEL_PALETTE.length];
    return {
      id: entry.id,
      label: entry.label,
      index,
      weight: weights[index],
      startDeg,
      endDeg,
      midDeg,
      spanDeg,
      fill: entry.color ?? palette.fill,
      textColor: entry.color ? '#FFFFFF' : palette.textColor,
    };
  });
}

/**
 * Computes exact final clockwise rotation in degrees so the fixed 12 o'clock pointer
 * lands inside the winning segment (with a slight natural jitter inside the slice).
 */
export function computeWheelStopRotation(
  currentDeg: number,
  winnerSegment: ComputedWheelSegment,
  extraSpins = 6,
  rng: () => number = Math.random
): number {
  const safeSpins = Math.max(2, Math.round(extraSpins));
  const jitter = (rng() - 0.5) * winnerSegment.spanDeg * 0.56;
  const targetAngleInWheel = winnerSegment.midDeg + jitter;
  // Rotating wheel clockwise by R moves wheel angle A to (A + R) mod 360.
  // We want (targetAngleInWheel + R) mod 360 === 0 -> R mod 360 === (360 - target) mod 360.
  const desiredMod = ((360 - (targetAngleInWheel % 360)) + 360) % 360;
  const currentMod = ((currentDeg % 360) + 360) % 360;
  const deltaMod = (desiredMod - currentMod + 360) % 360;
  return currentDeg + safeSpins * 360 + deltaMod;
}

/**
 * Determines which segment index currently sits under the fixed 12 o'clock pointer
 * at a given clockwise wheel rotation (used to flick the pointer needle on peg crossings!).
 */
export function getSegmentIndexAtPointer(
  rotationDeg: number,
  segments: readonly ComputedWheelSegment[]
): number {
  if (segments.length === 0) return -1;
  const pointerAngleInWheel = ((360 - (rotationDeg % 360)) + 360) % 360;
  for (let i = 0; i < segments.length; i += 1) {
    if (
      pointerAngleInWheel >= segments[i].startDeg &&
      pointerAngleInWheel < segments[i].endDeg
    ) {
      return i;
    }
  }
  return segments.length - 1;
}

/**
 * Generates an SVG wedge slice path starting clockwise from 12 o'clock.
 */
export function describeWheelSlicePath(
  cx: number,
  cy: number,
  radius: number,
  startDeg: number,
  endDeg: number
): string {
  const span = Math.max(0, endDeg - startDeg);
  if (span <= 0.01) return '';
  if (span >= 359.99) {
    return `M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 1 ${cx} ${cy + radius} A ${radius} ${radius} 0 1 1 ${cx} ${cy - radius} Z`;
  }
  const startRad = ((startDeg - 90) * Math.PI) / 180;
  const endRad = ((endDeg - 90) * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);
  const largeArc = span > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

export const ORIAS_MIN_SPIN_DURATION_MS = 1000;
export const ORIAS_MAX_SPIN_DURATION_MS = 15000;

export const ORIAS_DURATION_PRESETS: readonly {
  id: string;
  label: string;
  shortLabel: string;
  durationMs: number;
}[] = [
  { id: 'kilat', label: 'Kilat', shortLabel: '1.5d', durationMs: 1500 },
  { id: 'normal', label: 'Normal', shortLabel: '3.5d', durationMs: 3500 },
  { id: 'dramatis', label: 'Dramatis', shortLabel: '6d', durationMs: 6000 },
  { id: 'tegang', label: 'Tegang', shortLabel: '10d', durationMs: 10000 },
];

/**
 * Clamps a requested spin/gacha duration in milliseconds to a safe playable range.
 */
export function clampSpinDurationMs(durationMs: number): number {
  if (!Number.isFinite(durationMs)) return 3500;
  return Math.min(
    ORIAS_MAX_SPIN_DURATION_MS,
    Math.max(ORIAS_MIN_SPIN_DURATION_MS, Math.round(durationMs))
  );
}

/**
 * Returns the recommended default spin duration (ms) for each Orias Undian style.
 */
export function getDefaultSpinDurationMs(style: OriasSpinnerStyle): number {
  switch (style) {
    case 'crystal-wheel':
      return 3900;
    case 'arcane-gachapon':
      return 2800;
    case 'mystic-card-draw':
      return 2800;
    case 'lucky-reel':
      return 3500;
    case 'crystal-vortex-draw':
      return 3800;
    case 'oracle-coin-cube':
      return 2400;
  }
}

/**
 * Clamps requested Mystic Card Draw count into [1, 5] and available entry count.
 */
export function clampCardDrawCount(count: number, maxEntries = 5): number {
  const cap = Math.max(1, Math.min(5, maxEntries));
  if (!Number.isFinite(count)) return 1;
  return Math.min(cap, Math.max(1, Math.round(count)));
}

/**
 * Picks up to `count` unique weighted winners without replacement (great for Tarot 1-5 card spreads).
 */
export function pickWeightedUniqueWinners(
  entries: readonly OriasSpinnerEntry[],
  count: number,
  rng: () => number = Math.random
): OriasSpinnerEntry[] {
  if (entries.length === 0) return [];
  const targetCount = Math.min(entries.length, Math.max(1, Math.round(count)));
  const pool = [...entries];
  const picked: OriasSpinnerEntry[] = [];

  for (let i = 0; i < targetCount && pool.length > 0; i += 1) {
    const idx = pickWeightedWinnerIndex(pool, rng);
    if (idx < 0) break;
    picked.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return picked;
}

const TAROT_SPREAD_TITLES: Record<number, readonly string[]> = {
  1: ['Kartu Takdir'],
  2: ['Energi Inti', 'Cerminan'],
  3: ['Masa Lalu', 'Masa Kini', 'Masa Depan'],
  4: ['Akar', 'Tantangan', 'Panduan', 'Hasil'],
  5: ['Inti', 'Masa Lalu', 'Masa Kini', 'Masa Depan', 'Takdir Akhir'],
};

export const ROMAN_CARD_NUMERALS = ['I', 'II', 'III', 'IV', 'V'] as const;

/**
 * Returns a mystical slot label for Mystic Card Draw (supports both Tarot spreads & Gacha pulls).
 */
export function getCardSpreadSlotLabel(slotIndex: number, totalCount: number): string {
  const safeTotal = clampCardDrawCount(totalCount, 5);
  const labels = TAROT_SPREAD_TITLES[safeTotal];
  return labels?.[slotIndex] ?? `Kartu ${slotIndex + 1}`;
}

/**
 * Non-mutating Fisher-Yates shuffle for randomizing entry order.
 */
export function shuffleEntries<T>(
  list: readonly T[],
  rng: () => number = Math.random
): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
