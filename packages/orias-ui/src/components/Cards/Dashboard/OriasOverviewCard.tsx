import { useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { OriasTabPanel, OriasTabs } from '../../Tabs/OriasTabs';
import {
  clampDashboardPercent,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { StarFourIcon } from './shared';

export interface OriasOverviewMetric {
  id: string;
  label: string;
  value: ReactNode;
  delta?: string;
  deltaDirection?: 'up' | 'down' | 'neutral';
  tone?: OriasDashboardTone;
  caption?: string;
}

export interface OriasOverviewPeriod {
  id: string;
  label: string;
  metrics: readonly OriasOverviewMetric[];
  progress?: number;
  progressLabel?: string;
  progressValueText?: string;
}

export interface OriasOverviewCardProps {
  /** Optional eyebrow (omitted by default to keep typography clean) */
  eyebrow?: string;
  /** Prominent card heading */
  title: string;
  /** Optional concise subtitle below heading */
  subtitle?: string;
  /** Optional OriasAnimatedIcon ID inside a crystal medallion */
  iconId?: string;
  /** Direct metrics array when not using period tabs */
  metrics?: readonly OriasOverviewMetric[];
  /** Multi-period presets rendered with `OriasTabs` switcher */
  periods?: readonly OriasOverviewPeriod[];
  /** Controlled active period ID */
  activePeriodId?: string;
  /** Uncontrolled default period ID */
  defaultPeriodId?: string;
  /** Callback when user switches period */
  onPeriodChange?: (periodId: string) => void;
  /** Target completion progress (0..100) when not using `periods` */
  progress?: number;
  /** Label above energy conduit bar */
  progressLabel?: string;
  /** Right-side formatted value above progress bar (defaults to `${progress}%`) */
  progressValueText?: string;
  /** Optional custom right-hand header slot (ignored when `periods` is provided) */
  headerAction?: ReactNode;
  /** Optional footer bar beneath progress rail */
  footer?: ReactNode;
  /** Show Orias starlight skeleton */
  loading?: boolean;
  className?: string;
  testId?: string;
}

const VALUE_TONE_STYLE: Record<
  OriasDashboardTone,
  { text: string; spotlight: string; beam: string }
> = {
  prism: {
    text: 'text-[#5227CC]',
    spotlight: 'radial-gradient(circle at 50% 85%, rgba(82,39,204,0.09), transparent 72%)',
    beam: 'linear-gradient(90deg, transparent, #5227CC, #8B5CF6, transparent)',
  },
  ice: {
    text: 'text-[#0A549E]',
    spotlight: 'radial-gradient(circle at 50% 85%, rgba(73,166,242,0.12), transparent 72%)',
    beam: 'linear-gradient(90deg, transparent, #2563EB, #49A6F2, transparent)',
  },
  citrine: {
    text: 'text-[#9A6B00]',
    spotlight: 'radial-gradient(circle at 50% 85%, rgba(255,212,38,0.16), transparent 72%)',
    beam: 'linear-gradient(90deg, transparent, #F59E0B, #FFD426, transparent)',
  },
  emerald: {
    text: 'text-[#047857]',
    spotlight: 'radial-gradient(circle at 50% 85%, rgba(16,185,129,0.11), transparent 72%)',
    beam: 'linear-gradient(90deg, transparent, #059669, #34D399, transparent)',
  },
  rose: {
    text: 'text-[#BE123C]',
    spotlight: 'radial-gradient(circle at 50% 85%, rgba(244,63,94,0.1), transparent 72%)',
    beam: 'linear-gradient(90deg, transparent, #E11D48, #FB7185, transparent)',
  },
};

const DELTA_PILL_STYLE = {
  up: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
  down: 'bg-[#FFF1F5] text-[#BE123C] border-[#FECDD3]',
  neutral: 'bg-[#EEF6FF] text-[#0A549E] border-[#BFDBFE]',
} as const;

function AstrolabeObservatoryOrnament() {
  return (
    <svg
      aria-hidden="true"
      width="240"
      height="240"
      viewBox="0 0 240 240"
      fill="none"
      className="pointer-events-none absolute -top-28 -right-12 opacity-45"
    >
      {/* Compass Crosshair Axis */}
      <line x1="120" y1="12" x2="120" y2="228" stroke="#93D2FF" strokeWidth="0.7" opacity="0.55" />
      <line x1="12" y1="120" x2="228" y2="120" stroke="#93D2FF" strokeWidth="0.7" opacity="0.55" />

      {/* Outer Orbiting Degree Ring */}
      <g className="orias-dash-orbit">
        <circle
          cx="120"
          cy="120"
          r="98"
          stroke="#7C5AF0"
          strokeWidth="1.1"
          strokeDasharray="3 6"
        />
        <circle cx="120" cy="22" r="3.5" fill="#FFD426" stroke="#5227CC" strokeWidth="0.8" />
        <circle cx="218" cy="120" r="2.6" fill="#49A6F2" />
      </g>

      {/* Inner Counter-Orbiting Ring */}
      <g className="orias-dash-orbit-rev">
        <circle
          cx="120"
          cy="120"
          r="66"
          stroke="#49A6F2"
          strokeWidth="1"
          strokeDasharray="1.5 7"
        />
        <circle cx="54" cy="120" r="2.6" fill="#7C5AF0" />
      </g>

      <circle cx="120" cy="120" r="36" stroke="#EAB308" strokeWidth="0.8" opacity="0.6" />
    </svg>
  );
}

/**
 * OriasOverviewCard — Open Astrolabe Observatory Horizon
 * Spacious, zero-box metric horizon with delicate crystal-diamond column dividers,
 * interactive per-column prismatic hover spotlight, rotating astrolabe compass backdrop,
 * and an energy-conduit target meter tipped with a pulsing Citrine star orb.
 */
export function OriasOverviewCard({
  eyebrow,
  title,
  subtitle,
  iconId,
  metrics = [],
  periods,
  activePeriodId,
  defaultPeriodId,
  onPeriodChange,
  progress,
  progressLabel = 'Pencapaian Target',
  progressValueText,
  headerAction,
  footer,
  loading = false,
  className = '',
  testId = 'orias-overview-card',
}: OriasOverviewCardProps) {
  const firstPeriodId = periods?.[0]?.id ?? '';
  const [internalPeriodId, setInternalPeriodId] = useState(
    defaultPeriodId ?? firstPeriodId,
  );
  const [tabDirection, setTabDirection] = useState<1 | -1>(1);
  const [sweepKey, setSweepKey] = useState(0);
  const [hoveredMetricId, setHoveredMetricId] = useState<string | null>(null);

  const currentPeriodId = activePeriodId ?? internalPeriodId;
  const activePeriod =
    periods?.find((p) => p.id === currentPeriodId) ?? periods?.[0];

  const resolvedMetrics = activePeriod ? activePeriod.metrics : metrics;
  const rawProgress = activePeriod ? activePeriod.progress : progress;
  const clampedProgress =
    rawProgress !== undefined ? clampDashboardPercent(rawProgress) : undefined;
  const resolvedProgressLabel = activePeriod?.progressLabel ?? progressLabel;
  const resolvedProgressText =
    activePeriod?.progressValueText ??
    progressValueText ??
    (clampedProgress !== undefined ? `${clampedProgress}%` : undefined);

  const gridCols =
    resolvedMetrics.length <= 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : resolvedMetrics.length === 4
        ? 'grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 sm:grid-cols-3';

  return (
    <article
      data-testid={testId}
      className={`relative rounded-[24px] p-[1.5px] shadow-[0_6px_0_rgba(82,39,204,0.09),0_22px_46px_-26px_rgba(82,39,204,0.28)] ${className}`}
      style={{
        background:
          'linear-gradient(135deg, rgba(82,39,204,0.34), rgba(73,166,242,0.48), rgba(255,212,38,0.56))',
      }}
    >
      <div className="relative rounded-[22.5px] bg-white overflow-hidden h-full flex flex-col justify-between text-[#1A1429]">
        {loading ? (
          <div className="p-6 space-y-6" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-center justify-between gap-4">
              <OriasSkeleton variant="rect" width={190} height={22} />
              <OriasSkeleton variant="pill" width={160} height={30} />
            </div>
            <div className="grid grid-cols-3 gap-6 py-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2.5">
                  <OriasSkeleton variant="pill" width="52%" height={11} />
                  <OriasSkeleton variant="rect" width="84%" height={28} />
                  <OriasSkeleton variant="pill" width="44%" height={16} />
                </div>
              ))}
            </div>
            <OriasSkeleton variant="pill" width="100%" height={14} />
          </div>
        ) : (
          <>
            {/* Astrolabe Compass Observatory Header */}
            <div
              className="relative px-6 pt-5 pb-4 border-b border-[#E7EEF8] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between overflow-hidden"
              style={{
                background:
                  'linear-gradient(128deg, #F7F4FF 0%, #F3F9FF 56%, #FFFDF5 100%)',
              }}
            >
              <AstrolabeObservatoryOrnament />

              <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                {iconId && (
                  <span
                    className="shrink-0 w-10 h-10 rounded-[14px] border inline-flex items-center justify-center shadow-[0_3px_0_rgba(82,39,204,0.14)] bg-white"
                    style={{
                      borderColor: DASHBOARD_TONE_SPEC.prism.medallionBorder,
                    }}
                  >
                    <OriasAnimatedIcon
                      iconId={iconId}
                      size={19}
                      variant="duotone-purple"
                      compact
                    />
                  </span>
                )}
                <div className="min-w-0">
                  {eyebrow && (
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#6D4AFF] truncate">
                      {eyebrow}
                    </p>
                  )}
                  <h3 className="font-display text-lg font-extrabold text-[#1A1429] truncate">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-[#6F7894] truncate">{subtitle}</p>
                  )}
                </div>
              </div>

              <div className="relative z-10 shrink-0">
                {periods && periods.length > 0 ? (
                  <OriasTabs
                    ariaLabel={`Rentang waktu ${title}`}
                    value={currentPeriodId}
                    onChange={(next, dir) => {
                      setTabDirection(dir);
                      setSweepKey((k) => k + 1);
                      if (activePeriodId === undefined) {
                        setInternalPeriodId(next);
                      }
                      onPeriodChange?.(next);
                    }}
                    size="xs"
                    tabs={periods.map((p) => ({ id: p.id, label: p.label }))}
                  />
                ) : (
                  headerAction
                )}
              </div>
            </div>

            {/* Open Celestial Metric Horizon (No Cramped Inner Boxes) */}
            <div className="relative px-6 py-5 space-y-6 flex-1 flex flex-col justify-between overflow-hidden">
              {sweepKey > 0 && (
                <span
                  key={sweepKey}
                  aria-hidden="true"
                  className="orias-dash-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 z-20"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(124,90,240,0.12), rgba(73,166,242,0.18), rgba(255,212,38,0.18), transparent)',
                  }}
                />
              )}

              <OriasTabPanel panelKey={currentPeriodId || 'static'} direction={tabDirection}>
                <div
                  style={{ containerType: 'inline-size' }}
                  className="w-full"
                >
                  <div className={`grid gap-x-2 gap-y-5 ${gridCols}`}>
                    {resolvedMetrics.map((metric, idx) => {
                      const toneSpec = metric.tone
                        ? VALUE_TONE_STYLE[metric.tone]
                        : {
                            text: 'text-[#1A1429]',
                            spotlight:
                              'radial-gradient(circle at 50% 85%, rgba(82,39,204,0.08), transparent 72%)',
                            beam: 'linear-gradient(90deg, transparent, #5227CC, #49A6F2, transparent)',
                          };
                      const dir = metric.deltaDirection ?? 'neutral';
                      const arrow = dir === 'up' ? '↗' : dir === 'down' ? '↘' : '→';
                      const isHovered = hoveredMetricId === metric.id;

                      return (
                        <div
                          key={metric.id}
                          onMouseEnter={() => setHoveredMetricId(metric.id)}
                          onMouseLeave={() => setHoveredMetricId(null)}
                          className={`relative min-w-0 overflow-hidden px-3 sm:px-4 py-3 rounded-[16px] transition-all duration-200 ${
                            idx === 0 ? 'sm:pl-2' : ''
                          }`}
                          style={{
                            backgroundImage: isHovered ? toneSpec.spotlight : undefined,
                          }}
                        >
                          {/* Crystal Diamond Hairline Divider between columns */}
                          {idx > 0 && (
                            <span
                              aria-hidden="true"
                              className="hidden sm:flex flex-col items-center justify-center pointer-events-none absolute left-0 top-2 bottom-2"
                            >
                              <span className="w-[1px] flex-1 bg-gradient-to-b from-transparent via-[#D9E3F4] to-[#C8D8F2]" />
                              <span className="my-1 w-1.5 h-1.5 rotate-45 rounded-[1px] bg-[#C3D5F5]" />
                              <span className="w-[1px] flex-1 bg-gradient-to-t from-transparent via-[#D9E3F4] to-[#C8D8F2]" />
                            </span>
                          )}

                          <p className="text-xs font-semibold text-[#646E8A] truncate">
                            {metric.label}
                          </p>

                          <p
                            className={`mt-2 font-display font-extrabold tabular-nums tracking-tight leading-tight break-words ${toneSpec.text}`}
                            style={{
                              fontSize: 'clamp(1.1rem, 4.4cqi, 1.55rem)',
                            }}
                          >
                            {metric.value}
                          </p>

                          <div className="mt-2.5 min-h-[22px] flex flex-wrap items-center gap-1.5">
                            {metric.delta ? (
                              <span
                                className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold px-2 py-0.5 rounded-full border max-w-full truncate ${DELTA_PILL_STYLE[dir]}`}
                              >
                                <span aria-hidden="true">{arrow}</span>
                                <span className="truncate">{metric.delta}</span>
                              </span>
                            ) : metric.caption ? (
                              <span className="text-xs font-medium text-[#7A84A0] truncate max-w-full">
                                {metric.caption}
                              </span>
                            ) : null}
                          </div>

                          {/* Interactive Bottom Spotlight Beam on Hover */}
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute bottom-0 inset-x-4 h-[2px] rounded-full transition-opacity duration-200 ${
                              isHovered ? 'opacity-100' : 'opacity-0'
                            }`}
                            style={{ background: toneSpec.beam }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </OriasTabPanel>

              {/* Energy Conduit Target Meter with Orbiting Citrine Star Orb */}
              {clampedProgress !== undefined && (
                <div className="pt-1 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#4E5772]">
                      {resolvedProgressLabel}
                    </span>
                    <span className="font-mono text-xs font-extrabold tabular-nums text-[#5227CC]">
                      {resolvedProgressText}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={resolvedProgressLabel}
                    aria-valuenow={clampedProgress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="relative h-3 w-full rounded-full bg-[#F1F5FC] border border-[#DCE5F5] p-[2px]"
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${clampedProgress}%`,
                        background:
                          'linear-gradient(90deg, #5227CC 0%, #49A6F2 60%, #FFD426 100%)',
                      }}
                    />
                    {[25, 50, 75].map((tick) => (
                      <span
                        key={tick}
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-white/85"
                        style={{ left: `${tick}%` }}
                      />
                    ))}
                    {clampedProgress > 3 && (
                      <span
                        aria-hidden="true"
                        className="orias-dash-orb-glow pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-[1.5px] border-[#5227CC] inline-flex items-center justify-center transition-all duration-500 ease-out"
                        style={{ left: `${clampedProgress}%` }}
                      >
                        <StarFourIcon size={10} fill="#FFD426" />
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {footer && (
              <div className="px-6 py-3 bg-[#FAFBFD] border-t border-[#E8EEF8] flex items-center justify-between gap-3 text-xs text-[#5A627A]">
                {footer}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
