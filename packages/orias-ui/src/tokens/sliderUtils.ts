/**
 * Pure math helpers for OriasSlider (single & dual-thumb range snapping, clamping,
 * percentage projection, thumb star rotation, and active milestone detection).
 */

export type OriasSliderTone = 'prism' | 'royal' | 'ice' | 'citrine';
export type OriasSliderSize = 'sm' | 'md' | 'lg';

export interface OriasSliderMark {
  value: number;
  label?: string;
}

/**
 * Snaps a raw numeric value onto the nearest step grid within [min, max].
 */
export function snapSliderValue(
  raw: number,
  min: number,
  max: number,
  step = 1
): number {
  const safeMin = Number.isFinite(min) ? min : 0;
  const safeMax = Number.isFinite(max) && max > safeMin ? max : safeMin + 100;
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;

  if (!Number.isFinite(raw)) return safeMin;
  const clamped = Math.min(safeMax, Math.max(safeMin, raw));
  const stepsFromMin = Math.round((clamped - safeMin) / safeStep);
  const snapped = safeMin + stepsFromMin * safeStep;

  // Preserve clean floating precision matching step decimals
  const stepStr = String(safeStep);
  const decimals = stepStr.includes('.') ? stepStr.split('.')[1].length : 0;
  const rounded = Number(snapped.toFixed(decimals));
  return Math.min(safeMax, Math.max(safeMin, rounded));
}

/**
 * Converts a slider value into a normalized percentage in [0, 100].
 */
export function sliderValueToPercent(value: number, min: number, max: number): number {
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return 0;
  if (!Number.isFinite(value)) return 0;
  const ratio = (value - min) / (max - min);
  return Math.min(100, Math.max(0, ratio * 100));
}

/**
 * Converts a pointer ratio [0, 1] along the track into a snapped value in [min, max].
 */
export function sliderRatioToValue(
  ratio: number,
  min: number,
  max: number,
  step = 1
): number {
  const safeRatio = Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0;
  const raw = min + safeRatio * (max - min);
  return snapSliderValue(raw, min, max, step);
}

/**
 * Clamps and orders a dual-range tuple [start, end] respecting minGap >= 0.
 */
export function normalizeSliderRange(
  range: readonly [number, number],
  min: number,
  max: number,
  step = 1,
  minGap = 0
): [number, number] {
  const a = snapSliderValue(range[0], min, max, step);
  const b = snapSliderValue(range[1], min, max, step);
  const low = Math.min(a, b);
  const high = Math.max(a, b);
  const safeGap = Math.max(0, Math.min(max - min, minGap));

  if (high - low < safeGap) {
    const adjustedHigh = snapSliderValue(low + safeGap, min, max, step);
    if (adjustedHigh - low >= safeGap) {
      return [low, adjustedHigh];
    }
    const adjustedLow = snapSliderValue(high - safeGap, min, max, step);
    return [adjustedLow, high];
  }
  return [low, high];
}

/**
 * Picks which thumb index (0 = start, 1 = end) should respond to a track click in dual-range mode.
 */
export function pickClosestThumbIndex(
  targetValue: number,
  range: readonly [number, number]
): 0 | 1 {
  const distStart = Math.abs(targetValue - range[0]);
  const distEnd = Math.abs(targetValue - range[1]);
  if (distStart === distEnd) {
    return targetValue >= range[1] ? 1 : 0;
  }
  return distStart < distEnd ? 0 : 1;
}

/**
 * Computes a playful crystal star rotation angle (0..360 deg) for the slider thumb emblem.
 */
export function computeThumbStarAngle(percent: number): number {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(percent) ? percent : 0));
  return Math.round((clamped / 100) * 360);
}
