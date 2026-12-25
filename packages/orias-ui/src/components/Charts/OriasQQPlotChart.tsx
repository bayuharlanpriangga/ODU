import { useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import { computeQQPlot } from '../../lib/utils/Charts/stat';
import {
  OriasChartEmpty,
  OriasChartStage,
  OriasChartStar,
  OriasChartTelemetryRail,
  OriasChartTooltip,
} from './OriasChartPrimitives';
import { OriasChartEnergyFx, type ChartConstellationStar } from './OriasChartEnergyFx';

export interface OriasQQPlotChartProps {
  /** Sample numeric observations to test against normal quantiles */
  data: readonly number[];
  /** Show soft 95% normality tolerance prism corridor around diagonal (default true) */
  showCorridor?: boolean;
  unit?: string;
  height?: number;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const VB_WIDTH = 720;
const PAD_TOP = 26;
const PAD_RIGHT = 28;
const PAD_BOTTOM = 46;
const PAD_LEFT = 58;

/**
 * OriasQQPlotChart — Living 3D Celestial Q-Q Diagnostic Observatory + 60fps Starlight Canvas
 * - Shimmering prism comet glides along the Normal Q-Q diagonal beam
 * - Magnetic constellation threads tether hovered/nearby quantiles dynamically
 * - True 3D glossy crystal sphere quantiles & radiant Citrine star tail deviations
 */
export function OriasQQPlotChart({
  data,
  showCorridor = true,
  unit = '',
  height = 310,
  ariaLabel = 'Normal Q-Q Plot diagnostik normalitas Orias',
  className = '',
  testId = 'orias-qqplot-chart',
}: OriasQQPlotChartProps) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [cursorVb, setCursorVb] = useState<{ x: number; y: number } | null>(null);

  const qq = useMemo(() => computeQQPlot(data), [data]);

  const vbHeight = Math.max(248, height);
  const plotW = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotH;

  if (qq.points.length < 3) {
    return (
      <OriasChartEmpty
        testId={testId}
        title="Observasi Belum Mencukupi"
        message="Minimal 3 observasi numerik diperlukan untuk membentuk Q-Q Plot."
        className={className}
      />
    );
  }

  const zVals = qq.points.map((p) => p.theoretical);
  const obsVals = qq.points.map((p) => p.observed);
  const zMin = Math.min(-2.2, Math.min(...zVals) - 0.35);
  const zMax = Math.max(2.2, Math.max(...zVals) + 0.35);

  const lineYAtZMin = qq.intercept + qq.slope * zMin;
  const lineYAtZMax = qq.intercept + qq.slope * zMax;
  const yRawMin = Math.min(...obsVals, lineYAtZMin);
  const yRawMax = Math.max(...obsVals, lineYAtZMax);
  const yPad = Math.max(1, (yRawMax - yRawMin) * 0.12);
  const yMin = yRawMin - yPad;
  const yMax = yRawMax + yPad;

  const xForZ = (z: number) => PAD_LEFT + ((z - zMin) / (zMax - zMin)) * plotW;
  const yForObs = (y: number) =>
    baselineY - ((y - yMin) / Math.max(0.0001, yMax - yMin)) * plotH;

  const zTicks = [-2, -1, 0, 1, 2].filter((z) => z >= zMin && z <= zMax);
  const yTicks = Array.from({ length: 5 }, (_, i) =>
    Number((yMin + ((yMax - yMin) * i) / 4).toFixed(1))
  );

  const corridorBand = qq.stdDev * 0.58;
  const corridorPoints = [
    `${xForZ(zMin).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMin + corridorBand))).toFixed(1)}`,
    `${xForZ(zMax).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMax + corridorBand))).toFixed(1)}`,
    `${xForZ(zMax).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMax - corridorBand))).toFixed(1)}`,
    `${xForZ(zMin).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMin - corridorBand))).toFixed(1)}`,
  ].join(' ');

  const deviantCount = qq.points.filter((p) => p.isDeviant).length;
  const activePt = hoverIdx !== null ? qq.points[hoverIdx] ?? null : null;

  const constellationStars: ChartConstellationStar[] = qq.points.map((pt) => ({
    x: xForZ(pt.theoretical),
    y: yForObs(pt.observed),
    color: pt.isDeviant ? '#FFD426' : '#7C5AF0',
  }));

  const diagonalRay = {
    x1: xForZ(zMin),
    y1: yForObs(lineYAtZMin),
    x2: xForZ(zMax),
    y2: yForObs(lineYAtZMax),
  };

  const handleSvgMouseMove = (e: MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const svgX = ((e.clientX - rect.left) / rect.width) * VB_WIDTH;
    const svgY = ((e.clientY - rect.top) / rect.height) * vbHeight;
    if (svgX >= PAD_LEFT && svgX <= PAD_LEFT + plotW && svgY >= PAD_TOP && svgY <= baselineY) {
      setCursorVb({ x: svgX, y: svgY });
    } else {
      setCursorVb(null);
    }
  };

  const focusPoint = activePt
    ? { x: xForZ(activePt.theoretical), y: yForObs(activePt.observed) }
    : cursorVb;

  const fitAccent =
    qq.rSquared >= 0.96
      ? '#5227CC'
      : qq.rSquared >= 0.9
        ? '#0A549E'
        : '#876200';
  const fitDot =
    qq.rSquared >= 0.96
      ? '#7C5AF0'
      : qq.rSquared >= 0.9
        ? '#49A6F2'
        : '#FFD426';

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Unified 3D Crystal Normality Oracle Telemetry Rail */}
      <OriasChartTelemetryRail
        items={[
          {
            id: 'fit',
            label: 'Normalitas',
            value: qq.normalityLabel,
            dotColor: fitDot,
            accentColor: fitAccent,
          },
          {
            id: 'qqr2',
            label: 'Q-Q R²',
            value: qq.rSquared.toFixed(3),
            dotColor: '#49A6F2',
            accentColor: '#1A1429',
          },
          {
            id: 'dev',
            label: 'Deviasi Ekor',
            value: `${deviantCount}`,
            dotColor: '#FFD426',
            accentColor: deviantCount > 0 ? '#876200' : '#5227CC',
          },
        ]}
        trailing={
          <span className="font-mono text-[11px] font-semibold text-[#646D85] tabular-nums">
            n = {qq.points.length} observasi
          </span>
        }
      />

      {/* Main 3D Q-Q Prism Diagonal Observatory Stage + 60fps Constellation Canvas */}
      <OriasChartStage
        onMouseLeave={() => {
          setHoverIdx(null);
          setCursorVb(null);
        }}
      >
        <div className="relative w-full">
          <svg
            ref={svgRef}
            role="img"
            aria-label={ariaLabel}
            viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
            onMouseMove={handleSvgMouseMove}
            className="w-full h-auto overflow-visible select-none"
          >
            <defs>
              <linearGradient id={`${uid}-qq-beam`} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#49A6F2" />
                <stop offset="52%" stopColor="#6E42EE" />
                <stop offset="100%" stopColor="#FFD426" />
              </linearGradient>
              <linearGradient id={`${uid}-corridor`} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.26" />
                <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#FFE678" stopOpacity="0.26" />
              </linearGradient>
              <radialGradient id={`${uid}-qq-orb`} cx="32%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="34%" stopColor="#9B80FA" />
                <stop offset="78%" stopColor="#6E42EE" />
                <stop offset="100%" stopColor="#3B1899" />
              </radialGradient>
            </defs>

            {/* Gridlines */}
            {yTicks.map((t) => {
              const y = yForObs(t);
              return (
                <g key={`qy-${t}`}>
                  <line
                    x1={PAD_LEFT}
                    y1={y}
                    x2={PAD_LEFT + plotW}
                    y2={y}
                    stroke="rgba(180, 194, 228, 0.36)"
                    strokeDasharray="3 5"
                  />
                  <text
                    x={PAD_LEFT - 10}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-[#646D85] font-mono text-[10.5px] font-semibold"
                  >
                    {t}
                  </text>
                </g>
              );
            })}
            {zTicks.map((z) => {
              const x = xForZ(z);
              return (
                <g key={`qz-${z}`}>
                  <line
                    x1={x}
                    y1={PAD_TOP}
                    x2={x}
                    y2={baselineY}
                    stroke={z === 0 ? 'rgba(130, 148, 196, 0.42)' : 'rgba(196, 206, 232, 0.28)'}
                    strokeDasharray={z === 0 ? undefined : '3 5'}
                  />
                  <text
                    x={x}
                    y={baselineY + 18}
                    textAnchor="middle"
                    className="fill-[#646D85] font-mono text-[10.5px] font-semibold"
                  >
                    {z > 0 ? `+${z}σ` : `${z}σ`}
                  </text>
                </g>
              );
            })}

            {/* Axis Labels */}
            <text
              x={PAD_LEFT + plotW / 2}
              y={vbHeight - 6}
              textAnchor="middle"
              className="fill-[#585F76] font-sans text-[11px] font-semibold"
            >
              Kuantil Teoritis Normal (Z-Score)
            </text>
            <text
              x={16}
              y={PAD_TOP + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 16 ${PAD_TOP + plotH / 2})`}
              className="fill-[#585F76] font-sans text-[11px] font-semibold"
            >
              Nilai Observasi{unit ? ` (${unit})` : ''}
            </text>

            {/* Soft Iridescent Normality Tolerance Corridor */}
            {showCorridor && (
              <polygon
                points={corridorPoints}
                fill={`url(#${uid}-corridor)`}
                stroke="rgba(147, 210, 255, 0.65)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            )}

            {/* Illuminated Normal Reference Diagonal Prism Beam */}
            <line
              x1={diagonalRay.x1}
              y1={diagonalRay.y1}
              x2={diagonalRay.x2}
              y2={diagonalRay.y2}
              stroke="#93D2FF"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.24"
            />
            <line
              x1={diagonalRay.x1}
              y1={diagonalRay.y1}
              x2={diagonalRay.x2}
              y2={diagonalRay.y2}
              stroke={`url(#${uid}-qq-beam)`}
              strokeWidth="3.3"
              strokeLinecap="round"
            />
            <line
              x1={diagonalRay.x1}
              y1={diagonalRay.y1 - 0.8}
              x2={diagonalRay.x2}
              y2={diagonalRay.y2 - 0.8}
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.68"
            />

            {/* Residual Energy Tether on Hovered Quantile */}
            {activePt && (
              <g className="pointer-events-none">
                <line
                  x1={xForZ(activePt.theoretical)}
                  y1={yForObs(activePt.observed)}
                  x2={xForZ(activePt.theoretical)}
                  y2={yForObs(activePt.expectedOnLine)}
                  stroke="#6E42EE"
                  strokeWidth="2.1"
                  strokeDasharray="3 3"
                  opacity="0.86"
                />
                <circle
                  cx={xForZ(activePt.theoretical)}
                  cy={yForObs(activePt.expectedOnLine)}
                  r="3.5"
                  fill="#FFFFFF"
                  stroke="#6E42EE"
                  strokeWidth="1.8"
                />
              </g>
            )}

            {/* True 3D Glossy Crystal Sphere Quantiles & Radiant Citrine Star Tail Deviations */}
            {qq.points.map((pt, idx) => {
              const cx = xForZ(pt.theoretical);
              const cy = yForObs(pt.observed);
              const isHovered = hoverIdx === idx;

              return (
                <g
                  key={pt.index}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIdx(idx)}
                >
                  {pt.isDeviant ? (
                    <OriasChartStar
                      cx={cx}
                      cy={cy}
                      radius={isHovered ? 9.6 : 7.8}
                      fill="#FFD426"
                      haloColor="#FFD426"
                      haloOpacity={isHovered ? 0.45 : 0.3}
                    />
                  ) : (
                    <g>
                      <ellipse
                        cx={cx + 0.8}
                        cy={cy + 6}
                        rx={isHovered ? 5.6 : 4}
                        ry={1.9}
                        fill="#6E42EE"
                        fillOpacity={isHovered ? 0.34 : 0.16}
                      />
                      {isHovered && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={13.5}
                          fill="#9B80FA"
                          fillOpacity={0.28}
                          className="orias-chart-node-pulse"
                          style={{ transformOrigin: `${cx}px ${cy}px` }}
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isHovered ? 7.2 : 5.6}
                        fill={`url(#${uid}-qq-orb)`}
                        stroke="#FFFFFF"
                        strokeWidth={isHovered ? 2 : 1.35}
                      />
                      <circle
                        cx={cx - 1.8}
                        cy={cy - 1.8}
                        r={isHovered ? 2 : 1.5}
                        fill="#FFFFFF"
                        fillOpacity="0.92"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* 60fps Living Diagonal Comet + Magnetic Constellation Threads */}
          <OriasChartEnergyFx
            mode="constellation"
            vbWidth={VB_WIDTH}
            vbHeight={vbHeight}
            stars={constellationStars}
            focusPoint={focusPoint}
            ray={diagonalRay}
          />
        </div>

        {/* Magnetic Spring-Gliding Quantile Inspector Tooltip */}
        {activePt && (
          <OriasChartTooltip
            xPct={(xForZ(activePt.theoretical) / VB_WIDTH) * 100}
            yPct={Math.max(12, Math.min(72, (yForObs(activePt.observed) / vbHeight) * 100))}
            className="min-w-[184px] text-xs space-y-1.5"
          >
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5227CC] pb-1 border-b border-[#E6ECF8]">
              {activePt.isDeviant ? '✦ Deviasi Ekor Kuantil' : 'Kuantil Normal'}
            </p>
            <div className="flex justify-between gap-3">
              <span className="text-[#585F76]">Teoritis (Z)</span>
              <strong className="font-mono text-[#0A549E] tabular-nums">
                {activePt.theoretical > 0
                  ? `+${activePt.theoretical}`
                  : activePt.theoretical}
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#585F76]">Observasi</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                {activePt.observed}{unit}
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#585F76]">Selisih Garis</span>
              <strong className="font-mono text-[#5227CC] tabular-nums">
                {activePt.residual >= 0 ? `+${activePt.residual}` : activePt.residual}
              </strong>
            </div>
          </OriasChartTooltip>
        )}
      </OriasChartStage>
    </div>
  );
}
