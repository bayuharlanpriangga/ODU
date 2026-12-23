export type OriasDashboardTone = 'prism' | 'ice' | 'citrine' | 'emerald' | 'rose';
export type OriasQuotaStatus = 'safe' | 'warning' | 'critical';

export interface OriasQuotaCalculation {
  percent: number;
  remaining: number;
  status: OriasQuotaStatus;
}

export interface OriasBreakdownSegmentInput {
  id: string;
  label: string;
  value: number;
  tone?: OriasDashboardTone;
  formattedValue?: string;
}

export interface OriasBreakdownSegmentComputed extends OriasBreakdownSegmentInput {
  tone: OriasDashboardTone;
  percent: number;
  roundedPercent: number;
}

export interface OriasChecklistProgress {
  completed: number;
  total: number;
  percent: number;
  allDone: boolean;
}

const DEFAULT_BREAKDOWN_TONES: readonly OriasDashboardTone[] = [
  'prism',
  'ice',
  'citrine',
  'emerald',
  'rose',
];

/**
 * Clamp a numeric percentage safely into `[0, 100]`.
 */
export function clampDashboardPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, value));
}

/**
 * Compute usage percentage, remaining allowance, and semantic threshold status
 * for quota/goal progress cards.
 */
export function resolveQuotaMetrics(
  used: number,
  limit: number,
  options?: { warningAt?: number; criticalAt?: number },
): OriasQuotaCalculation {
  const safeUsed = Number.isFinite(used) ? Math.max(0, used) : 0;
  const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 0;
  const warningAt = clampDashboardPercent(options?.warningAt ?? 75);
  const criticalAt = clampDashboardPercent(options?.criticalAt ?? 90);

  if (safeLimit === 0) {
    return { percent: 0, remaining: 0, status: 'safe' };
  }

  const rawPercent = (safeUsed / safeLimit) * 100;
  const percent = clampDashboardPercent(Math.round(rawPercent * 10) / 10);
  const remaining = Math.max(0, safeLimit - safeUsed);

  let status: OriasQuotaStatus = 'safe';
  if (percent >= criticalAt) {
    status = 'critical';
  } else if (percent >= warningAt) {
    status = 'warning';
  }

  return { percent, remaining, status };
}

/**
 * Normalize breakdown segment values into percentages summing smoothly to 100%.
 */
export function computeBreakdownSegments(
  segments: readonly OriasBreakdownSegmentInput[],
): { total: number; items: OriasBreakdownSegmentComputed[] } {
  const positiveValues = segments.map((seg) =>
    Number.isFinite(seg.value) ? Math.max(0, seg.value) : 0,
  );
  const total = positiveValues.reduce((acc, v) => acc + v, 0);

  const items: OriasBreakdownSegmentComputed[] = segments.map((seg, idx) => {
    const safeVal = positiveValues[idx];
    const percent = total > 0 ? (safeVal / total) * 100 : 0;
    return {
      ...seg,
      value: safeVal,
      tone: seg.tone ?? DEFAULT_BREAKDOWN_TONES[idx % DEFAULT_BREAKDOWN_TONES.length],
      percent,
      roundedPercent: Math.round(percent * 10) / 10,
    };
  });

  return { total, items };
}

/**
 * Compute relative bar width (`0..100`) for leaderboard / top-list items.
 */
export function computeTopListBarWidth(value: number, maxValue: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(maxValue) || maxValue <= 0 || value <= 0) {
    return 0;
  }
  return clampDashboardPercent(Math.round((value / maxValue) * 1000) / 10);
}

/**
 * Compute onboarding / setup checklist completion stats.
 */
export function computeChecklistProgress(
  items: readonly { completed?: boolean }[],
): OriasChecklistProgress {
  const total = items.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 0, allDone: false };
  }
  const completed = items.filter((item) => Boolean(item.completed)).length;
  const percent = clampDashboardPercent(Math.round((completed / total) * 100));
  return {
    completed,
    total,
    percent,
    allDone: completed === total,
  };
}
