import { useId, useMemo, useState } from 'react';
import {
  buildSmoothAreaPath,
  computeNiceYScale,
  formatChartCompactValue,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import {
  OriasChartEmpty,
  OriasChartFloorShelf,
  OriasChartGemDot,
  OriasChartStage,
  OriasChartStar,
  OriasChartTooltip,
} from './OriasChartPrimitives';
import { OriasChartEnergyFx, type ChartEnergyCurve } from './OriasChartEnergyFx';

export interface OriasDiagramChartSeries {
  id: string;
  label: string;
  data: readonly number[];
  tone?: OriasChartTone;
}

export interface OriasDiagramChartProps {
  labels: readonly string[];
  series: readonly OriasDiagramChartSeries[];
  height?: number;
  valuePrefix?: string;
  valueSuffix?: string;
  showAreaFill?: boolean;
  showLegend?: boolean;
  showGrid?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const VB_WIDTH = 720;
const PAD_TOP = 28;
const PAD_RIGHT = 28;
const PAD_BOTTOM = 42;
const PAD_LEFT = 58;

/**
 * Sample dense smooth points along a series using Catmull-Rom interpolation
 * so 60fps living starlight comets glide faithfully along the exact curved ribbon!
 */
function sampleSmoothCurvePoints(
  pts: readonly { x: number; y: number }[],
  substeps = 10
): { x: number; y: number }[] {
  if (pts.length < 2) return [...pts];
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < substeps; s++) {
      const t = s / substeps;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      out.push({ x, y });
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/**
 * OriasDiagramChart — 3D Holographic Crystal Ribbon Waves + 60fps Living Starlight Comets
 * - Layered 3D depth-extruded translucent crystal ribbons rising above a 3D frosted crystal plinth
 * - 60fps Canvas starlight energy comets continuously flowing along every curve + crosshair spark bursts
 * - Automatic Peak Star Crown, magnetic vertical scrying light-curtain, interactive legend isolation,
 *   and spring-gliding crystal lens tooltip with period-over-period % delta
 */
export function OriasDiagramChart({
  labels,
  series,
  height = 290,
  valuePrefix = '',
  valueSuffix = '',
  showAreaFill = true,
  showLegend = true,
  showGrid = true,
  loading = false,
  emptyMessage = 'Belum ada data analitik untuk rentang waktu ini.',
  ariaLabel = 'Diagram area dan garis Orias',
  className = '',
  testId = 'orias-diagram-chart',
}: OriasDiagramChartProps) {
  const uid = useId().replace(/:/g, '');
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [focusedSeriesId, setFocusedSeriesId] = useState<string | null>(null);

  const visibleSeries = useMemo(
    () =>
      series
        .map((s, originalIndex) => ({
          ...s,
          style: getOriasSeriesStyle(originalIndex, s.tone),
        }))
        .filter((s) => !hiddenIds[s.id]),
    [series, hiddenIds]
  );

  const toggleSeries = (id: string) => {
    setHiddenIds((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (series.filter((s) => !next[s.id]).length === 0) return prev;
      return next;
    });
  };

  const hasData =
    labels.length > 0 &&
    series.some((s) => s.data.length > 0 && s.data.some((v) => Number.isFinite(v)));

  const vbHeight = Math.max(220, height);
  const plotWidth = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotHeight;

  const yScale = useMemo(() => {
    const allValues = visibleSeries.flatMap((s) => s.data.slice(0, labels.length));
    return computeNiceYScale(allValues, 4);
  }, [visibleSeries, labels.length]);

  const xForIndex = (idx: number) => {
    if (labels.length <= 1) return PAD_LEFT + plotWidth / 2;
    return PAD_LEFT + (idx / (labels.length - 1)) * plotWidth;
  };

  const yForValue = (val: number) => {
    const clamped = Math.max(0, Number.isFinite(val) ? val : 0);
    const ratio = yScale.max > 0 ? clamped / yScale.max : 0;
    return baselineY - ratio * plotHeight;
  };

  const computedPaths = useMemo(() => {
    return visibleSeries.map((s, sIdx) => {
      const pts = labels.map((_, idx) => ({
        x: xForIndex(idx),
        y: yForValue(s.data[idx] ?? 0),
        value: s.data[idx] ?? 0,
      }));
      const { linePath, areaPath } = buildSmoothAreaPath(pts, baselineY);
      const sampled = sampleSmoothCurvePoints(pts, 10);
      // 3D ribbon back-extrusion offset slightly upward-right for physical crystal wave depth
      const depthDx = 6;
      const depthDy = -4.5;
      const backPts = pts.map((p) => ({ x: p.x + depthDx, y: p.y + depthDy }));
      const backPaths = buildSmoothAreaPath(backPts, baselineY - 4);
      return {
        ...s,
        depthOrder: sIdx,
        pts,
        sampled,
        linePath,
        areaPath,
        backLinePath: backPaths.linePath,
      };
    });
  }, [visibleSeries, labels, yScale.max, baselineY, plotWidth, plotHeight]);

  // Peak point on primary visible series for subtle floating Star Crown
  const primaryPeak = useMemo(() => {
    const primary = computedPaths[0];
    if (!primary || primary.pts.length < 2) return null;
    let bestIdx = 0;
    for (let i = 1; i < primary.pts.length; i++) {
      if (primary.pts[i].value > primary.pts[bestIdx].value) bestIdx = i;
    }
    return {
      idx: bestIdx,
      pt: primary.pts[bestIdx],
      color: primary.style.stroke,
    };
  }, [computedPaths]);

  const energyCurves: ChartEnergyCurve[] = useMemo(
    () =>
      computedPaths.map((s) => ({
        id: s.id,
        color: s.style.stroke,
        glow: s.style.fillStart,
        points: s.sampled,
      })),
    [computedPaths]
  );

  const labelStride = labels.length > 8 ? Math.ceil(labels.length / 7) : 1;

  if (loading) {
    return (
      <div data-testid={testId} data-state="loading" className={`space-y-3.5 ${className}`}>
        <div className="flex items-center gap-2.5">
          <div className="orias-chart-skeleton h-8 w-32 rounded-[11px]" />
          <div className="orias-chart-skeleton h-8 w-36 rounded-[11px]" />
          <div className="orias-chart-skeleton h-8 w-28 rounded-[11px]" />
        </div>
        <OriasChartStage>
          <div className="relative overflow-hidden" style={{ height }}>
            <div className="h-full flex flex-col justify-between py-2">
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex items-center gap-3">
                  <div className="orias-chart-skeleton h-3 w-10 rounded" />
                  <div className="h-px flex-1 bg-[#E8ECF8]" />
                </div>
              ))}
            </div>
            <div className="orias-chart-skeleton absolute inset-x-14 bottom-7 h-32 rounded-[18px] opacity-70" />
          </div>
        </OriasChartStage>
      </div>
    );
  }

  if (!hasData) {
    return (
      <OriasChartEmpty
        testId={testId}
        title="Data Belum Tersedia"
        message={emptyMessage}
        className={className}
      />
    );
  }

  const activeHoverIdx =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < labels.length ? hoverIndex : null;
  const hoverX = activeHoverIdx !== null ? xForIndex(activeHoverIdx) : PAD_LEFT;

  const primaryActivePt =
    activeHoverIdx !== null ? computedPaths[0]?.pts[activeHoverIdx] ?? null : null;
  const tooltipXPct = activeHoverIdx !== null ? (hoverX / VB_WIDTH) * 100 : 50;
  const tooltipYPct =
    primaryActivePt !== null
      ? Math.max(12, Math.min(68, (primaryActivePt.y / vbHeight) * 100))
      : 16;

  const burstPoints =
    activeHoverIdx !== null
      ? computedPaths
          .map((s) => {
            const p = s.pts[activeHoverIdx];
            return p ? { x: p.x, y: p.y, color: s.style.fillStart } : null;
          })
          .filter((v): v is { x: number; y: number; color: string } => v !== null)
      : [];

  return (
    <div data-testid={testId} data-state="populated" className={`space-y-3.5 ${className}`}>
      {/* Interactive 3D Crystal Legend Gem Buttons */}
      {showLegend && series.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {series.map((s, idx) => {
            const style = getOriasSeriesStyle(idx, s.tone);
            const isHidden = Boolean(hiddenIds[s.id]);
            const isFocused = focusedSeriesId === s.id;
            const activeVal =
              activeHoverIdx !== null
                ? s.data[activeHoverIdx] ?? 0
                : s.data[s.data.length - 1] ?? 0;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSeries(s.id)}
                onMouseEnter={() => !isHidden && setFocusedSeriesId(s.id)}
                onMouseLeave={() => setFocusedSeriesId(null)}
                aria-pressed={!isHidden}
                className={`orias-chart-legend-pill inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] ${
                  isHidden
                    ? 'opacity-40 line-through text-[#646B82]'
                    : isFocused
                      ? 'text-[#5227CC]'
                      : 'text-[#1A1429]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="relative w-3 h-3 rounded-full shrink-0"
                  style={{
                    background: `radial-gradient(circle at 32% 28%, #FFFFFF 0%, ${style.fillStart} 38%, ${style.fillEnd} 100%)`,
                    boxShadow: isHidden ? 'none' : `0 2px 7px ${style.stroke}55`,
                  }}
                />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] font-bold text-[#525A72] tabular-nums">
                  {formatChartCompactValue(activeVal, {
                    prefix: valuePrefix,
                    suffix: valueSuffix,
                  })}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 3D Crystal Observatory Plot Stage with 60fps Starlight Energy Overlay */}
      <OriasChartStage onMouseLeave={() => setHoverIndex(null)}>
        <div className="relative w-full">
          <svg
            viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
            className="w-full h-auto block overflow-visible"
            role="img"
            aria-label={ariaLabel}
          >
            <defs>
              {computedPaths.map((s) => (
                <linearGradient
                  key={`area-g-${s.id}`}
                  id={`orias-area-grad-${uid}-${s.id}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={s.style.fillStart} stopOpacity="0.44" />
                  <stop offset="52%" stopColor={s.style.fillEnd} stopOpacity="0.16" />
                  <stop offset="100%" stopColor={s.style.fillEnd} stopOpacity="0.02" />
                </linearGradient>
              ))}
              {computedPaths.map((s) => (
                <linearGradient
                  key={`line-g-${s.id}`}
                  id={`orias-line-grad-${uid}-${s.id}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor={s.style.fillStart} />
                  <stop offset="50%" stopColor={s.style.stroke} />
                  <stop offset="100%" stopColor={s.style.fillStart} />
                </linearGradient>
              ))}
              <linearGradient id={`orias-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.03" />
                <stop offset="28%" stopColor="#49A6F2" stopOpacity="0.28" />
                <stop offset="76%" stopColor="#7C5AF0" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FFD426" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id={`orias-beam-line-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.25" />
                <stop offset="45%" stopColor="#49A6F2" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FFD426" stopOpacity="0.85" />
              </linearGradient>
              {computedPaths.map((s, seriesIdx) => (
                <clipPath key={`clip-${s.id}`} id={`orias-area-clip-${uid}-${s.id}`}>
                  <rect
                    x={PAD_LEFT - 4}
                    y={PAD_TOP - 14}
                    width={plotWidth + 16}
                    height={plotHeight + 24}
                    className="orias-chart-area-sweep"
                    style={{
                      transformOrigin: `${PAD_LEFT}px ${PAD_TOP}px`,
                      animationDelay: `${seriesIdx * 100}ms`,
                    }}
                  />
                </clipPath>
              ))}
            </defs>

            {/* Horizontal Observatory Hairline Grid & Y-Axis Ticks */}
            {yScale.ticks.map((tick) => {
              const y = yForValue(tick);
              return (
                <g key={tick}>
                  {showGrid && tick !== 0 && (
                    <line
                      x1={PAD_LEFT}
                      y1={y}
                      x2={VB_WIDTH - PAD_RIGHT}
                      y2={y}
                      stroke="rgba(180, 194, 228, 0.36)"
                      strokeWidth={1}
                      strokeDasharray="3 5"
                    />
                  )}
                  <text
                    x={PAD_LEFT - 12}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-[#646D85] font-mono text-[10.5px] font-semibold"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    {formatChartCompactValue(tick, {
                      prefix: valuePrefix,
                      suffix: valueSuffix,
                    })}
                  </text>
                </g>
              );
            })}

            {/* 3D Frosted Crystal Floor Plinth */}
            <OriasChartFloorShelf
              x={PAD_LEFT}
              width={plotWidth}
              baselineY={baselineY}
              depthX={10}
              depthY={7}
              uid={uid}
            />

            {/* X-Axis Labels */}
            {labels.map((label, idx) => {
              const shouldShow = idx % labelStride === 0 || idx === labels.length - 1;
              if (!shouldShow) return null;
              const isHovered = activeHoverIdx === idx;
              return (
                <text
                  key={`${label}-${idx}`}
                  x={xForIndex(idx)}
                  y={vbHeight - 8}
                  textAnchor={
                    idx === 0 ? 'start' : idx === labels.length - 1 ? 'end' : 'middle'
                  }
                  className={`font-mono text-[10.5px] transition-colors duration-150 ${
                    isHovered ? 'fill-[#5227CC] font-bold' : 'fill-[#646D85] font-medium'
                  }`}
                >
                  {label}
                </text>
              );
            })}

            {/* 3D Layered Translucent Glass Area Curtains */}
            {showAreaFill &&
              computedPaths.map((s, seriesIdx) => {
                const isDimmed = focusedSeriesId !== null && focusedSeriesId !== s.id;
                return (
                  <path
                    key={`area-${s.id}`}
                    d={s.areaPath}
                    fill={`url(#orias-area-grad-${uid}-${s.id})`}
                    clipPath={`url(#orias-area-clip-${uid}-${s.id})`}
                    className="orias-chart-area-reveal transition-opacity duration-200"
                    style={{
                      animationDelay: `${seriesIdx * 100}ms`,
                      opacity: isDimmed ? 0.14 : 1,
                    }}
                  />
                );
              })}

            {/* Smooth Magnetic Gliding Prism Light-Beam Crosshair */}
            {activeHoverIdx !== null && (
              <g
                className="orias-chart-crosshair-glide pointer-events-none"
                style={{ transform: `translateX(${hoverX}px)` }}
              >
                <rect
                  x={-18}
                  y={PAD_TOP - 6}
                  width={36}
                  height={plotHeight + 6}
                  rx={14}
                  fill={`url(#orias-beam-${uid})`}
                />
                <line
                  x1={0}
                  y1={PAD_TOP - 6}
                  x2={0}
                  y2={baselineY}
                  stroke={`url(#orias-beam-line-${uid})`}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <ellipse cx={0} cy={baselineY} rx={15} ry={3} fill="#49A6F2" fillOpacity={0.38} />
              </g>
            )}

            {/* 3D Extruded Holographic Crystal Ribbons (Back 3D Edge + Ambient Aura + Front Ribbon + Specular Rim) */}
            {computedPaths.map((s, seriesIdx) => {
              const isDimmed = focusedSeriesId !== null && focusedSeriesId !== s.id;
              const isFocused = focusedSeriesId === s.id;
              return (
                <g
                  key={`curve-group-${s.id}`}
                  style={{
                    opacity: isDimmed ? 0.2 : 1,
                    transition: 'opacity 200ms ease',
                  }}
                >
                  {/* 3D Back Depth-Extruded Translucent Glass Edge */}
                  <path
                    d={s.backLinePath}
                    pathLength={100}
                    fill="none"
                    stroke={s.style.fillStart}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity="0.34"
                    className="orias-chart-line-draw"
                    style={{ animationDelay: `${seriesIdx * 100}ms` }}
                  />
                  {/* Ambient Luminous Under-Glow */}
                  <path
                    d={s.linePath}
                    pathLength={100}
                    fill="none"
                    stroke={s.style.fillStart}
                    strokeWidth={isFocused ? 11 : 8.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={isFocused ? 0.34 : 0.2}
                    className="orias-chart-line-draw"
                    style={{ animationDelay: `${seriesIdx * 100}ms` }}
                  />
                  {/* Main Sculpted 3D Crystal Ribbon */}
                  <path
                    d={s.linePath}
                    pathLength={100}
                    fill="none"
                    stroke={`url(#orias-line-grad-${uid}-${s.id})`}
                    strokeWidth={isFocused ? 4.2 : 3.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="orias-chart-line-draw"
                    style={{ animationDelay: `${seriesIdx * 100}ms` }}
                  />
                  {/* Crisp White Specular Glass Crest */}
                  <path
                    d={s.linePath}
                    pathLength={100}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={0.72}
                    transform="translate(0 -1.05)"
                    className="orias-chart-line-draw"
                    style={{ animationDelay: `${seriesIdx * 100}ms` }}
                  />
                </g>
              );
            })}

            {/* Automatic Floating Peak Star Crown on Primary Series */}
            {primaryPeak && activeHoverIdx === null && (
              <g className="pointer-events-none">
                <OriasChartStar
                  cx={primaryPeak.pt.x}
                  cy={Math.max(PAD_TOP - 8, primaryPeak.pt.y - 14)}
                  radius={6.2}
                  fill="#FFD426"
                  haloColor="#FFD426"
                  haloOpacity={0.36}
                  className="orias-stat-outlier-pulse"
                  style={{
                    transformOrigin: `${primaryPeak.pt.x}px ${Math.max(PAD_TOP - 8, primaryPeak.pt.y - 14)}px`,
                  }}
                />
              </g>
            )}

            {/* Idle Endpoint Crystal Pearls */}
            {activeHoverIdx === null &&
              computedPaths.map((s) => {
                const lastPt = s.pts[s.pts.length - 1];
                if (!lastPt) return null;
                const isDimmed = focusedSeriesId !== null && focusedSeriesId !== s.id;
                return (
                  <g
                    key={`end-${s.id}`}
                    style={{ opacity: isDimmed ? 0.2 : 1, transition: 'opacity 200ms ease' }}
                  >
                    <OriasChartGemDot cx={lastPt.x} cy={lastPt.y} r={4.8} color={s.style.stroke} />
                  </g>
                );
              })}

            {/* Active 3D Crystal Pearl Vertices + Citrine Star */}
            {activeHoverIdx !== null &&
              computedPaths.map((s, seriesIdx) => {
                const pt = s.pts[activeHoverIdx];
                if (!pt) return null;
                const isDimmed = focusedSeriesId !== null && focusedSeriesId !== s.id;
                return (
                  <g
                    key={`dot-${s.id}`}
                    style={{ opacity: isDimmed ? 0.24 : 1, transition: 'opacity 180ms ease' }}
                  >
                    <OriasChartGemDot cx={pt.x} cy={pt.y} r={5.6} color={s.style.stroke} active />
                    {seriesIdx === 0 && (
                      <OriasChartStar
                        cx={pt.x + 12}
                        cy={pt.y - 12}
                        radius={6}
                        fill="#FFD426"
                        haloColor="#FFD426"
                      />
                    )}
                  </g>
                );
              })}

            {/* Accessible Pointer Capture Slices */}
            {labels.map((label, idx) => {
              const x = xForIndex(idx);
              const sliceW =
                labels.length > 1 ? plotWidth / (labels.length - 1) : plotWidth;
              const rectX = Math.max(PAD_LEFT, x - sliceW / 2);
              const rectRight = Math.min(VB_WIDTH - PAD_RIGHT, x + sliceW / 2);
              return (
                <rect
                  key={`hit-${label}-${idx}`}
                  x={rectX}
                  y={PAD_TOP - 6}
                  width={Math.max(12, rectRight - rectX)}
                  height={plotHeight + 6}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseEnter={() => setHoverIndex(idx)}
                  onClick={() => setHoverIndex(idx)}
                />
              );
            })}
          </svg>

          {/* 60fps Living Starlight Comets Gliding Along Curves + Intersection Sparks */}
          <OriasChartEnergyFx
            mode="ribbon-flow"
            vbWidth={VB_WIDTH}
            vbHeight={vbHeight}
            curves={energyCurves}
            burstPoints={burstPoints}
            burstKey={activeHoverIdx !== null ? `col-${activeHoverIdx}` : undefined}
          />
        </div>

        {/* Spring-Gliding 3D Crystal Lens Tooltip with Step Delta */}
        {activeHoverIdx !== null && (
          <OriasChartTooltip
            testId={`${testId}-tooltip`}
            xPct={tooltipXPct}
            yPct={tooltipYPct}
            className="min-w-[196px]"
          >
            <div className="flex items-center justify-between gap-3 pb-1.5 mb-1.5 border-b border-[#E6ECF8]">
              <p className="font-display text-[11.5px] font-extrabold text-[#5227CC]">
                {labels[activeHoverIdx]}
              </p>
              {activeHoverIdx > 0 && (
                <span className="font-mono text-[10px] font-semibold text-[#7A849E]">
                  vs {labels[activeHoverIdx - 1]}
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              {computedPaths.map((s) => {
                const val = s.data[activeHoverIdx] ?? 0;
                const prevVal = activeHoverIdx > 0 ? s.data[activeHoverIdx - 1] : undefined;
                const deltaPct =
                  prevVal !== undefined && prevVal > 0
                    ? ((val - prevVal) / prevVal) * 100
                    : null;
                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[#1A1429] font-semibold">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{
                          background: `radial-gradient(circle at 32% 28%, #FFFFFF 0%, ${s.style.fillStart} 42%, ${s.style.stroke} 100%)`,
                        }}
                      />
                      {s.label}
                    </span>
                    <span className="inline-flex items-baseline gap-1.5 font-mono tabular-nums">
                      <span className="font-bold text-[#1A1429]">
                        {formatChartCompactValue(val, {
                          prefix: valuePrefix,
                          suffix: valueSuffix,
                          compact: false,
                        })}
                      </span>
                      {deltaPct !== null && (
                        <span
                          className={`text-[10px] font-bold ${
                            deltaPct >= 0 ? 'text-[#5227CC]' : 'text-[#E11D48]'
                          }`}
                        >
                          {deltaPct >= 0 ? '+' : ''}
                          {deltaPct.toFixed(0)}%
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </OriasChartTooltip>
        )}
      </OriasChartStage>
    </div>
  );
}

/** Backwards-compatible aliases */
export type OriasAreaChartSeries = OriasDiagramChartSeries;
export type OriasAreaChartProps = OriasDiagramChartProps;
export const OriasAreaChart = OriasDiagramChart;
