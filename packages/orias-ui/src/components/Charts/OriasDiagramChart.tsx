import { useId, useMemo, useState } from 'react';
import {
  buildSmoothAreaPath,
  computeNiceYScale,
  formatChartCompactValue,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';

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
const PAD_TOP = 20;
const PAD_RIGHT = 20;
const PAD_BOTTOM = 34;
const PAD_LEFT = 54;

/**
 * OriasDiagramChart — Multi-Series Crystal Area & Line Diagram Chart
 * - Monotone cubic Bezier curves with translucent 4-color Orias vertical gradients
 * - Interactive magnetic crosshair beam, Citrine active star & floating Prism Tooltip
 * - Clickable series legend toggling, loading skeleton, and empty state built-in
 */
export function OriasDiagramChart({
  labels,
  series,
  height = 270,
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
      // Prevent hiding all series simultaneously
      const remaining = series.filter((s) => !next[s.id]).length;
      if (remaining === 0) return prev;
      return next;
    });
  };

  const hasData =
    labels.length > 0 &&
    series.some((s) => s.data.length > 0 && s.data.some((v) => Number.isFinite(v)));

  const vbHeight = Math.max(200, height);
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
    return visibleSeries.map((s) => {
      const pts = labels.map((_, idx) => ({
        x: xForIndex(idx),
        y: yForValue(s.data[idx] ?? 0),
        value: s.data[idx] ?? 0,
      }));
      const { linePath, areaPath } = buildSmoothAreaPath(pts, baselineY);
      return {
        ...s,
        pts,
        linePath,
        areaPath,
      };
    });
  }, [visibleSeries, labels, yScale.max, baselineY, plotWidth, plotHeight]);

  // Show at most ~7 readable X labels
  const labelStride = labels.length > 8 ? Math.ceil(labels.length / 7) : 1;

  if (loading) {
    return (
      <div data-testid={testId} data-state="loading" className={`space-y-4 ${className}`}>
        <div className="flex items-center gap-4">
          <div className="orias-chart-skeleton h-4 w-24 rounded-md" />
          <div className="orias-chart-skeleton h-4 w-28 rounded-md" />
        </div>
        <div
          className="relative rounded-[14px] border border-[#E2E8F2] bg-white p-4 overflow-hidden"
          style={{ height }}
        >
          <div className="h-full flex flex-col justify-between">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex items-center gap-3">
                <div className="orias-chart-skeleton h-3 w-9 rounded" />
                <div className="h-px flex-1 bg-[#E9ECF2]" />
              </div>
            ))}
          </div>
          <div className="orias-chart-skeleton absolute inset-x-14 bottom-8 h-28 rounded-xl opacity-65" />
        </div>
      </div>
    );
  }

  if (!hasData) {
    return (
      <div
        data-testid={testId}
        data-state="empty"
        className={`rounded-[14px] border border-dashed border-[#CBD4E1] bg-white/80 px-6 py-12 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mx-auto mb-3"
        >
          <rect x="4" y="6" width="28" height="24" rx="7" fill="#E5F4FF" stroke="#93D2FF" strokeWidth="1.5" />
          <path d="M9 23L14.5 17.5L19 20.5L26.5 12.5" stroke="#5227CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27.5 6.5L28.6 9.4L31.5 10.5L28.6 11.6L27.5 14.5L26.4 11.6L23.5 10.5L26.4 9.4L27.5 6.5Z" fill="#FFD426" />
        </svg>
        <p className="text-sm font-semibold text-[#1A1429]">Data Belum Tersedia</p>
        <p className="mt-1 text-xs text-[#545A6E] max-w-sm mx-auto">{emptyMessage}</p>
      </div>
    );
  }

  const activeHoverIdx =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < labels.length ? hoverIndex : null;
  const hoverX = activeHoverIdx !== null ? xForIndex(activeHoverIdx) : 0;
  const tooltipLeftPct = activeHoverIdx !== null ? (hoverX / VB_WIDTH) * 100 : 50;
  const placeTooltipLeft = tooltipLeftPct >= 52;

  return (
    <div data-testid={testId} data-state="populated" className={`space-y-3 ${className}`}>
      {/* Interactive Legend Controls */}
      {showLegend && series.length > 0 && (
        <div className="flex flex-wrap items-center gap-4">
          {series.map((s, idx) => {
            const style = getOriasSeriesStyle(idx, s.tone);
            const isHidden = Boolean(hiddenIds[s.id]);
            const latestVal = s.data[s.data.length - 1] ?? 0;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSeries(s.id)}
                aria-pressed={!isHidden}
                className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] rounded-md py-0.5 ${
                  isHidden ? 'opacity-40 line-through text-[#646B82]' : 'text-[#1A1429]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-[4px] shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${style.fillStart}, ${style.fillEnd})`,
                    boxShadow: isHidden ? 'none' : `0 1px 4px ${style.stroke}40`,
                  }}
                />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] font-medium text-[#545A6E] tabular-nums">
                  {formatChartCompactValue(latestVal, {
                    prefix: valuePrefix,
                    suffix: valueSuffix,
                  })}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* SVG Crystal Plot Area */}
      <div
        className="relative w-full select-none"
        onMouseLeave={() => setHoverIndex(null)}
      >
        <svg
          viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
          className="w-full h-auto block overflow-visible"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            {computedPaths.map((s) => (
              <linearGradient
                key={s.id}
                id={`orias-area-grad-${uid}-${s.id}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.style.fillStart} stopOpacity="0.32" />
                <stop offset="68%" stopColor={s.style.fillEnd} stopOpacity="0.09" />
                <stop offset="100%" stopColor={s.style.fillEnd} stopOpacity="0.01" />
              </linearGradient>
            ))}
            {computedPaths.map((s, seriesIdx) => (
              <clipPath key={`clip-${s.id}`} id={`orias-area-clip-${uid}-${s.id}`}>
                <rect
                  x={PAD_LEFT}
                  y={PAD_TOP - 8}
                  width={plotWidth}
                  height={plotHeight + 16}
                  className="orias-chart-area-sweep"
                  style={{
                    transformOrigin: `${PAD_LEFT}px ${PAD_TOP}px`,
                    animationDelay: `${seriesIdx * 110}ms`,
                  }}
                />
              </clipPath>
            ))}
          </defs>

          {/* Horizontal Hairline Grid & Tabular Y-Axis Ticks */}
          {yScale.ticks.map((tick) => {
            const y = yForValue(tick);
            return (
              <g key={tick}>
                {showGrid && (
                  <line
                    x1={PAD_LEFT}
                    y1={y}
                    x2={VB_WIDTH - PAD_RIGHT}
                    y2={y}
                    stroke={tick === 0 ? '#D4DBE6' : '#E6ECF5'}
                    strokeWidth={tick === 0 ? 1.2 : 1}
                    strokeDasharray={tick === 0 ? undefined : '3 4'}
                  />
                )}
                <text
                  x={PAD_LEFT - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#646B82] font-mono text-[11px]"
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
                className={`font-mono text-[11px] transition-colors ${
                  isHovered ? 'fill-[#5227CC] font-semibold' : 'fill-[#646B82]'
                }`}
              >
                {label}
              </text>
            );
          })}

          {/* Translucent Area Fills (Synchronized Left-to-Right Sweep) */}
          {showAreaFill &&
            computedPaths.map((s, seriesIdx) => (
              <path
                key={`area-${s.id}`}
                d={s.areaPath}
                fill={`url(#orias-area-grad-${uid}-${s.id})`}
                clipPath={`url(#orias-area-clip-${uid}-${s.id})`}
                className="orias-chart-area-reveal"
                style={{ animationDelay: `${seriesIdx * 110}ms` }}
              />
            ))}

          {/* Hover Vertical Crosshair Beam */}
          {activeHoverIdx !== null && (
            <line
              x1={hoverX}
              y1={PAD_TOP}
              x2={hoverX}
              y2={baselineY}
              stroke="#49A6F2"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          )}

          {/* Smooth Monotone Crystal Lines (Animated Stroke Draw) */}
          {computedPaths.map((s, seriesIdx) => (
            <path
              key={`line-${s.id}`}
              d={s.linePath}
              pathLength={100}
              fill="none"
              stroke={s.style.stroke}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="orias-chart-line-draw"
              style={{ animationDelay: `${seriesIdx * 110}ms` }}
            />
          ))}

          {/* Active Vertex Markers + Citrine Star on Primary Series */}
          {activeHoverIdx !== null &&
            computedPaths.map((s, seriesIdx) => {
              const pt = s.pts[activeHoverIdx];
              if (!pt) return null;
              return (
                <g key={`dot-${s.id}`}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={8}
                    fill={s.style.fillStart}
                    fillOpacity={0.24}
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={4.5}
                    fill="#FFFFFF"
                    stroke={s.style.stroke}
                    strokeWidth={2.5}
                  />
                  {seriesIdx === 0 && (
                    <path
                      d={`M ${pt.x + 8} ${pt.y - 12} L ${pt.x + 9.2} ${pt.y - 8.8} L ${pt.x + 12.4} ${pt.y - 7.6} L ${pt.x + 9.2} ${pt.y - 6.4} L ${pt.x + 8} ${pt.y - 3.2} L ${pt.x + 6.8} ${pt.y - 6.4} L ${pt.x + 3.6} ${pt.y - 7.6} L ${pt.x + 6.8} ${pt.y - 8.8} Z`}
                      fill="#FFD426"
                      stroke="#E5B800"
                      strokeWidth="0.6"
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
                y={PAD_TOP}
                width={Math.max(12, rectRight - rectX)}
                height={plotHeight}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIndex(idx)}
                onClick={() => setHoverIndex(idx)}
              />
            );
          })}
        </svg>

        {/* Floating Orias Crystal Tooltip */}
        {activeHoverIdx !== null && (
          <div
            data-testid={`${testId}-tooltip`}
            className="orias-chart-tooltip pointer-events-none absolute top-2 z-20 min-w-[168px] px-3 py-2.5"
            style={{
              left: `${tooltipLeftPct}%`,
              transform: placeTooltipLeft
                ? 'translateX(calc(-100% - 14px))'
                : 'translateX(14px)',
            }}
          >
            <p className="text-[11px] font-semibold text-[#545A6E] mb-1.5">
              {labels[activeHoverIdx]}
            </p>
            <div className="space-y-1">
              {computedPaths.map((s) => {
                const val = s.data[activeHoverIdx] ?? 0;
                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-4 text-xs"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[#1A1429] font-medium">
                      <span
                        className="w-2 h-2 rounded-[3px] shrink-0"
                        style={{ backgroundColor: s.style.stroke }}
                      />
                      {s.label}
                    </span>
                    <span className="font-mono font-bold text-[#1A1429] tabular-nums">
                      {formatChartCompactValue(val, {
                        prefix: valuePrefix,
                        suffix: valueSuffix,
                        compact: false,
                      })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Backwards-compatible aliases */
export type OriasAreaChartSeries = OriasDiagramChartSeries;
export type OriasAreaChartProps = OriasDiagramChartProps;
export const OriasAreaChart = OriasDiagramChart;

