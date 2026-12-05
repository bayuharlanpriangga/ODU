/**
 * Pure chart math, Orias 4-color crystal palette mapping, axis scaling,
 * monotone Bezier path generation, and donut arc geometry utilities.
 */

export type OriasChartTone = 'amethyst' | 'ice' | 'citrine' | 'deepIce';

export interface OriasChartSeriesStyle {
  tone: OriasChartTone;
  stroke: string;
  fillStart: string;
  fillEnd: string;
  softBg: string;
  border: string;
  text: string;
}

export const ORIAS_CHART_PALETTE: Record<OriasChartTone, OriasChartSeriesStyle> = {
  amethyst: {
    tone: 'amethyst',
    stroke: '#5227CC',
    fillStart: '#7B57E8',
    fillEnd: '#5227CC',
    softBg: '#F1ECFE',
    border: '#C5B3FA',
    text: '#5227CC',
  },
  ice: {
    tone: 'ice',
    stroke: '#49A6F2',
    fillStart: '#93D2FF',
    fillEnd: '#49A6F2',
    softBg: '#E5F4FF',
    border: '#93D2FF',
    text: '#0A549E',
  },
  citrine: {
    tone: 'citrine',
    stroke: '#E5B800',
    fillStart: '#FFE47A',
    fillEnd: '#FFD426',
    softBg: '#FFF9D6',
    border: '#FFD426',
    text: '#7A5B00',
  },
  deepIce: {
    tone: 'deepIce',
    stroke: '#0A549E',
    fillStart: '#3A83CC',
    fillEnd: '#0A549E',
    softBg: '#E5F1FF',
    border: '#7FB7EC',
    text: '#0A549E',
  },
};

const TONE_ORDER: OriasChartTone[] = ['amethyst', 'ice', 'citrine', 'deepIce'];

export function getOriasSeriesStyle(
  index: number,
  explicitTone?: OriasChartTone
): OriasChartSeriesStyle {
  if (explicitTone && ORIAS_CHART_PALETTE[explicitTone]) {
    return ORIAS_CHART_PALETTE[explicitTone];
  }
  const safeIndex = Math.abs(index) % TONE_ORDER.length;
  return ORIAS_CHART_PALETTE[TONE_ORDER[safeIndex]];
}

export interface NiceYScale {
  min: number;
  max: number;
  step: number;
  ticks: number[];
}

/**
 * Computes clean, human-readable Y-axis ticks starting at 0 for non-negative datasets.
 */
export function computeNiceYScale(
  values: readonly number[],
  desiredIntervals = 4
): NiceYScale {
  const intervals = Math.max(2, Math.round(desiredIntervals));
  const finite = values.filter((v) => Number.isFinite(v) && v >= 0);
  const rawMax = finite.length > 0 ? Math.max(...finite) : 0;

  if (rawMax <= 0) {
    const step = 25;
    const ticks = Array.from({ length: intervals + 1 }, (_, i) => i * step);
    return { min: 0, max: step * intervals, step, ticks };
  }

  const roughStep = rawMax / intervals;
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const fraction = roughStep / magnitude;

  let niceFraction: number;
  if (fraction <= 1) niceFraction = 1;
  else if (fraction <= 2) niceFraction = 2;
  else if (fraction <= 2.5) niceFraction = 2.5;
  else if (fraction <= 5) niceFraction = 5;
  else niceFraction = 10;

  const step = niceFraction * magnitude;
  const max = Math.ceil(rawMax / step) * step;
  const count = Math.max(1, Math.round(max / step));
  const ticks = Array.from({ length: count + 1 }, (_, i) =>
    Number((i * step).toFixed(6))
  );

  return { min: 0, max: ticks[ticks.length - 1], step, ticks };
}

export interface ChartPoint2D {
  x: number;
  y: number;
}

/**
 * Builds a smooth Fritsch-Carlson monotone cubic Bezier SVG line path
 * (prevents artificial overshoot below baseline or past peaks) plus closed area fill path.
 */
