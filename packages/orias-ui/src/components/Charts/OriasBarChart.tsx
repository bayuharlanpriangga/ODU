import { useId, useMemo, useState } from 'react';
import {
  computeNiceYScale,
  formatChartCompactValue,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import {
  OriasChartCrystalPrism3D,
  OriasChartEmpty,
  OriasChartFloorShelf,
  OriasChartStage,
  OriasChartStar,
  OriasChartTooltip,
} from './OriasChartPrimitives';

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
const PAD_TOP = 30;
const PAD_RIGHT = 28;
const PAD_BOTTOM = 42;
const PAD_LEFT = 58;

/**
 * OriasBarChart — True 3D Isometric Extruded Crystal Monolith Bar Chart (Full-HD+++)
 * - Every bar is a genuine 3-face 3D isometric crystal prism (sunlit angled top roof cap,
 *   shaded right extruded wall, translucent front glass facet with internal refraction)
 *   grounded physically on a 3D Frosted Crystal Floor Plinth
 * - Hovering levitates the entire 3D monolith column upward with prism spotlight & star crown
 */
export function OriasBarChart({
  labels,
  series,
  mode = 'grouped',
  height = 286,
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
  const [focusedSeriesId, setFocusedSeriesId] = useState<string | null>(null);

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

  const vbHeight = Math.max(220, height);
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
      <div data-testid={testId} data-state="loading" className={`space-y-3.5 ${className}`}>
        <div className="flex items-center gap-2.5">
          <div className="orias-chart-skeleton h-8 w-28 rounded-[11px]" />
          <div className="orias-chart-skeleton h-8 w-32 rounded-[11px]" />
        </div>
        <OriasChartStage>
          <div
            className="px-4 py-4 flex items-end justify-between gap-3.5"
            style={{ height }}
          >
            {[42, 68, 55, 84, 62, 92, 74].map((pct, i) => (
              <div
                key={i}
                className="orias-chart-skeleton flex-1 rounded-t-[11px]"
                style={{ height: `${pct}%` }}
              />
            ))}
          </div>
        </OriasChartStage>
      </div>
    );
  }

  if (!hasData) {
    return (
      <OriasChartEmpty
        testId={testId}
        title="Data Batang Kosong"
        message={emptyMessage}
        className={className}
      />
    );
  }

  const slotWidth = plotWidth / Math.max(1, labels.length);
  const activeHoverIdx =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < labels.length ? hoverIndex : null;
  const hoverSlotX = activeHoverIdx !== null ? PAD_LEFT + activeHoverIdx * slotWidth : PAD_LEFT;
  const hoverCenterX = hoverSlotX + slotWidth / 2;

  const activePeakVal =
    activeHoverIdx !== null
      ? mode === 'stacked'
        ? visibleSeries.reduce((sum, s) => sum + Math.max(0, s.data[activeHoverIdx] ?? 0), 0)
        : Math.max(0, ...visibleSeries.map((s) => Math.max(0, s.data[activeHoverIdx] ?? 0)))
      : 0;
  const activePeakY = yForValue(activePeakVal);
  const tooltipXPct = activeHoverIdx !== null ? (hoverCenterX / VB_WIDTH) * 100 : 50;
  const tooltipYPct =
    activeHoverIdx !== null
      ? Math.max(12, Math.min(64, (activePeakY / vbHeight) * 100))
      : 16;

  return (
    <div
      data-testid={testId}
      data-mode={mode}
      data-state="populated"
      className={`space-y-3.5 ${className}`}
    >
      {/* Interactive 3D Crystal Legend Controls */}
      {showLegend && series.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {series.map((s, idx) => {
            const style = getOriasSeriesStyle(idx, s.tone);
            const isHidden = Boolean(hiddenIds[s.id]);
            const isFocused = focusedSeriesId === s.id;
            const sumVal = s.data
              .slice(0, labels.length)
              .reduce((acc, v) => acc + (Number.isFinite(v) ? v : 0), 0);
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
                  className="w-3 h-3 rounded-[4px] shrink-0"
                  style={{
                    background: `linear-gradient(145deg, ${style.fillStart} 0%, ${style.fillEnd} 100%)`,
                    boxShadow: isHidden
                      ? 'none'
                      : `inset 0 1px 0 rgba(255,255,255,0.65), 0 2px 6px ${style.stroke}45`,
                  }}
                />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] font-bold text-[#525A72] tabular-nums">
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

      {/* 3D Isometric Crystal Monolith Observatory Stage */}
      <OriasChartStage onMouseLeave={() => setHoverIndex(null)}>
        <svg
          viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
          className="w-full h-auto block overflow-visible"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            {visibleSeries.map((s) => (
              <g key={`defs-${s.id}`}>
                {/* Front Translucent Crystal Face Gradient */}
                <linearGradient
                  id={`orias-bar-front-${uid}-${s.id}`}
                  x1="0"
                  y1="0"
                  x2="0.15"
                  y2="1"
                >
                  <stop offset="0%" stopColor={s.style.fillStart} stopOpacity="0.96" />
                  <stop offset="62%" stopColor={s.style.fillEnd} stopOpacity="0.88" />
                  <stop offset="100%" stopColor={s.style.stroke} stopOpacity="0.82" />
                </linearGradient>
                {/* Deeper Shaded Right 3D Side Wall Gradient */}
                <linearGradient
                  id={`orias-bar-side-${uid}-${s.id}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor={s.style.stroke} stopOpacity="0.94" />
                  <stop offset="100%" stopColor={s.style.text} stopOpacity="0.82" />
                </linearGradient>
                {/* Sunlit Angled 3D Crystal Roof Cap Gradient */}
                <linearGradient
                  id={`orias-bar-top-${uid}-${s.id}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor={s.style.softBg} />
                  <stop offset="100%" stopColor={s.style.fillStart} />
                </linearGradient>
              </g>
            ))}
            <linearGradient id={`orias-col-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.03" />
              <stop offset="45%" stopColor="#93D2FF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Horizontal Observatory Grid & Y-Axis Ticks */}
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
            depthX={12}
            depthY={8}
            uid={uid}
          />

          {/* Smooth Gliding Hover Column Prism Spotlight */}
          {activeHoverIdx !== null && (
            <g
              className="orias-chart-crosshair-glide pointer-events-none"
              style={{ transform: `translateX(${hoverSlotX}px)` }}
            >
              <rect
                x={4}
                y={PAD_TOP - 8}
                width={Math.max(16, slotWidth - 4)}
                height={plotHeight + 8}
                rx={14}
                fill={`url(#orias-col-beam-${uid})`}
              />
            </g>
          )}

          {/* True 3-Face 3D Isometric Crystal Monoliths (Grouped or Stacked) */}
          {labels.map((label, colIdx) => {
            const slotX = PAD_LEFT + colIdx * slotWidth;
            const isDimmedCol = activeHoverIdx !== null && activeHoverIdx !== colIdx;
            const isActiveCol = activeHoverIdx === colIdx;
            const colDelayMs = Math.min(240, colIdx * 34);

            if (mode === 'stacked') {
              const barW = Math.min(44, Math.max(18, slotWidth * 0.44));
              const barX = slotX + (slotWidth - barW - 8) / 2;
              let currentBottom = baselineY;

              return (
                <g
                  key={`${label}-${colIdx}`}
                  style={{
                    opacity: isDimmedCol ? 0.44 : 1,
                    transform: isActiveCol ? 'translateY(-6px)' : 'translateY(0)',
                    transition:
                      'opacity 180ms ease, transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}
                >
                  {/* Colored Floor Caustic Shadow */}
                  <ellipse
                    cx={barX + barW / 2 + 4}
                    cy={baselineY + 1}
                    rx={barW * 0.56}
                    ry={3.2}
                    fill="#6E42EE"
                    fillOpacity={isActiveCol ? 0.28 : 0.14}
                  />

                  {visibleSeries.map((s, sIdx) => {
                    const val = Math.max(0, s.data[colIdx] ?? 0);
                    const segH = yScale.max > 0 ? (val / yScale.max) * plotHeight : 0;
                    const segY = currentBottom - segH;
                    const isTopSegment =
                      sIdx === visibleSeries.length - 1 ||
                      visibleSeries
                        .slice(sIdx + 1)
                        .every((nextS) => Math.max(0, nextS.data[colIdx] ?? 0) === 0);
                    currentBottom = segY - (segH > 2 ? 2.5 : 0);
                    if (segH <= 0.5) return null;

                    const isSeriesDimmed =
                      focusedSeriesId !== null && focusedSeriesId !== s.id;

                    return (
                      <g
                        key={s.id}
                        style={{
                          opacity: isSeriesDimmed ? 0.22 : 1,
                          transition: 'opacity 180ms ease',
                        }}
                      >
                        <g
                          className="orias-chart-bar-rise"
                          style={{ animationDelay: `${colDelayMs + sIdx * 24}ms` }}
                        >
                          <OriasChartCrystalPrism3D
                            x={barX}
                            y={segY}
                            width={barW}
                            height={Math.max(2, segH)}
                            depthX={10}
                            depthY={7}
                            frontFill={`url(#orias-bar-front-${uid}-${s.id})`}
                            sideFill={`url(#orias-bar-side-${uid}-${s.id})`}
                            topFill={`url(#orias-bar-top-${uid}-${s.id})`}
                            glowColor={s.style.stroke}
                            active={isActiveCol}
                            showTopCap={isTopSegment}
                          />
                        </g>
                      </g>
                    );
                  })}

                  {isActiveCol && activePeakVal > 0 && (
                    <OriasChartStar
                      cx={barX + barW / 2 + 5}
                      cy={Math.max(PAD_TOP - 12, activePeakY - 17)}
                      radius={5.8}
                      fill="#FFD426"
                    />
                  )}
                </g>
              );
            }

            // Grouped 3D Isometric Crystal Monoliths
            const count = Math.max(1, visibleSeries.length);
            const innerGap = count > 1 ? 8 : 0;
            const maxGroupW = Math.min(slotWidth * 0.72, count * 34 + (count - 1) * innerGap);
            const barW = Math.max(
              11,
              Math.min(30, (maxGroupW - innerGap * (count - 1)) / count)
            );
            const depthX = Math.min(9, Math.max(6, barW * 0.34));
            const depthY = Math.round(depthX * 0.68);
            const totalGroupW = barW * count + innerGap * (count - 1) + depthX;
            const groupStartX = slotX + (slotWidth - totalGroupW) / 2;

            return (
              <g
                key={`${label}-${colIdx}`}
                style={{
                  opacity: isDimmedCol ? 0.44 : 1,
                  transform: isActiveCol ? 'translateY(-6px)' : 'translateY(0)',
                  transition:
                    'opacity 180ms ease, transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                {visibleSeries.map((s, sIdx) => {
                  const val = Math.max(0, s.data[colIdx] ?? 0);
                  const barY = yForValue(val);
                  const barH = Math.max(0, baselineY - barY);
                  const barX = groupStartX + sIdx * (barW + innerGap);
                  if (barH <= 0.5) return null;

                  const isSeriesDimmed =
                    focusedSeriesId !== null && focusedSeriesId !== s.id;

                  return (
                    <g
                      key={s.id}
                      style={{
                        opacity: isSeriesDimmed ? 0.22 : 1,
                        transition: 'opacity 180ms ease',
                      }}
                    >
                      {/* Colored Floor Caustic Reflection */}
                      <ellipse
                        cx={barX + barW / 2 + depthX * 0.45}
                        cy={baselineY + 1}
                        rx={barW * 0.55}
                        ry={2.6}
                        fill={s.style.stroke}
                        fillOpacity={isActiveCol ? 0.28 : 0.14}
                      />
                      <g
                        className="orias-chart-bar-rise"
                        style={{ animationDelay: `${colDelayMs + sIdx * 28}ms` }}
                      >
                        <OriasChartCrystalPrism3D
                          x={barX}
                          y={barY}
                          width={barW}
                          height={barH}
                          depthX={depthX}
                          depthY={depthY}
                          frontFill={`url(#orias-bar-front-${uid}-${s.id})`}
                          sideFill={`url(#orias-bar-side-${uid}-${s.id})`}
                          topFill={`url(#orias-bar-top-${uid}-${s.id})`}
                          glowColor={s.style.stroke}
                          active={isActiveCol}
                        />
                      </g>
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
                className={`font-mono text-[10.5px] transition-colors duration-150 ${
                  isHovered ? 'fill-[#5227CC] font-bold' : 'fill-[#646D85] font-medium'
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
              y={PAD_TOP - 8}
              width={slotWidth}
              height={plotHeight + 8}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoverIndex(idx)}
              onClick={() => setHoverIndex(idx)}
            />
          ))}
        </svg>

        {/* Spring-Gliding 3D Crystal Lens Tooltip */}
        {activeHoverIdx !== null && (
          <OriasChartTooltip
            testId={`${testId}-tooltip`}
            xPct={tooltipXPct}
            yPct={tooltipYPct}
            className="min-w-[180px]"
          >
            <p className="font-display text-[11.5px] font-extrabold text-[#5227CC] pb-1.5 mb-1.5 border-b border-[#E6ECF8]">
              {labels[activeHoverIdx]}
            </p>
            <div className="space-y-1.5">
              {visibleSeries.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-4 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5 text-[#1A1429] font-semibold">
                    <span
                      className="w-2.5 h-2.5 rounded-[3.5px] shrink-0"
                      style={{
                        background: `linear-gradient(145deg, ${s.style.fillStart}, ${s.style.stroke})`,
                      }}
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
              <div className="mt-2 pt-1.5 border-t border-[#E6ECF8] flex items-center justify-between text-[11px]">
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
          </OriasChartTooltip>
        )}
      </OriasChartStage>
    </div>
  );
}
