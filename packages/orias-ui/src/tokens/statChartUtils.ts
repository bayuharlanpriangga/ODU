/**
 * Pure statistical computation utilities for Orias Statistical Charts:
 * - Histogram binning + Gaussian normal curve PDF overlay
 * - Box plot 5-number summary (Q1, Median, Q3, IQR, Tukey 1.5x whiskers & outliers)
 * - OLS linear regression, Pearson r, R-squared & 95% confidence band
 * - Correlation Heatmap color interpolation & strength classification
 * - Normal Q-Q plot theoretical quantiles (Acklam rational approximation) & normality fit
 */

export interface HistogramBin {
  index: number;
  start: number;
  end: number;
  midpoint: number;
  count: number;
  percent: number;
}

export interface HistogramResult {
  bins: HistogramBin[];
  min: number;
  max: number;
  binWidth: number;
  mean: number;
  stdDev: number;
  skewness: number;
  total: number;
  maxCount: number;
  normalCurve: { x: number; expectedCount: number }[];
}

export interface BoxPlotSummary {
  id: string;
  label: string;
  count: number;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  mean: number;
  iqr: number;
  whiskerLow: number;
  whiskerHigh: number;
  outliers: number[];
  values: number[];
}

export interface ScatterDatum {
  id?: string;
  x: number;
  y: number;
  label?: string;
  group?: string;
}

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  r: number;
  rSquared: number;
  n: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  band: { x: number; yHat: number; lower: number; upper: number }[];
}

export interface QQPlotPoint {
  index: number;
  theoretical: number;
  observed: number;
  expectedOnLine: number;
  residual: number;
  isDeviant: boolean;
}

export interface QQPlotResult {
  points: QQPlotPoint[];
  mean: number;
  stdDev: number;
  slope: number;
  intercept: number;
  rSquared: number;
  normalityLabel: 'Sangat Normal' | 'Cukup Normal' | 'Menyimpang Ringan' | 'Tidak Normal';
}

export function computeMean(values: readonly number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((acc, v) => acc + v, 0) / values.length;
}

export function computeStdDev(values: readonly number[], sample = true): number {
  if (values.length < 2) return 0;
  const mean = computeMean(values);
  const sumSq = values.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const denom = sample ? values.length - 1 : values.length;
  return Math.sqrt(sumSq / denom);
}

/**
 * Computes linear-interpolated percentile / quantile (R-7 / Excel / SPSS standard).
 */