export function buildSmoothAreaPath(
  points: readonly ChartPoint2D[],
  baselineY: number
): { linePath: string; areaPath: string } {
  if (points.length === 0) {
    return { linePath: '', areaPath: '' };
  }
  const fmt = (n: number) => Number(n.toFixed(2));

  if (points.length === 1) {
    const p = points[0];
    const linePath = `M ${fmt(p.x)} ${fmt(p.y)}`;
    return {
      linePath,
      areaPath: `${linePath} L ${fmt(p.x)} ${fmt(baselineY)} Z`,
    };
  }

  const n = points.length;
  const dx: number[] = [];
  const dy: number[] = [];
  const slopes: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    const deltaX = Math.max(0.0001, points[i + 1].x - points[i].x);
    const deltaY = points[i + 1].y - points[i].y;
    dx.push(deltaX);
    dy.push(deltaY);
    slopes.push(deltaY / deltaX);
  }

  const tangents: number[] = new Array(n).fill(0);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];

  for (let i = 1; i < n - 1; i++) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      tangents[i] = (slopes[i - 1] + slopes[i]) / 2;
    }
  }

  // Clamp tangents for strict monotonicity
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(slopes[i]) < 1e-6) {
      tangents[i] = 0;
      tangents[i + 1] = 0;
    } else {
      const a = tangents[i] / slopes[i];
      const b = tangents[i + 1] / slopes[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const scale = 3 / h;
        tangents[i] = scale * a * slopes[i];
        tangents[i + 1] = scale * b * slopes[i];
      }
    }
  }

  let linePath = `M ${fmt(points[0].x)} ${fmt(points[0].y)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const stepX = dx[i] / 3;
    const cp1x = p0.x + stepX;
    const cp1y = p0.y + tangents[i] * stepX;
    const cp2x = p1.x - stepX;
    const cp2y = p1.y - tangents[i + 1] * stepX;
    linePath += ` C ${fmt(cp1x)} ${fmt(cp1y)}, ${fmt(cp2x)} ${fmt(cp2y)}, ${fmt(p1.x)} ${fmt(p1.y)}`;
  }

  const first = points[0];
  const last = points[n - 1];
  const areaPath = `${linePath} L ${fmt(last.x)} ${fmt(baselineY)} L ${fmt(first.x)} ${fmt(baselineY)} Z`;

  return { linePath, areaPath };
}

export interface DonutSliceInput {
  id: string;
  label: string;
  value: number;
  tone?: OriasChartTone;
}

export interface ComputedDonutSegment {
  id: string;
  label: string;
  value: number;
  percentage: number;
  style: OriasChartSeriesStyle;
  dashLength: number;
  dashGap: number;
  dashOffset: number;
  startAngleDeg: number;
  endAngleDeg: number;
}

/**
 * Computes stroke-dasharray / stroke-dashoffset geometry for SVG crystal donut rings.
 */
export function computeDonutSegments(
  slices: readonly DonutSliceInput[],
  radius: number,
  gapPx = 5
): { total: number; circumference: number; segments: ComputedDonutSegment[] } {
  const safeRadius = Math.max(1, radius);
  const circumference = 2 * Math.PI * safeRadius;
  const sanitized = slices.map((s) => ({
    ...s,
    value: Number.isFinite(s.value) && s.value > 0 ? s.value : 0,
  }));
  const total = sanitized.reduce((sum, s) => sum + s.value, 0);

  if (total <= 0) {
    return { total: 0, circumference, segments: [] };
  }

  const activeCount = sanitized.filter((s) => s.value > 0).length;
  const effectiveGap = activeCount > 1 ? Math.min(gapPx, circumference / (activeCount * 4)) : 0;

  let cumulativeLength = 0;
  let cumulativeAngle = 0;

  const segments: ComputedDonutSegment[] = sanitized.map((slice, idx) => {
    const ratio = slice.value / total;
    const rawArc = ratio * circumference;
    const dashLength = Math.max(0, rawArc - effectiveGap);
    const dashGap = Math.max(0, circumference - dashLength);
    const dashOffset = -cumulativeLength;
    const angleSpan = ratio * 360;
    const startAngleDeg = cumulativeAngle;
    const endAngleDeg = cumulativeAngle + angleSpan;

    cumulativeLength += rawArc;
    cumulativeAngle = endAngleDeg;

    return {
      id: slice.id,
      label: slice.label,
      value: slice.value,
      percentage: Math.round(ratio * 1000) / 10,
      style: getOriasSeriesStyle(idx, slice.tone),
      dashLength: Number(dashLength.toFixed(2)),
      dashGap: Number(dashGap.toFixed(2)),
      dashOffset: Number(dashOffset.toFixed(2)),
      startAngleDeg: Number(startAngleDeg.toFixed(2)),
      endAngleDeg: Number(endAngleDeg.toFixed(2)),
    };
  });

  return {
    total,
    circumference: Number(circumference.toFixed(2)),
    segments,
  };
}

/**
 * Formats numbers cleanly in Indonesian tabular style (e.g. 1.240, 48,5rb, 1,2jt).
 */
export function formatChartCompactValue(
  value: number,
  options?: { prefix?: string; suffix?: string; compact?: boolean }
): string {
  const prefix = options?.prefix ?? '';
  const suffix = options?.suffix ?? '';
  const compact = options?.compact ?? true;

  if (!Number.isFinite(value)) return `${prefix}0${suffix}`;
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  let body: string;
  if (compact && abs >= 1_000_000_000) {
    body = `${(abs / 1_000_000_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')}M`;
  } else if (compact && abs >= 1_000_000) {
    body = `${(abs / 1_000_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')}jt`;
  } else if (compact && abs >= 10_000) {
    body = `${(abs / 1_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')}rb`;
  } else if (Number.isInteger(abs)) {
    body = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  } else {
    body = abs.toFixed(1).replace('.', ',');
  }

  return `${sign}${prefix}${body}${suffix}`;
}
