import { useId, useMemo, useState } from 'react';
import {
  computeNiceYScale,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import { computeBoxPlotSummary } from '../../lib/utils/Charts/stat';

export interface OriasBoxPlotGroup {
  id: string;
  label: string;
  values: readonly number[];
  tone?: OriasChartTone;
}

export interface OriasBoxPlotChartProps {
  groups: readonly OriasBoxPlotGroup[];
  /** Overlay deterministic jittered starlight raw observation dots (default true) */
  showRawPoints?: boolean;
  /** Show diamond mean jewel inside each crystal lantern (default true) */
  showMean?: boolean;
  unit?: string;
  height?: number;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const VB_WIDTH = 720;
const PAD_TOP = 26;
const PAD_RIGHT = 24;
const PAD_BOTTOM = 44;
const PAD_LEFT = 54;

/**
 * OriasBoxPlotChart — Crystal Quartile Lanterns & Twinkling Citrine Outliers
 * Computes exact Q1, Median, Q3, Tukey 1.5*IQR whiskers, Mean diamond, and
 * highlights statistical outliers as radiant 4-point Citrine stars!
 */
export function OriasBoxPlotChart({
  groups,
  showRawPoints = true,
  showMean = true,
  unit = '',
  height = 300,
  ariaLabel = 'Diagram Box Plot kristal dengan outlier Orias',
  className = '',
  testId = 'orias-boxplot-chart',
}: OriasBoxPlotChartProps) {
  const uid = useId().replace(/:/g, '');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const summaries = useMemo(
    () =>
      groups.map((g, idx) => ({
        ...computeBoxPlotSummary(g.id, g.label, g.values),
        style: getOriasSeriesStyle(idx, g.tone),
      })),
    [groups]
  );

  const allValues = useMemo(
    () => summaries.flatMap((s) => s.values),
    [summaries]
  );

  const vbHeight = Math.max(240, height);
  const plotW = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotH;

  const yScale = useMemo(() => {
    if (allValues.length === 0) return computeNiceYScale([100], 4);
    const minVal = Math.min(...allValues);
    const maxVal = Math.max(...allValues);
    if (minVal >= 0) {
      return computeNiceYScale([maxVal * 1.06], 4);
    }
    const niceMax = computeNiceYScale([Math.abs(maxVal), Math.abs(minVal)], 4).max;
    return {
      min: -niceMax,
      max: niceMax,
      step: niceMax / 2,
      ticks: [-niceMax, -niceMax / 2, 0, niceMax / 2, niceMax],
    };
  }, [allValues]);

  const ySpan = Math.max(0.0001, yScale.max - yScale.min);
  const yForVal = (val: number) =>
    baselineY - ((val - yScale.min) / ySpan) * plotH;

  if (summaries.length === 0 || allValues.length === 0) {
    return (
      <div
        data-testid={testId}
        className={`rounded-[16px] border border-dashed border-[#CBD5E1] bg-[#F8FAFF] p-8 text-center text-sm text-[#545A6E] ${className}`}
      >
        Belum ada kelompok data untuk ditampilkan pada Box Plot.
      </div>
    );
  }

  const slotW = plotW / summaries.length;
  const boxW = Math.min(68, Math.max(30, slotW * 0.42));
  const activeSummary = hoverIdx !== null ? summaries[hoverIdx] ?? null : null;

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Quick Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#545A6E]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-1 rounded-full bg-[#FFD426] border border-[#C99200]" />
            <span>Median (Q2)</span>
          </span>
          {showMean && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rotate-45 bg-white border-2 border-[#5227CC]" />
              <span>Mean</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#E5B800] text-sm leading-none">✦</span>
            <span>Outlier (&gt; 1,5×IQR)</span>
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums">
          {summaries.length} kelompok · {allValues.length} titik data
        </span>
      </div>

      {/* Main Crystal Lantern Box Plot Canvas */}
      <div className="relative rounded-[18px] border border-[#DCE6F7] bg-gradient-to-b from-[#FFFFFF] via-[#FAF9FF] to-[#F3F8FF] p-3 sm:p-4 overflow-hidden">
        <svg
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
          className="w-full h-auto overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            {summaries.map((s, idx) => (
              <linearGradient
                key={s.id}
                id={`${uid}-box-${idx}`}
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor={s.style.fillStart} stopOpacity="0.9" />
                <stop offset="100%" stopColor={s.style.fillEnd} stopOpacity="0.72" />
              </linearGradient>
            ))}
          </defs>

          {/* Horizontal Gridlines */}
          {yScale.ticks.map((tick) => {
            const y = yForVal(tick);
            return (
              <g key={`y-${tick}`}>
                <line
                  x1={PAD_LEFT}
                  y1={y}
                  x2={PAD_LEFT + plotW}
                  y2={y}
                  stroke={tick === 0 ? '#CBD5E1' : '#E6ECF7'}
                  strokeWidth={tick === 0 ? '1.4' : '1'}
                  strokeDasharray={tick === 0 ? undefined : '4 5'}
                />
                <text
                  x={PAD_LEFT - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#64708A] font-mono text-[10px] font-semibold"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Crystal Lantern Groups */}
          {summaries.map((s, idx) => {
            const cx = PAD_LEFT + slotW * idx + slotW / 2;
            const yQ1 = yForVal(s.q1);
            const yQ3 = yForVal(s.q3);
            const yMed = yForVal(s.median);
            const yMean = yForVal(s.mean);
            const yLow = yForVal(s.whiskerLow);
            const yHigh = yForVal(s.whiskerHigh);
            const boxH = Math.max(6, yQ1 - yQ3);
            const isHovered = hoverIdx === idx;

            return (
              <g
                key={s.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
              >
                {/* Hover Vertical Spotlight */}
                {isHovered && (
                  <rect
                    x={cx - slotW * 0.4}
                    y={PAD_TOP}
                    width={slotW * 0.8}
                    height={plotH}
                    rx="14"
                    fill={s.style.softBg}
                    opacity="0.72"
                  />
                )}

                {/* Jittered Starlight Raw Data Points (Deterministic spread) */}
                {showRawPoints &&
                  s.values.map((val, ptIdx) => {
                    const jitter =
                      (((ptIdx * 37) % 11) / 10 - 0.5) * (boxW * 0.92);
                    const py = yForVal(val);
                    const isOutlier = s.outliers.includes(val);
                    if (isOutlier) return null;
                    return (
                      <circle
                        key={`pt-${ptIdx}`}
                        cx={cx + jitter}
                        cy={py}
                        r={isHovered ? 3.2 : 2.5}
                        fill={s.style.stroke}
                        fillOpacity={isHovered ? 0.58 : 0.3}
                        stroke="#FFFFFF"
                        strokeWidth="0.9"
                      />
                    );
                  })}

                {/* Whisker Crystal Staffs (Top & Bottom) */}
                <line
                  x1={cx}
                  y1={yHigh}
                  x2={cx}
                  y2={yQ3}
                  stroke={s.style.stroke}
                  strokeWidth="2.2"
                  strokeDasharray="4 3"
                />
                <line
                  x1={cx}
                  y1={yQ1}
                  x2={cx}
                  y2={yLow}
                  stroke={s.style.stroke}
                  strokeWidth="2.2"
                  strokeDasharray="4 3"
                />

                {/* Top & Bottom Whisker Caps with Crystal End Pearls */}
                <line
                  x1={cx - boxW * 0.34}
                  y1={yHigh}
                  x2={cx + boxW * 0.34}
                  y2={yHigh}
                  stroke={s.style.stroke}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx={cx} cy={yHigh} r="3.2" fill="#FFFFFF" stroke={s.style.stroke} strokeWidth="1.8" />

                <line
                  x1={cx - boxW * 0.34}
                  y1={yLow}
                  x2={cx + boxW * 0.34}
                  y2={yLow}
                  stroke={s.style.stroke}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx={cx} cy={yLow} r="3.2" fill="#FFFFFF" stroke={s.style.stroke} strokeWidth="1.8" />

                {/* 3D Faceted Crystal Quartile Box (Q1 -> Q3) */}
                <g
                  className="orias-stat-bar-rise"
                  style={{
                    transformOrigin: `${cx}px ${yMed}px`,
                    animationDelay: `${idx * 70}ms`,
                  }}
                >
                  <rect
                    x={cx - boxW / 2}
                    y={yQ3}
                    width={boxW}
                    height={boxH}
                    rx="11"
                    fill={`url(#${uid}-box-${idx})`}
                    stroke={isHovered ? '#1A1429' : s.style.stroke}
                    strokeWidth={isHovered ? '2.2' : '1.8'}
                    className="transition-all duration-200"
                  />
                  {/* Diagonal Facet Crystal Glint */}
                  <path
                    d={`M ${cx - boxW / 2 + 6} ${yQ3 + 4} L ${cx + boxW / 2 - 6} ${yQ3 + 4} L ${cx - boxW / 2 + 6} ${yQ3 + Math.min(boxH - 4, 26)} Z`}
                    fill="#FFFFFF"
                    opacity="0.32"
                  />

                  {/* Radiant Citrine Star-Bar Median Line */}
                  <line
                    x1={cx - boxW / 2 - 3}
                    y1={yMed}
                    x2={cx + boxW / 2 + 3}
                    y2={yMed}
                    stroke="#1A1429"
                    strokeWidth="5.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1={cx - boxW / 2 - 2}
                    y1={yMed}
                    x2={cx + boxW / 2 + 2}
                    y2={yMed}
                    stroke="#FFD426"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Diamond Mean Jewel */}
                  {showMean && (
                    <path
                      d={`M ${cx} ${yMean - 5.5} L ${cx + 5.5} ${yMean} L ${cx} ${yMean + 5.5} L ${cx - 5.5} ${yMean} Z`}
                      fill="#FFFFFF"
                      stroke="#1A1429"
                      strokeWidth="1.8"
                    />
                  )}
                </g>

                {/* Twinkling Rogue Outlier 4-Point Citrine Stars */}
                {s.outliers.map((outVal, outIdx) => {
                  const oy = yForVal(outVal);
                  const ox = cx + (outIdx % 2 === 0 ? 0 : outIdx % 4 === 1 ? 8 : -8);
                  return (
                    <g
                      key={`out-${outIdx}`}
                      className="orias-stat-outlier-pulse"
                      style={{ transformOrigin: `${ox}px ${oy}px` }}
                    >
                      <circle cx={ox} cy={oy} r="9" fill="#FFD426" opacity="0.22" />
                      <path
                        d={`M ${ox} ${oy - 7.5} L ${ox + 2.5} ${oy - 2.5} L ${ox + 7.5} ${oy} L ${ox + 2.5} ${oy + 2.5} L ${ox} ${oy + 7.5} L ${ox - 2.5} ${oy + 2.5} L ${ox - 7.5} ${oy} L ${ox - 2.5} ${oy - 2.5} Z`}
                        fill="#FFD426"
                        stroke="#1A1429"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })}

                {/* Group X-Axis Label */}
                <text
                  x={cx}
                  y={baselineY + 22}
                  textAnchor="middle"
                  className={`font-display text-xs font-bold transition-colors ${
                    isHovered ? 'fill-[#5227CC]' : 'fill-[#1A1429]'
                  }`}
                >
                  {s.label}
                </text>

                {/* Full Column Hit Target */}
                <rect
                  x={cx - slotW / 2}
                  y={PAD_TOP}
                  width={slotW}
                  height={plotH}
                  fill="transparent"
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Quartile Summary Tooltip */}
        {activeSummary && (
          <div
            role="status"
            className="pointer-events-none absolute top-3 right-3 rounded-[14px] border-[1.5px] border-[#93D2FF] bg-white/96 backdrop-blur-md px-3.5 py-2.5 shadow-[0_6px_22px_-8px_rgba(82,39,204,0.32)] text-xs space-y-1 min-w-[184px]"
          >
            <p className="font-display text-xs font-bold text-[#5227CC]">
              {activeSummary.label} (n={activeSummary.count})
            </p>
            <div className="flex justify-between gap-3">
              <span className="text-[#545A6E]">Median / Mean</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                {activeSummary.median} / {activeSummary.mean}{unit}
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#545A6E]">Q1 – Q3 (IQR)</span>
              <strong className="font-mono text-[#0A549E] tabular-nums">
                {activeSummary.q1}–{activeSummary.q3} ({activeSummary.iqr})
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#545A6E]">Outlier ✦</span>
              <strong className="font-mono text-[#8F6E00] tabular-nums">
                {activeSummary.outliers.length > 0
                  ? activeSummary.outliers.join(', ')
                  : 'Tidak ada'}
              </strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