export function computeQuantile(sortedValues: readonly number[], p: number): number {
  if (sortedValues.length === 0) return 0;
  if (sortedValues.length === 1) return sortedValues[0];
  const clamped = Math.max(0, Math.min(1, p));
  const idx = clamped * (sortedValues.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sortedValues[lo];
  const frac = idx - lo;
  return sortedValues[lo] + (sortedValues[hi] - sortedValues[lo]) * frac;
}

/**
 * Computes histogram bins, descriptive stats, and scaled Gaussian normal bell curve.
 */
export function computeHistogram(
  rawValues: readonly number[],
  desiredBins = 8
): HistogramResult {
  const values = rawValues.filter((v) => Number.isFinite(v));
  const total = values.length;

  if (total === 0) {
    return {
      bins: [],
      min: 0,
      max: 1,
      binWidth: 1,
      mean: 0,
      stdDev: 0,
      skewness: 0,
      total: 0,
      maxCount: 0,
      normalCurve: [],
    };
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const binCount = Math.max(3, Math.min(20, Math.round(desiredBins)));
  const range = max - min;
  const paddedSpan = range > 0 ? range : 1;
  const binWidth = paddedSpan / binCount;

  const counts = new Array<number>(binCount).fill(0);
  for (const val of values) {
    const rawIdx = Math.floor((val - min) / binWidth);
    const idx = Math.max(0, Math.min(binCount - 1, rawIdx));
    counts[idx] += 1;
  }

  const bins: HistogramBin[] = counts.map((count, index) => {
    const start = min + index * binWidth;
    const end = start + binWidth;
    return {
      index,
      start: Number(start.toFixed(2)),
      end: Number(end.toFixed(2)),
      midpoint: Number(((start + end) / 2).toFixed(2)),
      count,
      percent: Number(((count / total) * 100).toFixed(1)),
    };
  });

  const mean = computeMean(values);
  const stdDev = computeStdDev(values, true);

  let skewness = 0;
  if (stdDev > 0 && total >= 3) {
    const m3 =
      values.reduce((acc, v) => acc + ((v - mean) / stdDev) ** 3, 0) / total;
    skewness = Number(m3.toFixed(2));
  }

  const normalCurve: { x: number; expectedCount: number }[] = [];
  const curveSamples = 44;
  if (stdDev > 0) {
    const coeff = (total * binWidth) / (stdDev * Math.sqrt(2 * Math.PI));
    for (let i = 0; i <= curveSamples; i += 1) {
      const x = min + (i / curveSamples) * paddedSpan;
      const z = (x - mean) / stdDev;
      const expectedCount = coeff * Math.exp(-0.5 * z * z);
      normalCurve.push({
        x: Number(x.toFixed(3)),
        expectedCount: Number(expectedCount.toFixed(3)),
      });
    }
  }

  const maxCount = Math.max(
    1,
    ...bins.map((b) => b.count),
    ...normalCurve.map((p) => p.expectedCount)
  );

  return {
    bins,
    min,
    max: min + paddedSpan,
    binWidth,
    mean: Number(mean.toFixed(2)),
    stdDev: Number(stdDev.toFixed(2)),
    skewness,
    total,
    maxCount,
    normalCurve,
  };
}

/**
 * Computes Tukey 5-number summary + 1.5*IQR whiskers + outlier array for a group.
 */
export function computeBoxPlotSummary(
  id: string,
  label: string,
  rawValues: readonly number[]
): BoxPlotSummary {
  const finite = rawValues.filter((v) => Number.isFinite(v));
  const sorted = [...finite].sort((a, b) => a - b);

  if (sorted.length === 0) {
    return {
      id,
      label,
      count: 0,
      min: 0,
      q1: 0,
      median: 0,
      q3: 0,
      max: 0,
      mean: 0,
      iqr: 0,
      whiskerLow: 0,
      whiskerHigh: 0,
      outliers: [],
      values: [],
    };
  }

  const q1 = computeQuantile(sorted, 0.25);
  const median = computeQuantile(sorted, 0.5);
  const q3 = computeQuantile(sorted, 0.75);
  const iqr = q3 - q1;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;

  const nonOutliers = sorted.filter((v) => v >= lowFence && v <= highFence);
  const outliers = sorted.filter((v) => v < lowFence || v > highFence);

  const whiskerLow = nonOutliers.length > 0 ? nonOutliers[0] : sorted[0];
  const whiskerHigh =
    nonOutliers.length > 0 ? nonOutliers[nonOutliers.length - 1] : sorted[sorted.length - 1];

  return {
    id,
    label,
    count: sorted.length,
    min: sorted[0],
    q1: Number(q1.toFixed(2)),
    median: Number(median.toFixed(2)),
    q3: Number(q3.toFixed(2)),
    max: sorted[sorted.length - 1],
    mean: Number(computeMean(sorted).toFixed(2)),
    iqr: Number(iqr.toFixed(2)),
    whiskerLow: Number(whiskerLow.toFixed(2)),
    whiskerHigh: Number(whiskerHigh.toFixed(2)),
    outliers,
    values: sorted,
  };
}

/**
 * Computes OLS linear regression (y = a + bx), Pearson r, R^2, and 95% confidence band.
 */
export function computeLinearRegression(
  rawPoints: readonly ScatterDatum[]
): LinearRegressionResult {
  const pts = rawPoints.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const n = pts.length;

  if (n < 2) {
    const x0 = pts[0]?.x ?? 0;
    const y0 = pts[0]?.y ?? 0;
    return {
      slope: 0,
      intercept: y0,
      r: 0,
      rSquared: 0,
      n,
      xMin: x0,
      xMax: x0 + 1,
      yMin: y0,
      yMax: y0 + 1,
      band: [],
    };
  }

  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const meanX = computeMean(xs);
  const meanY = computeMean(ys);

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }

  const slope = sxx > 0 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;
  const denom = Math.sqrt(sxx * syy);
  const r = denom > 0 ? Math.max(-1, Math.min(1, sxy / denom)) : 0;
  const rSquared = r * r;

  // Residual standard error for 95% confidence band (t ~ 1.96..2.2 for typical samples)
  const sse = pts.reduce((acc, p) => {
    const err = p.y - (intercept + slope * p.x);
    return acc + err * err;
  }, 0);
  const se = n > 2 ? Math.sqrt(sse / (n - 2)) : 0;
  const tCrit = n <= 10 ? 2.26 : n <= 25 ? 2.08 : 1.98;

  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);

  const steps = 20;
  const band: { x: number; yHat: number; lower: number; upper: number }[] = [];
  const xSpan = xMax - xMin || 1;
  for (let i = 0; i <= steps; i += 1) {
    const x = xMin + (i / steps) * xSpan;
    const yHat = intercept + slope * x;
    const leverage = sxx > 0 ? 1 / n + (x - meanX) ** 2 / sxx : 1 / n;
    const halfWidth = tCrit * se * Math.sqrt(leverage);
    band.push({
      x: Number(x.toFixed(3)),
      yHat: Number(yHat.toFixed(3)),
      lower: Number((yHat - halfWidth).toFixed(3)),
      upper: Number((yHat + halfWidth).toFixed(3)),
    });
  }

  return {
    slope: Number(slope.toFixed(3)),
    intercept: Number(intercept.toFixed(3)),
    r: Number(r.toFixed(3)),
    rSquared: Number(rSquared.toFixed(3)),
    n,
    xMin,
    xMax,
    yMin,
    yMax,
    band,
  };
}

