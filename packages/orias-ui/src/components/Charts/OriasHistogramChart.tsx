import { useId, useMemo, useState } from 'react';
import {
  buildSmoothAreaPath,
  computeNiceYScale,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import { computeHistogram } from '../../lib/utils/Charts/stat';

export interface OriasHistogramChartProps {
  /** Raw numeric sample observations */
  data: readonly number[];
  /** Number of histogram intervals (default 8) */
  bins?: number;
  /** Crystal pillar color tone */
  tone?: OriasChartTone;
  /** Overlay Gaussian normal bell curve (default true) */
  showNormalCurve?: boolean;
  /** Shade the +-1 standard deviation aurora curtain (default true) */
  showStdBand?: boolean;
  /** Optional X-axis unit label (e.g. "skor", "ms") */
  unit?: string;
  height?: number;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const VB_WIDTH = 720;
const PAD_TOP = 30;
const PAD_RIGHT = 24;
const PAD_BOTTOM = 42;
const PAD_LEFT = 50;

/**
 * OriasHistogramChart — Magical Crystal Distribution Histogram + Normal Bell Curve
 * Renders faceted crystal pillars, +-1σ Biru Ice aurora band, golden Citrine normal
 * comet curve, Mean star beacon, and interactive starlight bin spotlight tooltip.
 */
export function OriasHistogramChart({
  data,
  bins = 8,
  tone = 'amethyst',
  showNormalCurve = true,
  showStdBand = true,
  unit = '',
  height = 290,
  ariaLabel = 'Histogram distribusi kristal dengan kurva normal Orias',
  className = '',
  testId = 'orias-histogram-chart',
}: OriasHistogramChartProps) {
  const uid = useId().replace(/:/g, '');
  const [hoverBin, setHoverBin] = useState<number | null>(null);

  const hist = useMemo(() => computeHistogram(data, bins), [data, bins]);
  const style = getOriasSeriesStyle(0, tone);

  const vbHeight = Math.max(230, height);
  const plotW = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotH;

  const yScale = useMemo(
    () => computeNiceYScale([hist.maxCount], 4),
    [hist.maxCount]
  );

  const xSpan = Math.max(0.0001, hist.max - hist.min);
  const xForVal = (v: number) => PAD_LEFT + ((v - hist.min) / xSpan) * plotW;
  const yForCount = (c: number) =>
    baselineY - (yScale.max > 0 ? Math.max(0, c) / yScale.max : 0) * plotH;

  const normalPath = useMemo(() => {
    if (!showNormalCurve || hist.normalCurve.length < 2) return null;
    const pts = hist.normalCurve.map((p) => ({
      x: xForVal(p.x),
      y: yForCount(p.expectedCount),
    }));
    return buildSmoothAreaPath(pts, baselineY);
  }, [showNormalCurve, hist.normalCurve, hist.min, xSpan, yScale.max, plotW, plotH, baselineY]);

  if (hist.total === 0) {
    return (
      <div
        data-testid={testId}
        className={`rounded-[16px] border border-dashed border-[#CBD5E1] bg-[#F8FAFF] p-8 text-center text-sm text-[#545A6E] ${className}`}
      >
        Belum ada data numerik untuk membuat histogram distribusi.
      </div>
    );
  }

  const meanX = Math.max(PAD_LEFT, Math.min(PAD_LEFT + plotW, xForVal(hist.mean)));
  const stdLeftX = Math.max(PAD_LEFT, xForVal(hist.mean - hist.stdDev));
  const stdRightX = Math.min(PAD_LEFT + plotW, xForVal(hist.mean + hist.stdDev));
  const peakNormalY =
    hist.normalCurve.length > 0
      ? yForCount(Math.max(...hist.normalCurve.map((p) => p.expectedCount)))
      : PAD_TOP + 16;

  const activeBinObj = hoverBin !== null ? hist.bins[hoverBin] ?? null : null;

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Descriptive Telemetry Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#F4F0FF] border border-[#D4C5FC] px-2.5 py-1 font-mono text-[11px] font-bold text-[#5227CC] tabular-nums">
            <span>μ</span>
            <span>{hist.mean}{unit ? ` ${unit}` : ''}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#E5F4FF] border border-[#93D2FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#0A549E] tabular-nums">
            <span>σ</span>
            <span>{hist.stdDev}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#FFF8D4] border border-[#F2D572] px-2.5 py-1 font-mono text-[11px] font-bold text-[#7A5B00] tabular-nums">
            <span>Skew</span>
            <span>{hist.skewness >= 0 ? `+${hist.skewness}` : hist.skewness}</span>
          </span>
        </div>

        <span className="font-mono text-[11px] font-semibold text-[#545A6E] tabular-nums">
          n = {hist.total} observasi · {hist.bins.length} bin
        </span>
      </div>

      {/* Main Interactive Crystal Histogram Canvas */}
      <div className="relative rounded-[18px] border border-[#DCE6F7] bg-gradient-to-b from-[#FFFFFF] via-[#FBFBFF] to-[#F4F8FF] p-3 sm:p-4 overflow-hidden">
        <svg
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
          className="w-full h-auto overflow-visible select-none"
          onMouseLeave={() => setHoverBin(null)}
        >
          <defs>
            <linearGradient id={`${uid}-pillar`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={style.fillStart} stopOpacity="0.96" />
              <stop offset="65%" stopColor={style.fillEnd} stopOpacity="0.88" />
              <stop offset="100%" stopColor={style.stroke} stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id={`${uid}-pillar-hi`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFD426" />
              <stop offset="45%" stopColor="#49A6F2" />
              <stop offset="100%" stopColor="#5227CC" />
            </linearGradient>
            <linearGradient id={`${uid}-aurora`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#93D2FF" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id={`${uid}-bell`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#49A6F2" />
              <stop offset="50%" stopColor="#FFD426" />
              <stop offset="100%" stopColor="#5227CC" />
            </linearGradient>
            <linearGradient id={`${uid}-bell-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFD426" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal Crystal Gridlines & Y Ticks */}
          {yScale.ticks.map((tick) => {
            const y = yForCount(tick);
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

          {/* +-1 Sigma Biru Ice Aurora Curtain */}
          {showStdBand && hist.stdDev > 0 && stdRightX > stdLeftX && (
            <g>
              <rect
                x={stdLeftX}
                y={PAD_TOP}
                width={stdRightX - stdLeftX}
                height={plotH}
                rx="8"
                fill={`url(#${uid}-aurora)`}
              />
              <text
                x={(stdLeftX + stdRightX) / 2}
                y={PAD_TOP + 12}
                textAnchor="middle"
                className="fill-[#0A549E] font-mono text-[9px] font-bold opacity-80"
              >
                ±1σ (68%)
              </text>
            </g>
          )}

          {/* Crystal Vial Histogram Bars */}
          {hist.bins.map((bin, idx) => {
            const x0 = xForVal(bin.start);
            const x1 = xForVal(bin.end);
            const gap = Math.min(8, Math.max(3, (x1 - x0) * 0.12));
            const barW = Math.max(8, x1 - x0 - gap);
            const barX = x0 + gap / 2;
            const barY = yForCount(bin.count);
            const barH = Math.max(0, baselineY - barY);
            const isHovered = hoverBin === idx;

            return (
              <g
                key={bin.index}
                className="cursor-pointer"
                onMouseEnter={() => setHoverBin(idx)}
              >
                {/* Hover Vertical Starlight Beam */}
                {isHovered && (
                  <rect
                    x={barX - 3}
                    y={PAD_TOP}
                    width={barW + 6}
                    height={plotH}
                    rx="10"
                    fill="#93D2FF"
                    opacity="0.18"
                  />
                )}

                {/* Main Faceted Crystal Pillar */}
                {barH > 0 && (
                  <g
                    className="orias-stat-bar-rise"
                    style={{
                      transformOrigin: `${barX + barW / 2}px ${baselineY}px`,
                      animationDelay: `${idx * 45}ms`,
                    }}
                  >
                    <rect
                      x={barX}
                      y={barY}
                      width={barW}
                      height={barH}
                      rx={Math.min(10, barW / 3)}
                      fill={isHovered ? `url(#${uid}-pillar-hi)` : `url(#${uid}-pillar)`}
                      stroke={isHovered ? '#1A1429' : style.stroke}
                      strokeWidth={isHovered ? '1.8' : '1.2'}
                      className="transition-all duration-200"
                    />
                    {/* Left Specular Crystal Glint */}
                    {barH > 14 && (
                      <rect
                        x={barX + 3.5}
                        y={barY + 5}
                        width={Math.max(2.5, Math.min(5, barW * 0.14))}
                        height={Math.max(4, barH - 12)}
                        rx="3"
                        fill="#FFFFFF"
                        opacity="0.34"
                      />
                    )}
                    {/* Top Meniscus Crystal Crown Highlight */}
                    <line
                      x1={barX + 5}
                      y1={barY + 2.2}
                      x2={barX + barW - 5}
                      y2={barY + 2.2}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.82"
                    />
                  </g>
                )}

                {/* Tiny Citrine Star Glint Above Hovered Pillar */}
                {isHovered && barH > 0 && (
                  <path
                    d={`M ${barX + barW / 2} ${barY - 14} L ${barX + barW / 2 + 2.4} ${barY - 9.4} L ${barX + barW / 2 + 7} ${barY - 7} L ${barX + barW / 2 + 2.4} ${barY - 4.6} L ${barX + barW / 2} ${barY} L ${barX + barW / 2 - 2.4} ${barY - 4.6} L ${barX + barW / 2 - 7} ${barY - 7} L ${barX + barW / 2 - 2.4} ${barY - 9.4} Z`}
                    fill="#FFD426"
                    stroke="#C99200"
                    strokeWidth="0.9"
                  />
                )}

                {/* Invisible Full-Height Hit Area for Smooth Hovering */}
                <rect
                  x={x0}
                  y={PAD_TOP}
                  width={Math.max(4, x1 - x0)}
                  height={plotH}
                  fill="transparent"
                />

                {/* X-Axis Bin Edge Labels (Show cleanly without crowding) */}
                {(hist.bins.length <= 10 || idx % 2 === 0) && (
                  <text
                    x={barX + barW / 2}
                    y={baselineY + 18}
                    textAnchor="middle"
                    className={`font-mono text-[10px] font-semibold transition-colors ${
                      isHovered ? 'fill-[#5227CC]' : 'fill-[#64708A]'
                    }`}
                  >
                    {bin.midpoint.toFixed(0)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Glowing Gaussian Normal Comet Bell Curve */}
          {normalPath && (
            <g className="pointer-events-none">
              <path d={normalPath.areaPath} fill={`url(#${uid}-bell-fill)`} />
              <path
                d={normalPath.linePath}
                fill="none"
                stroke="#FFD426"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.22"
              />
              <path
                d={normalPath.linePath}
                fill="none"
                stroke={`url(#${uid}-bell)`}
                strokeWidth="3.2"
                strokeLinecap="round"
                className="orias-stat-curve-draw"
              />
            </g>
          )}

          {/* Mean Vertical Starlight Axis + Citrine Star Beacon */}
          <g className="pointer-events-none">
            <line
              x1={meanX}
              y1={Math.max(PAD_TOP, peakNormalY)}
              x2={meanX}
              y2={baselineY}
              stroke="#5227CC"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              opacity="0.72"
            />
            <path
              d={`M ${meanX} ${Math.max(PAD_TOP - 8, peakNormalY - 9)} L ${meanX + 3.2} ${Math.max(PAD_TOP - 2, peakNormalY - 2.6)} L ${meanX + 9.5} ${Math.max(PAD_TOP + 1, peakNormalY + 0.5)} L ${meanX + 3.2} ${Math.max(PAD_TOP + 4, peakNormalY + 3.6)} L ${meanX} ${Math.max(PAD_TOP + 10, peakNormalY + 10)} L ${meanX - 3.2} ${Math.max(PAD_TOP + 4, peakNormalY + 3.6)} L ${meanX - 9.5} ${Math.max(PAD_TOP + 1, peakNormalY + 0.5)} L ${meanX - 3.2} ${Math.max(PAD_TOP - 2, peakNormalY - 2.6)} Z`}
              fill="#FFD426"
              stroke="#1A1429"
              strokeWidth="1.3"
            />
          </g>
        </svg>

        {/* Floating Orias Prism Tooltip */}
        {activeBinObj && (
          <div
            role="status"
            className="pointer-events-none absolute top-3 right-3 rounded-[14px] border-[1.5px] border-[#93D2FF] bg-white/96 backdrop-blur-md px-3.5 py-2.5 shadow-[0_6px_22px_-8px_rgba(82,39,204,0.32)] text-xs space-y-1 min-w-[168px]"
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
              Interval [{activeBinObj.start} – {activeBinObj.end}]
            </p>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#545A6E]">Frekuensi</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                {activeBinObj.count} ({activeBinObj.percent}%)
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#545A6E]">Titik Tengah</span>
              <strong className="font-mono text-[#0A549E] tabular-nums">
                {activeBinObj.midpoint}{unit ? ` ${unit}` : ''}
              </strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
