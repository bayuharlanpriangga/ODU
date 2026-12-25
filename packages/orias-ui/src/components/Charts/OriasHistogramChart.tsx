import { useId, useMemo, useState } from 'react';
import {
  buildSmoothAreaPath,
  computeNiceYScale,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import { computeHistogram } from '../../lib/utils/Charts/stat';
import {
  OriasChartCrystalPrism3D,
  OriasChartEmpty,
  OriasChartFloorShelf,
  OriasChartStage,
  OriasChartStar,
  OriasChartTelemetryRail,
  OriasChartTooltip,
} from './OriasChartPrimitives';
import { OriasChartEnergyFx, type ChartEnergyCurve } from './OriasChartEnergyFx';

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
const PAD_TOP = 34;
const PAD_RIGHT = 28;
const PAD_BOTTOM = 44;
const PAD_LEFT = 54;

/**
 * OriasHistogramChart — True 3D Isometric Crystal Monolith Histogram + 60fps Comet Bell Curve
 * - Every bin is a 3-face 3D isometric crystal prism grounded on a 3D frosted crystal plinth
 * - Hovering levitates the 3D bin monolith upward with radiant prism illumination
 * - 60fps Canvas starlight comet glides smoothly along the Gaussian normal bell curve
 */
export function OriasHistogramChart({
  data,
  bins = 8,
  tone = 'amethyst',
  showNormalCurve = true,
  showStdBand = true,
  unit = '',
  height = 304,
  ariaLabel = 'Histogram distribusi kristal dengan kurva normal Orias',
  className = '',
  testId = 'orias-histogram-chart',
}: OriasHistogramChartProps) {
  const uid = useId().replace(/:/g, '');
  const [hoverBin, setHoverBin] = useState<number | null>(null);

  const hist = useMemo(() => computeHistogram(data, bins), [data, bins]);
  const style = getOriasSeriesStyle(0, tone);

  const vbHeight = Math.max(240, height);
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

  const { normalPath, normalPoints } = useMemo(() => {
    if (!showNormalCurve || hist.normalCurve.length < 2) {
      return { normalPath: null, normalPoints: [] as { x: number; y: number }[] };
    }
    const pts = hist.normalCurve.map((p) => ({
      x: xForVal(p.x),
      y: yForCount(p.expectedCount),
    }));
    return {
      normalPath: buildSmoothAreaPath(pts, baselineY),
      normalPoints: pts,
    };
  }, [showNormalCurve, hist.normalCurve, hist.min, xSpan, yScale.max, plotW, plotH, baselineY]);

  const energyCurves: ChartEnergyCurve[] = useMemo(
    () =>
      normalPoints.length >= 2
        ? [
            {
              id: 'normal-bell',
              color: '#6E42EE',
              glow: '#FFD426',
              points: normalPoints,
            },
          ]
        : [],
    [normalPoints]
  );

  if (hist.total === 0) {
    return (
      <OriasChartEmpty
        testId={testId}
        title="Distribusi Belum Tersedia"
        message="Belum ada data numerik untuk membentuk histogram distribusi."
        className={className}
      />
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
  const activeBinCx = activeBinObj ? xForVal(activeBinObj.midpoint) : PAD_LEFT;
  const activeBinTopY = activeBinObj ? yForCount(activeBinObj.count) : PAD_TOP;

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Unified 3D Crystal Glass Telemetry Rail */}
      <OriasChartTelemetryRail
        items={[
          {
            id: 'mean',
            label: 'μ',
            value: `${hist.mean}${unit ? ` ${unit}` : ''}`,
            dotColor: '#7C5AF0',
            accentColor: '#5227CC',
          },
          {
            id: 'sd',
            label: 'σ',
            value: `${hist.stdDev}`,
            dotColor: '#49A6F2',
            accentColor: '#0A549E',
          },
          {
            id: 'skew',
            label: 'Skew',
            value: hist.skewness >= 0 ? `+${hist.skewness}` : `${hist.skewness}`,
            dotColor: '#FFD426',
            accentColor: '#876200',
          },
        ]}
        trailing={
          <span className="font-mono text-[11px] font-semibold text-[#646D85] tabular-nums">
            n = {hist.total} observasi · {hist.bins.length} bin
          </span>
        }
      />

      {/* Main 3D Isometric Crystal Monolith Histogram Stage */}
      <OriasChartStage onMouseLeave={() => setHoverBin(null)}>
        <div className="relative w-full">
          <svg
            role="img"
            aria-label={ariaLabel}
            viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
            className="w-full h-auto overflow-visible select-none"
          >
            <defs>
              <linearGradient id={`${uid}-front`} x1="0" y1="0" x2="0.15" y2="1">
                <stop offset="0%" stopColor={style.fillStart} stopOpacity="0.96" />
                <stop offset="62%" stopColor={style.fillEnd} stopOpacity="0.88" />
                <stop offset="100%" stopColor={style.stroke} stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={style.stroke} stopOpacity="0.94" />
                <stop offset="100%" stopColor={style.text} stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="56%" stopColor={style.softBg} />
                <stop offset="100%" stopColor={style.fillStart} />
              </linearGradient>
              <linearGradient id={`${uid}-hi-front`} x1="0" y1="0" x2="0.1" y2="1">
                <stop offset="0%" stopColor="#FFE578" />
                <stop offset="48%" stopColor="#49A6F2" />
                <stop offset="100%" stopColor="#6E42EE" />
              </linearGradient>
              <linearGradient id={`${uid}-hi-side`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#49A6F2" />
                <stop offset="100%" stopColor="#3B1899" />
              </linearGradient>
              <linearGradient id={`${uid}-hi-top`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#FFF7C4" />
                <stop offset="100%" stopColor="#FFD426" />
              </linearGradient>
              <linearGradient id={`${uid}-aurora`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#C4B5FD" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#93D2FF" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id={`${uid}-bell`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#49A6F2" />
                <stop offset="50%" stopColor="#FFD426" />
                <stop offset="100%" stopColor="#6E42EE" />
              </linearGradient>
              <linearGradient id={`${uid}-bell-fill`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFD426" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal Crystal Gridlines & Y Ticks */}
            {yScale.ticks.map((tick) => {
              const y = yForCount(tick);
              return (
                <g key={`y-${tick}`}>
                  {tick !== 0 && (
                    <line
                      x1={PAD_LEFT}
                      y1={y}
                      x2={PAD_LEFT + plotW}
                      y2={y}
                      stroke="rgba(180, 194, 228, 0.36)"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />
                  )}
                  <text
                    x={PAD_LEFT - 11}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-[#646D85] font-mono text-[10.5px] font-semibold"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* 3D Frosted Crystal Floor Plinth */}
            <OriasChartFloorShelf
              x={PAD_LEFT}
              width={plotW}
              baselineY={baselineY}
              depthX={12}
              depthY={8}
              uid={uid}
            />

            {/* ±1 Sigma Prism Aurora Curtain */}
            {showStdBand && hist.stdDev > 0 && stdRightX > stdLeftX && (
              <g className="pointer-events-none">
                <rect
                  x={stdLeftX}
                  y={PAD_TOP}
                  width={stdRightX - stdLeftX}
                  height={plotH}
                  rx="12"
                  fill={`url(#${uid}-aurora)`}
                />
                <line
                  x1={stdLeftX}
                  y1={PAD_TOP + 4}
                  x2={stdLeftX}
                  y2={baselineY}
                  stroke="#93D2FF"
                  strokeOpacity="0.55"
                  strokeDasharray="3 4"
                />
                <line
                  x1={stdRightX}
                  y1={PAD_TOP + 4}
                  x2={stdRightX}
                  y2={baselineY}
                  stroke="#93D2FF"
                  strokeOpacity="0.55"
                  strokeDasharray="3 4"
                />
                <text
                  x={(stdLeftX + stdRightX) / 2}
                  y={PAD_TOP + 13}
                  textAnchor="middle"
                  className="fill-[#0A549E] font-mono text-[9.5px] font-bold opacity-85"
                >
                  ±1σ (68%)
                </text>
              </g>
            )}

            {/* True 3-Face 3D Isometric Crystal Histogram Monoliths */}
            {hist.bins.map((bin, idx) => {
              const x0 = xForVal(bin.start);
              const x1 = xForVal(bin.end);
              const gap = Math.min(12, Math.max(6, (x1 - x0) * 0.2));
              const barW = Math.max(12, x1 - x0 - gap);
              const depthX = Math.min(10, Math.max(6, barW * 0.26));
              const depthY = Math.round(depthX * 0.68);
              const barX = x0 + (x1 - x0 - barW - depthX * 0.6) / 2;
              const barY = yForCount(bin.count);
              const barH = Math.max(0, baselineY - barY);
              const isHovered = hoverBin === idx;
              const isDimmed = hoverBin !== null && !isHovered;

              return (
                <g
                  key={bin.index}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverBin(idx)}
                  style={{
                    opacity: isDimmed ? 0.48 : 1,
                    transition: 'opacity 180ms ease',
                  }}
                >
                  {isHovered && (
                    <rect
                      x={x0 + 2}
                      y={PAD_TOP - 4}
                      width={Math.max(12, x1 - x0 - 4)}
                      height={plotH + 4}
                      rx="12"
                      fill="#93D2FF"
                      opacity="0.18"
                    />
                  )}

                  {barH > 0 && (
                    <ellipse
                      cx={barX + barW / 2 + depthX * 0.45}
                      cy={baselineY + 1}
                      rx={barW * 0.54}
                      ry={2.8}
                      fill={isHovered ? '#6E42EE' : style.stroke}
                      fillOpacity={isHovered ? 0.3 : 0.14}
                    />
                  )}

                  {barH > 0 && (
                    <g
                      className="orias-stat-bar-rise"
                      style={{
                        transformOrigin: `${barX + barW / 2}px ${baselineY}px`,
                        animationDelay: `${idx * 42}ms`,
                      }}
                    >
                      <g
                        style={{
                          transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                          transition: 'transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                        }}
                      >
                        <OriasChartCrystalPrism3D
                          x={barX}
                          y={barY}
                          width={barW}
                          height={barH}
                          depthX={depthX}
                          depthY={depthY}
                          frontFill={isHovered ? `url(#${uid}-hi-front)` : `url(#${uid}-front)`}
                          sideFill={isHovered ? `url(#${uid}-hi-side)` : `url(#${uid}-side)`}
                          topFill={isHovered ? `url(#${uid}-hi-top)` : `url(#${uid}-top)`}
                          glowColor={isHovered ? '#6E42EE' : style.stroke}
                          active={isHovered}
                        />
                      </g>
                    </g>
                  )}

                  {isHovered && barH > 0 && (
                    <OriasChartStar
                      cx={barX + barW / 2 + depthX * 0.5}
                      cy={Math.max(PAD_TOP - 10, barY - depthY - 14)}
                      radius={6}
                      fill="#FFD426"
                    />
                  )}

                  <rect
                    x={x0}
                    y={PAD_TOP}
                    width={Math.max(4, x1 - x0)}
                    height={plotH}
                    fill="transparent"
                  />

                  {(hist.bins.length <= 10 || idx % 2 === 0) && (
                    <text
                      x={barX + barW / 2}
                      y={baselineY + 20}
                      textAnchor="middle"
                      className={`font-mono text-[10.5px] transition-colors ${
                        isHovered ? 'fill-[#5227CC] font-bold' : 'fill-[#646D85] font-semibold'
                      }`}
                    >
                      {bin.midpoint.toFixed(0)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Illuminated Gaussian Normal Comet Bell Curve */}
            {normalPath && (
              <g className="pointer-events-none">
                <path d={normalPath.areaPath} fill={`url(#${uid}-bell-fill)`} />
                <path
                  d={normalPath.linePath}
                  fill="none"
                  stroke="#FFD426"
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity="0.24"
                />
                <path
                  d={normalPath.linePath}
                  fill="none"
                  stroke={`url(#${uid}-bell)`}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  className="orias-stat-curve-draw"
                />
                <path
                  d={normalPath.linePath}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.72"
                  transform="translate(0 -0.9)"
                />
              </g>
            )}

            {/* Mean Vertical Starlight Axis + Radiant Citrine Star Beacon */}
            <g className="pointer-events-none">
              <line
                x1={meanX}
                y1={Math.max(PAD_TOP, peakNormalY)}
                x2={meanX}
                y2={baselineY}
                stroke="#6E42EE"
                strokeWidth="1.65"
                strokeDasharray="4 4"
                opacity="0.72"
              />
              <OriasChartStar
                cx={meanX}
                cy={Math.max(PAD_TOP - 2, peakNormalY)}
                radius={8.8}
                fill="#FFD426"
                haloColor="#FFD426"
                haloOpacity={0.38}
              />
            </g>
          </svg>

          {/* 60fps Starlight Comet Gliding Along Normal Bell Curve + Bin Hover Sparks */}
          <OriasChartEnergyFx
            mode="ribbon-flow"
            vbWidth={VB_WIDTH}
            vbHeight={vbHeight}
            curves={energyCurves}
            burstPoints={
              activeBinObj && activeBinObj.count > 0
                ? [{ x: activeBinCx, y: activeBinTopY, color: '#FFD426' }]
                : []
            }
            burstKey={hoverBin !== null ? `bin-${hoverBin}` : undefined}
          />
        </div>

        {/* Magnetic Spring-Gliding 3D Crystal Lens Tooltip */}
        {activeBinObj && (
          <OriasChartTooltip
            xPct={(activeBinCx / VB_WIDTH) * 100}
            yPct={Math.max(12, Math.min(62, (activeBinTopY / vbHeight) * 100))}
            className="min-w-[178px] text-xs space-y-1.5"
          >
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5227CC] pb-1 border-b border-[#E6ECF8]">
              Interval [{activeBinObj.start} – {activeBinObj.end}]
            </p>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#585F76]">Frekuensi</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                {activeBinObj.count} ({activeBinObj.percent}%)
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#585F76]">Titik Tengah</span>
              <strong className="font-mono text-[#0A549E] tabular-nums">
                {activeBinObj.midpoint}{unit ? ` ${unit}` : ''}
              </strong>
            </div>
          </OriasChartTooltip>
        )}
      </OriasChartStage>
    </div>
  );
}