/**
 * Peter Acklam's accurate inverse standard normal CDF approximation (probit function).
 * Used to generate true theoretical Z-quantiles for SPSS-grade Normal Q-Q Plots.
 */
export function inverseNormalCdf(p: number): number {
  const clamped = Math.max(1e-7, Math.min(1 - 1e-7, p));
  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416,
  ];

  const pLow = 0.02425;
  const pHigh = 1 - pLow;

  if (clamped < pLow) {
    const q = Math.sqrt(-2 * Math.log(clamped));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (clamped <= pHigh) {
    const q = clamped - 0.5;
    const r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  const q = Math.sqrt(-2 * Math.log(1 - clamped));
  return -(
    (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

/**
 * Computes Normal Q-Q Plot points (Blom plotting positions, SPSS default!),
 * reference diagonal (Q1-Q3 / mean-SD line), and Filliben-style R^2 normality fit.
 */
export function computeQQPlot(rawValues: readonly number[]): QQPlotResult {
  const sorted = rawValues.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  const n = sorted.length;

  if (n < 3) {
    return {
      points: [],
      mean: sorted[0] ?? 0,
      stdDev: 0,
      slope: 1,
      intercept: sorted[0] ?? 0,
      rSquared: 1,
      normalityLabel: 'Sangat Normal',
    };
  }

  const mean = computeMean(sorted);
  const stdDev = computeStdDev(sorted, true) || 1;

  // Blom's formula (i - 0.375) / (n + 0.25) — exact SPSS Explore Q-Q default!
  const theoreticals = sorted.map((_, idx) => {
    const p = (idx + 1 - 0.375) / (n + 0.25);
    return inverseNormalCdf(p);
  });

  // Fit reference line through Q1 & Q3 (robust against extreme tail outliers)
  const zQ1 = inverseNormalCdf(0.25);
  const zQ3 = inverseNormalCdf(0.75);
  const yQ1 = computeQuantile(sorted, 0.25);
  const yQ3 = computeQuantile(sorted, 0.75);
  const slope = zQ3 - zQ1 !== 0 ? (yQ3 - yQ1) / (zQ3 - zQ1) : stdDev;
  const intercept = yQ1 - slope * zQ1;

  const reg = computeLinearRegression(
    theoreticals.map((z, idx) => ({ x: z, y: sorted[idx] }))
  );

  const devianceThreshold = stdDev * 0.58;
  const points: QQPlotPoint[] = sorted.map((obs, idx) => {
    const theo = theoreticals[idx];
    const expectedOnLine = intercept + slope * theo;
    const residual = obs - expectedOnLine;
    return {
      index: idx,
      theoretical: Number(theo.toFixed(3)),
      observed: Number(obs.toFixed(2)),
      expectedOnLine: Number(expectedOnLine.toFixed(2)),
      residual: Number(residual.toFixed(2)),
      isDeviant: Math.abs(residual) > devianceThreshold,
    };
  });

  const normalityLabel: QQPlotResult['normalityLabel'] =
    reg.rSquared >= 0.96
      ? 'Sangat Normal'
      : reg.rSquared >= 0.9
        ? 'Cukup Normal'
        : reg.rSquared >= 0.8
          ? 'Menyimpang Ringan'
          : 'Tidak Normal';

  return {
    points,
    mean: Number(mean.toFixed(2)),
    stdDev: Number(stdDev.toFixed(2)),
    slope: Number(slope.toFixed(3)),
    intercept: Number(intercept.toFixed(3)),
    rSquared: reg.rSquared,
    normalityLabel,
  };
}

/**
 * Maps a correlation value r in [-1, 1] into Orias 4-color crystal tile styling.
 */
export function getOriasHeatmapCellStyle(r: number): {
  bg: string;
  border: string;
  text: string;
  strengthLabel: string;
  isStrong: boolean;
} {
  const clamped = Math.max(-1, Math.min(1, Number.isFinite(r) ? r : 0));
  const abs = Math.abs(clamped);

  const strengthLabel =
    abs >= 0.75
      ? clamped >= 0
        ? 'Positif Sangat Kuat'
        : 'Negatif Sangat Kuat'
      : abs >= 0.45
        ? clamped >= 0
          ? 'Positif Sedang'
          : 'Negatif Sedang'
        : abs >= 0.2
          ? clamped >= 0
            ? 'Positif Lemah'
            : 'Negatif Lemah'
          : 'Nyaris Netral';

  if (clamped >= 0.75) {
    return {
      bg: 'linear-gradient(145deg, #6E47EB 0%, #5227CC 100%)',
      border: '#3B1899',
      text: '#FFFFFF',
      strengthLabel,
      isStrong: true,
    };
  }
  if (clamped >= 0.45) {
    return {
      bg: 'linear-gradient(145deg, #B8A3FA 0%, #8E70F5 100%)',
      border: '#7C5AF0',
      text: '#FFFFFF',
      strengthLabel,
      isStrong: false,
    };
  }
  if (clamped >= 0.18) {
    return {
      bg: '#EFEAFE',
      border: '#D4C5FC',
      text: '#3B1899',
      strengthLabel,
      isStrong: false,
    };
  }
  if (clamped <= -0.75) {
    return {
      bg: 'linear-gradient(145deg, #2788DF 0%, #0A549E 100%)',
      border: '#083D73',
      text: '#FFFFFF',
      strengthLabel,
      isStrong: true,
    };
  }
  if (clamped <= -0.45) {
    return {
      bg: 'linear-gradient(145deg, #89CCFF 0%, #49A6F2 100%)',
      border: '#2D8CE0',
      text: '#FFFFFF',
      strengthLabel,
      isStrong: false,
    };
  }
  if (clamped <= -0.18) {
    return {
      bg: '#E5F4FF',
      border: '#93D2FF',
      text: '#0A549E',
      strengthLabel,
      isStrong: false,
    };
  }
  return {
    bg: '#F7F8FC',
    border: '#DDE3EE',
    text: '#545A6E',
    strengthLabel,
    isStrong: false,
  };
}
