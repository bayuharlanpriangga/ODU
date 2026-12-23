import { useEffect, useRef, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { OriasTabPanel, OriasTabs } from '../../Tabs/OriasTabs';
import {
  clampDashboardPercent,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import {
  createTrailBuffer,
  drawFastStar4,
  drawTrailBuffer,
  getAmbientDpr,
  observeOriasCanvas,
  pushTrailPoint,
} from '../../../lib/utils/canvasRuntime';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { ORIAS_DASHBOARD_SHELL, StarFourIcon } from './shared';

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
 * Self-contained full-width Celestial Astrolabe Orrery canvas:
 * spans edge-to-edge with sweeping ecliptic horizon arcs, balanced left & right
 * orbital rings, triple Keplerian comets with ring-buffer wakes, and softly
 * drifting stardust — zero shadowBlur, cached gradients, zero GC allocations.
 */
function OverviewOrreryCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = Math.max(160, canvas.clientWidth || 380);
    let h = Math.max(120, canvas.clientHeight || 195);
    let dpr = getAmbientDpr(1.5);
    let arcGrad: CanvasGradient | null = null;

    const resize = () => {
      w = Math.max(160, canvas.clientWidth || 380);
      h = Math.max(120, canvas.clientHeight || 195);
      dpr = getAmbientDpr(1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      arcGrad = ctx.createLinearGradient(0, 0, w, 0);
      arcGrad.addColorStop(0, 'rgba(124, 90, 240, 0.08)');
      arcGrad.addColorStop(0.5, 'rgba(73, 166, 242, 0.22)');
      arcGrad.addColorStop(1, 'rgba(234, 179, 8, 0.2)');
    };
    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }

    const cometA = createTrailBuffer(26);
    const cometB = createTrailBuffer(20);
    const cometLeft = createTrailBuffer(16);

    const starDust = Array.from({ length: 20 }, (_, i) => ({
      x: (i + 0.5) / 20,
      y: 0.08 + Math.random() * 0.78,
      vx: (Math.random() - 0.5) * 0.012,
      phase: Math.random() * Math.PI * 2,
      size: 1.4 + Math.random() * 2.0,
      color: i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#49A6F2' : '#7C5AF0',
    }));

    const tilt = -0.26;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    const stopLoop = observeOriasCanvas(
      canvas,
      ({ dt, elapsed: t }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const ox = w * 0.78;
        const oy = h * 0.34;
        const lxCenter = w * 0.24;
        const lyCenter = h * 0.28;

        // Full-width sweeping celestial ecliptic meridian arc
        if (arcGrad) {
          ctx.strokeStyle = arcGrad;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(0, h * 0.42);
          ctx.bezierCurveTo(
            w * 0.32,
            h * 0.14 + Math.sin(t * 0.7) * 8,
            w * 0.66,
            h * 0.58 + Math.cos(t * 0.6) * 8,
            w,
            h * 0.22,
          );
          ctx.stroke();
        }

        // Secondary left-horizon astrolabe ring
        ctx.save();
        ctx.translate(lxCenter, lyCenter);
        ctx.rotate(-t * 0.06);
        ctx.strokeStyle = 'rgba(124, 90, 240, 0.13)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, 62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        const lpx = lxCenter + Math.cos(t * 0.95) * 62;
        const lpy = lyCenter + Math.sin(t * 0.95) * 20;
        pushTrailPoint(cometLeft, lpx, lpy);
        drawTrailBuffer(ctx, cometLeft, '#7C5AF0', 1.8, 0.48);
        drawFastStar4(ctx, lpx, lpy, 3.2, t * 2, '#49A6F2', 0.68);

        // Primary right-sky rotating zodiac compass with calibrated radial ticks
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(t * 0.09);
        ctx.strokeStyle = 'rgba(124, 90, 240, 0.22)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 7]);
        ctx.beginPath();
        ctx.arc(0, 0, 92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        for (let tick = 0; tick < 12; tick++) {
          const a = (tick / 12) * Math.PI * 2;
          ctx.moveTo(Math.cos(a) * 86, Math.sin(a) * 86);
          ctx.lineTo(Math.cos(a) * 95, Math.sin(a) * 95);
        }
        ctx.strokeStyle = 'rgba(73,166,242,0.24)';
        ctx.stroke();
        ctx.restore();

        // Tilted dual Keplerian orbital ellipses
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(tilt);
        ctx.strokeStyle = 'rgba(73, 166, 242, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, 108, 36, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(234, 179, 8, 0.24)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 68, 22, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const exA = Math.cos(t * 1.12) * 108;
        const eyA = Math.sin(t * 1.12) * 36;
        const ax = ox + exA * cosT - eyA * sinT;
        const ay = oy + exA * sinT + eyA * cosT;
        pushTrailPoint(cometA, ax, ay);
        drawTrailBuffer(ctx, cometA, '#49A6F2', 2.9, 0.84);
        drawFastStar4(ctx, ax, ay, 4.8, t * 2.5, '#FFD426', 0.95);

        const exB = Math.cos(-t * 1.52 + 1.4) * 68;
        const eyB = Math.sin(-t * 1.52 + 1.4) * 22;
        const bx = ox + exB * cosT - eyB * sinT;
        const by = oy + exB * sinT + eyB * cosT;
        pushTrailPoint(cometB, bx, by);
        drawTrailBuffer(ctx, cometB, '#7C5AF0', 2.2, 0.78);
        drawFastStar4(ctx, bx, by, 3.6, -t * 3, '#7C5AF0', 0.9);

        // Evenly distributed twinkling observatory stardust
        for (let i = 0; i < starDust.length; i++) {
          const sd = starDust[i];
          sd.x = (sd.x + sd.vx * dt + 1) % 1;
          const sx = sd.x * w;
          const sy = sd.y * h + Math.sin(t * 1.4 + sd.phase) * 4;
          const alpha = 0.18 + 0.36 * Math.abs(Math.sin(t * 2.1 + sd.phase));
          drawFastStar4(ctx, sx, sy, sd.size, t * 0.7 + sd.phase, sd.color, alpha);
        }
        ctx.globalAlpha = 1;
      },
      { targetFps: 45, rootMargin: '60px', initialElapsed: Math.random() * 20 },
    );

    return () => {
      stopLoop();
      ro?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 w-full h-[195px] select-none"
    />
  );
}

/**
 * OriasOverviewCard — Open Astrolabe Observatory Horizon
 * Spacious, zero-box metric horizon with delicate crystal-diamond column dividers,
 * interactive per-column prismatic hover spotlight, full-width procedural Keplerian
 * orrery backdrop, and an energy-conduit target meter tipped with a Citrine star orb.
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
      className={`relative rounded-[24px] p-[1.5px] ${className}`}
      style={{
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[22.5px] overflow-hidden h-full flex flex-col justify-between text-[#1A1429]"
        style={{
          background: ORIAS_DASHBOARD_SHELL.surfaceMelt,
        }}
      >
        <OverviewOrreryCanvas />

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
                  <span
                    className="shrink-0 w-10 h-10 rounded-[14px] border inline-flex items-center justify-center shadow-[0_3px_0_rgba(82,39,204,0.14)] bg-white/95"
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
