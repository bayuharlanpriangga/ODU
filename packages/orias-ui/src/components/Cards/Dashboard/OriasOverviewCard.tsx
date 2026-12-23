import { useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { OriasTabPanel, OriasTabs } from '../../Tabs/OriasTabs';
import {
  clampDashboardPercent,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
  TactileClayMedallion,
} from './shared';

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

/**
 * OriasOverviewCard — Clean Astrolabe Observatory Horizon
 * Spacious, static Orias Prism metric horizon with delicate crystal-diamond
 * column dividers, period tabs, and an energy-conduit target meter.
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
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden h-full flex flex-col justify-between text-[#1A1429]"
        style={{
          background: ORIAS_DASHBOARD_SHELL.surfaceMelt,
        }}
      >
        {/* Playful Storybook Observatory Sky (Clouds, Ringed Planet & Dotted Orbit) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 640 116"
          fill="none"
          className="pointer-events-none absolute top-0 inset-x-0 w-full h-[116px] opacity-90"
        >
          <path
            d="M 28 96 Q 320 12 612 84"
            stroke="#CFC0F8"
            strokeWidth="1.35"
            strokeDasharray="4.5 6"
            strokeLinecap="round"
            opacity="0.58"
          />
          <DashboardCloudCharm x={246} y={10} scale={0.72} />
          <DashboardCloudCharm x={518} y={48} scale={0.68} shade="#DDF0FF" stroke="#B6DAFB" />
          {/* Cute Mini Ringed Planet Charm */}
          <g transform="translate(328 12)">
            <ellipse
              cx="14"
              cy="13"
              rx="17"
              ry="5"
              transform="rotate(-16 14 13)"
              stroke="#7DC5FA"
              strokeWidth="2.4"
              fill="none"
              opacity="0.72"
            />
            <circle cx="14" cy="13" r="8" fill="#F2ECFF" stroke="#7C5AF0" strokeWidth="1.35" />
            <path d="M 10 9.5 A 4.5 4.5 0 0 1 15.5 8.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
          </g>
          <path
            d="M 222 22 Q 223.5 26.5 228 28 Q 223.5 29.5 222 34 Q 220.5 29.5 216 28 Q 220.5 26.5 222 22 Z"
            fill="#FFD426"
            stroke="#D99B00"
            strokeWidth="0.75"
          />
          <circle cx={386} cy={28} r="2.5" fill="#8ED0FF" />
        </svg>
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
            {/* Seamless Organic Header (No Rigid Divider Line, Zero Title Clipping) */}
            <div className="relative z-10 px-6 pt-5 pb-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                {iconId && (
                  <TactileClayMedallion sizeClass="w-11 h-11 rounded-[15px]" sparkle>
                    <OriasAnimatedIcon
                      iconId={iconId}
                      size={20}
                      variant="duotone-purple"
                      compact
                    />
                  </TactileClayMedallion>
                )}
                <div className="min-w-0">
                  {eyebrow && (
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#6D4AFF]">
                      {eyebrow}
                    </p>
                  )}
                  <h3 className="font-display text-lg font-extrabold text-[#1A1429] leading-snug">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-[#6F7894]">{subtitle}</p>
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

            {/* Whisper-Soft Starlight Horizon Filament */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-6 mt-2 h-[1px]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(124,90,240,0.22) 0%, rgba(73,166,242,0.18) 50%, transparent 100%)',
              }}
            />

            {/* Open Celestial Metric Horizon */}
            <div className="relative z-10 px-6 pt-4 pb-5 space-y-6 flex-1 flex flex-col justify-between overflow-hidden">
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
                                className={`inline-flex items-center gap-1 font-mono text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border shadow-[0_2px_0_rgba(202,190,240,0.45)] max-w-full truncate ${DELTA_PILL_STYLE[dir]}`}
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
                    className="relative h-3.5 w-full rounded-full bg-[#EFEAFF] border-[1.5px] border-[#DDD4FA] p-[2px] shadow-[inset_0_1.5px_2px_rgba(82,39,204,0.1)]"
                  >
                    <div
                      className="relative h-full rounded-full transition-all duration-300 ease-out overflow-hidden"
                      style={{
                        width: `${clampedProgress}%`,
                        background:
                          'linear-gradient(90deg, #5227CC 0%, #49A6F2 60%, #FFD426 100%)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[1.5px] inset-x-2 h-[2.5px] rounded-full bg-white/60"
                      />
                    </div>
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
                        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-[2px] border-[#5227CC] inline-flex items-center justify-center shadow-[0_2.5px_0_rgba(196,182,244,0.9)]"
                        style={{ left: `${clampedProgress}%` }}
                      >
                        <StarFourIcon size={12} fill="#FFD426" stroke="#D99B00" />
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {footer && (
              <div
                className="px-6 py-3 border-t flex items-center justify-between gap-3 text-xs text-[#5A627A]"
                style={{
                  background: ORIAS_DASHBOARD_SHELL.footerBg,
                  borderColor: ORIAS_DASHBOARD_SHELL.footerBorder,
                }}
              >
                {footer}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
