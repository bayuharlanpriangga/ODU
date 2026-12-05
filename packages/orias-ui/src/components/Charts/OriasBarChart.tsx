import { useId, useMemo, useState } from 'react';
import {
  computeNiceYScale,
  formatChartCompactValue,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';

export interface OriasBarChartSeries {
  id: string;
  label: string;
  data: readonly number[];
  tone?: OriasChartTone;
}

export interface OriasBarChartProps {
  labels: readonly string[];
  series: readonly OriasBarChartSeries[];
  mode?: 'grouped' | 'stacked';
  height?: number;
  valuePrefix?: string;
  valueSuffix?: string;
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
const PAD_RIGHT = 18;
const PAD_BOTTOM = 34;
const PAD_LEFT = 54;

/**
 * OriasBarChart — Tactile 4-Color Crystal Bar Chart
 * - Supports single-series, grouped multi-series, and stacked column modes
 * - Rounded crystal bar heads with top specular edge bevel and staggered rise motion
 * - Hover column beam, floating Orias Prism Tooltip, legend toggling, loading & empty states
 */
export function OriasBarChart({
  labels,
  series,
  mode = 'grouped',
  height = 264,
  valuePrefix = '',
  valueSuffix = '',
  showLegend = true,
  showGrid = true,
  loading = false,
  emptyMessage = 'Belum ada data perbandingan batang untuk ditampilkan.',
  ariaLabel = 'Diagram batang kristal Orias',
  className = '',
  testId = 'orias-bar-chart',
}: OriasBarChartProps) {
  const uid = useId().replace(/:/g, '');
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const visibleSeries = useMemo(
    () =>
      series
        .map((s, originalIdx) => ({
          ...s,
          style: getOriasSeriesStyle(originalIdx, s.tone),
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

  const vbHeight = Math.max(200, height);
  const plotWidth = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotHeight;

  const yScale = useMemo(() => {
    if (mode === 'stacked') {
      const totals = labels.map((_, idx) =>
        visibleSeries.reduce((sum, s) => sum + Math.max(0, s.data[idx] ?? 0), 0)
      );
      return computeNiceYScale(totals, 4);
    }
    const allValues = visibleSeries.flatMap((s) => s.data.slice(0, labels.length));
    return computeNiceYScale(allValues, 4);
  }, [visibleSeries, labels, mode]);

  const yForValue = (val: number) => {
    const clamped = Math.max(0, Number.isFinite(val) ? val : 0);
    const ratio = yScale.max > 0 ? clamped / yScale.max : 0;
    return baselineY - ratio * plotHeight;
  };

  if (loading) {
    return (
      <div data-testid={testId} data-state="loading" className={`space-y-4 ${className}`}>
        <div className="flex items-center gap-4">
          <div className="orias-chart-skeleton h-4 w-24 rounded-md" />
          <div className="orias-chart-skeleton h-4 w-24 rounded-md" />
        </div>
        <div
          className="rounded-[14px] border border-[#E2E8F2] bg-white px-6 py-5 flex items-end justify-between gap-3"
          style={{ height }}
        >
          {[42, 68, 55, 84, 62, 92, 74].map((pct, i) => (
            <div
              key={i}
              className="orias-chart-skeleton flex-1 rounded-t-[8px]"
              style={{ height: `${pct}%` }}
            />
          ))}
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
          <rect x="6" y="18" width="6" height="12" rx="2.5" fill="#93D2FF" />
          <rect x="15" y="12" width="6" height="18" rx="2.5" fill="#5227CC" />
          <rect x="24" y="15" width="6" height="15" rx="2.5" fill="#FFD426" />
        </svg>
        <p className="text-sm font-semibold text-[#1A1429]">Data Batang Kosong</p>
        <p className="mt-1 text-xs text-[#545A6E] max-w-sm mx-auto">{emptyMessage}</p>
      </div>
    );
  }

  const slotWidth = plotWidth / Math.max(1, labels.length);
  const activeHoverIdx =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < labels.length ? hoverIndex : null;
  const hoverCenterX =
    activeHoverIdx !== null ? PAD_LEFT + activeHoverIdx * slotWidth + slotWidth / 2 : 0;
  const tooltipLeftPct = activeHoverIdx !== null ? (hoverCenterX / VB_WIDTH) * 100 : 50;
  const placeTooltipLeft = tooltipLeftPct >= 52;

  return (
    <div
      data-testid={testId}
      data-mode={mode}
      data-state="populated"
      className={`space-y-3 ${className}`}
    >
      {/* Interactive Legend Controls */}
      {showLegend && series.length > 0 && (
        <div className="flex flex-wrap items-center gap-4">
          {series.map((s, idx) => {
            const style = getOriasSeriesStyle(idx, s.tone);
            const isHidden = Boolean(hiddenIds[s.id]);
            const sumVal = s.data
              .slice(0, labels.length)
              .reduce((acc, v) => acc + (Number.isFinite(v) ? v : 0), 0);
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
                    background: `linear-gradient(180deg, ${style.fillStart}, ${style.fillEnd})`,
                  }}
                />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] font-medium text-[#545A6E] tabular-nums">
                  {formatChartCompactValue(sumVal, {
                    prefix: valuePrefix,
                    suffix: valueSuffix,
                  })}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* SVG Crystal Column Canvas */}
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
            {visibleSeries.map((s) => (
              <linearGradient
                key={s.id}
                id={`orias-bar-grad-${uid}-${s.id}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.style.fillStart} />
                <stop offset="100%" stopColor={s.style.fillEnd} />
              </linearGradient>
            ))}
          </defs>

          {/* Horizontal Hairline Grid & Y-Axis Ticks */}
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

          {/* Hover Column Halo */}
          {activeHoverIdx !== null && (
            <rect
              x={PAD_LEFT + activeHoverIdx * slotWidth + 4}
              y={PAD_TOP}
              width={Math.max(12, slotWidth - 8)}
              height={plotHeight}
              rx={10}
              fill="#E5F4FF"
              fillOpacity={0.55}
            />
          )}

          {/* Crystal Bars (Grouped or Stacked) */}
          {labels.map((label, colIdx) => {
            const slotX = PAD_LEFT + colIdx * slotWidth;
            const isDimmed = activeHoverIdx !== null && activeHoverIdx !== colIdx;
            const isActive = activeHoverIdx === colIdx;
            const colDelayMs = Math.min(260, colIdx * 32);

            if (mode === 'stacked') {
              const barW = Math.min(44, Math.max(16, slotWidth * 0.48));
              const barX = slotX + (slotWidth - barW) / 2;
              let currentBottom = baselineY;

              return (
                <g
                  key={`${label}-${colIdx}`}
                  style={{
                    opacity: isDimmed ? 0.52 : 1,
                    transition: 'opacity 160ms ease',
                  }}
                >
                  {visibleSeries.map((s, sIdx) => {
                    const val = Math.max(0, s.data[colIdx] ?? 0);
                    const segH = yScale.max > 0 ? (val / yScale.max) * plotHeight : 0;
                    const segY = currentBottom - segH;
                    const isTopSegment =
                      sIdx === visibleSeries.length - 1 ||
                      visibleSeries
                        .slice(sIdx + 1)
                        .every((nextS) => Math.max(0, nextS.data[colIdx] ?? 0) === 0);
                    currentBottom = segY - (segH > 2 ? 2 : 0);
                    if (segH <= 0.5) return null;

                    return (
                      <g key={s.id}>
                        <rect
                          x={barX}
                          y={segY}
                          width={barW}
                          height={Math.max(2, segH)}
                          rx={isTopSegment ? 7 : 3}
                          fill={`url(#orias-bar-grad-${uid}-${s.id})`}
                          stroke={isActive ? '#FFFFFF' : 'none'}
                          strokeWidth={isActive ? 1.2 : 0}
                          className="orias-chart-bar-rise"
                          style={{ animationDelay: `${colDelayMs + sIdx * 24}ms` }}
                        />
                        {isTopSegment && segH >= 8 && (
                          <rect
                            x={barX + 3}
                            y={segY + 2}
                            width={Math.max(4, barW - 6)}
                            height={2.5}
                            rx={1.5}
                            fill="#FFFFFF"
                            fillOpacity={0.5}
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            }

            // Grouped bars
            const count = Math.max(1, visibleSeries.length);
            const innerGap = count > 1 ? 5 : 0;
            const maxGroupW = Math.min(slotWidth * 0.72, count * 34 + (count - 1) * innerGap);
            const barW = Math.max(
              10,
              Math.min(32, (maxGroupW - innerGap * (count - 1)) / count)
            );
            const totalGroupW = barW * count + innerGap * (count - 1);
            const groupStartX = slotX + (slotWidth - totalGroupW) / 2;

            return (
              <g
                key={`${label}-${colIdx}`}
                style={{
                  opacity: isDimmed ? 0.52 : 1,
                  transition: 'opacity 160ms ease',
                }}
              >
                {visibleSeries.map((s, sIdx) => {
                  const val = Math.max(0, s.data[colIdx] ?? 0);
                  const barY = yForValue(val);
                  const barH = Math.max(0, baselineY - barY);
                  const barX = groupStartX + sIdx * (barW + innerGap);
                  if (barH <= 0.5) return null;

                  return (
                    <g key={s.id}>
                      <rect
                        x={barX}
                        y={barY}
                        width={barW}
                        height={barH}
                        rx={Math.min(8, barW / 2.2)}
                        fill={`url(#orias-bar-grad-${uid}-${s.id})`}
                        stroke={isActive ? s.style.stroke : 'none'}
                        strokeWidth={isActive ? 1.2 : 0}
                        className="orias-chart-bar-rise"
                        style={{ animationDelay: `${colDelayMs + sIdx * 28}ms` }}
                      />
                      {/* Top Crystal Specular Rim */}
                      {barH >= 10 && (
                        <rect
                          x={barX + 3}
                          y={barY + 2.5}
                          width={Math.max(4, barW - 6)}
                          height={2.5}
                          rx={1.5}
                          fill="#FFFFFF"
                          fillOpacity={0.48}
                        />
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* X-Axis Labels */}
          {labels.map((label, idx) => {
            const centerX = PAD_LEFT + idx * slotWidth + slotWidth / 2;
            const isHovered = activeHoverIdx === idx;
            return (
              <text
                key={`x-${label}-${idx}`}
                x={centerX}
                y={vbHeight - 8}
                textAnchor="middle"
                className={`font-mono text-[11px] transition-colors ${
                  isHovered ? 'fill-[#5227CC] font-semibold' : 'fill-[#646B82]'
                }`}
              >
                {label}
              </text>
            );
          })}

          {/* Interactive Column Hit Areas */}
          {labels.map((label, idx) => (
            <rect
              key={`hit-col-${label}-${idx}`}
              x={PAD_LEFT + idx * slotWidth}
              y={PAD_TOP}
              width={slotWidth}
              height={plotHeight}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoverIndex(idx)}
              onClick={() => setHoverIndex(idx)}
            />
          ))}
        </svg>

        {/* Floating Orias Prism Tooltip */}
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
              {visibleSeries.map((s) => (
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
                    {formatChartCompactValue(s.data[activeHoverIdx] ?? 0, {
                      prefix: valuePrefix,
                      suffix: valueSuffix,
                      compact: false,
                    })}
                  </span>
                </div>
              ))}
            </div>
            {mode === 'stacked' && visibleSeries.length > 1 && (
              <div className="mt-1.5 pt-1.5 border-t border-[#E6ECF5] flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#545A6E]">Total</span>
                <span className="font-mono font-bold text-[#5227CC] tabular-nums">
                  {formatChartCompactValue(
                    visibleSeries.reduce(
                      (sum, s) => sum + Math.max(0, s.data[activeHoverIdx] ?? 0),
                      0
                    ),
                    { prefix: valuePrefix, suffix: valueSuffix, compact: false }
                  )}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
