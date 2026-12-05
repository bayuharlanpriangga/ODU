import { useId, useMemo, useState } from 'react';
import {
  computeDonutSegments,
  formatChartCompactValue,
  type DonutSliceInput,
} from '../../lib/utils/Charts/base';

export type OriasDonutSlice = DonutSliceInput;

export interface OriasDonutChartProps {
  slices: readonly OriasDonutSlice[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  showLegend?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

/**
 * OriasDonutChart — Segmented Crystal Donut Ring Chart
 * - 4-Color Orias gradients with crisp inter-slice gaps and interactive center readout
 * - Bidirectional hover/click sync between SVG ring segments and clean legend rows
 * - Built-in loading skeleton and empty state
 */
export function OriasDonutChart({
  slices,
  size = 176,
  thickness = 22,
  centerLabel = 'Total',
  valuePrefix = '',
  valueSuffix = '',
  showLegend = true,
  loading = false,
  emptyMessage = 'Belum ada distribusi kategori untuk ditampilkan.',
  ariaLabel = 'Diagram donat distribusi Orias',
  className = '',
  testId = 'orias-donut-chart',
}: OriasDonutChartProps) {
  const uid = useId().replace(/:/g, '');
  const [hoveredSliceId, setHoveredSliceId] = useState<string | null>(null);
  const [lockedSliceId, setLockedSliceId] = useState<string | null>(null);

  const safeSize = Math.max(140, size);
  const safeThickness = Math.max(12, Math.min(thickness, safeSize / 4));
  const radius = (safeSize - safeThickness - 14) / 2;
  const cx = safeSize / 2;
  const cy = safeSize / 2;

  const { total, segments } = useMemo(
    () => computeDonutSegments(slices, radius, 6),
    [slices, radius]
  );

  const activeSliceId = hoveredSliceId ?? lockedSliceId;
  const activeSegment = segments.find((s) => s.id === activeSliceId) ?? null;

  const toggleLock = (id: string) => {
    setLockedSliceId((prev) => (prev === id ? null : id));
  };

  if (loading) {
    return (
      <div
        data-testid={testId}
        data-state="loading"
        className={`flex flex-col sm:flex-row items-center gap-5 ${className}`}
      >
        <div
          className="orias-chart-skeleton rounded-full shrink-0"
          style={{ width: safeSize, height: safeSize }}
        />
        <div className="flex-1 w-full space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="orias-chart-skeleton h-5 w-full rounded-md" />
          ))}
        </div>
      </div>
    );
  }

  if (total <= 0 || segments.length === 0) {
    return (
      <div
        data-testid={testId}
        data-state="empty"
        className={`rounded-[14px] border border-dashed border-[#CBD4E1] bg-white/80 px-6 py-10 text-center ${className}`}
      >
        <p className="text-sm font-semibold text-[#1A1429]">Distribusi Kosong</p>
        <p className="mt-1 text-xs text-[#545A6E]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div
      data-testid={testId}
      data-state="populated"
      data-active-slice={activeSegment?.id ?? ''}
      className={`flex flex-col sm:flex-row items-center gap-5 ${className}`}
    >
      {/* Crystal Ring SVG */}
      <div
        className="relative shrink-0 inline-flex items-center justify-center"
        style={{ width: safeSize, height: safeSize }}
        onMouseLeave={() => setHoveredSliceId(null)}
      >
        <svg
          width={safeSize}
          height={safeSize}
          viewBox={`0 0 ${safeSize} ${safeSize}`}
          role="img"
          aria-label={ariaLabel}
          className="orias-chart-donut-spin overflow-visible"
        >
          <defs>
            {segments.map((seg) => (
              <linearGradient
                key={seg.id}
                id={`orias-donut-grad-${uid}-${seg.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={seg.style.fillStart} />
                <stop offset="100%" stopColor={seg.style.fillEnd} />
              </linearGradient>
            ))}
          </defs>

          {/* Subtle Silver Satin Base Track */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="#E9ECF2"
            strokeWidth={safeThickness}
          />

          {/* Crystal Segments */}
          <g transform={`rotate(-90 ${cx} ${cy})`}>
            {segments.map((seg) => {
              const isSelected = activeSegment?.id === seg.id;
              const isDimmed = activeSegment !== null && !isSelected;
              return (
                <circle
                  key={seg.id}
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke={`url(#orias-donut-grad-${uid}-${seg.id})`}
                  strokeWidth={isSelected ? safeThickness + 4 : safeThickness}
                  strokeDasharray={`${seg.dashLength} ${seg.dashGap}`}
                  strokeDashoffset={seg.dashOffset}
                  strokeLinecap="butt"
                  className="cursor-pointer transition-all duration-200"
                  style={{
                    opacity: isDimmed ? 0.38 : 1,
                    filter: isSelected
                      ? `drop-shadow(0 4px 10px ${seg.style.stroke}45)`
                      : 'none',
                  }}
                  onMouseEnter={() => setHoveredSliceId(seg.id)}
                  onClick={() => toggleLock(seg.id)}
                />
              );
            })}
          </g>
        </svg>

        {/* Center Tabular Readout */}
        <div
          data-testid={`${testId}-center`}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-5"
        >
          <span className="text-[11px] font-medium text-[#545A6E] truncate max-w-full">
            {activeSegment ? activeSegment.label : centerLabel}
          </span>
          <span className="mt-0.5 font-mono text-base font-bold text-[#1A1429] tabular-nums">
            {formatChartCompactValue(activeSegment ? activeSegment.value : total, {
              prefix: valuePrefix,
              suffix: valueSuffix,
            })}
          </span>
          {activeSegment && (
            <span
              className="mt-0.5 font-mono text-[11px] font-semibold tabular-nums"
              style={{ color: activeSegment.style.text }}
            >
              {activeSegment.percentage.toString().replace('.', ',')}%
            </span>
          )}
        </div>
      </div>

      {/* Interactive Legend Rows (Zero-pill clean tabular breakdown) */}
      {showLegend && (
        <div className="flex-1 w-full min-w-0 divide-y divide-[#E9ECF2]">
          {segments.map((seg) => {
            const isSelected = activeSegment?.id === seg.id;
            const isLocked = lockedSliceId === seg.id;
            return (
              <button
                key={seg.id}
                type="button"
                data-testid={`${testId}-legend-${seg.id}`}
                onMouseEnter={() => setHoveredSliceId(seg.id)}
                onMouseLeave={() => setHoveredSliceId(null)}
                onClick={() => toggleLock(seg.id)}
                aria-pressed={isLocked}
                className={`w-full flex items-center justify-between gap-2.5 py-2.5 px-2.5 -mx-2.5 rounded-[10px] text-left cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] ${
                  isSelected ? 'bg-[#E5F4FF]/75' : 'hover:bg-[#F4F5F8]'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-[4px] shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${seg.style.fillStart}, ${seg.style.fillEnd})`,
                    }}
                  />
                  <span className="text-xs font-semibold text-[#1A1429] truncate">
                    {seg.label}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 shrink-0 font-mono text-xs tabular-nums">
                  <span className="font-bold text-[#1A1429]">
                    {formatChartCompactValue(seg.value, {
                      prefix: valuePrefix,
                      suffix: valueSuffix,
                      compact: false,
                    })}
                  </span>
                  <span className="w-10 text-right text-[11px] text-[#545A6E]">
                    {seg.percentage.toString().replace('.', ',')}%
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
