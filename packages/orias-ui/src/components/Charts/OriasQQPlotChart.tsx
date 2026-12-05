import { useId, useMemo, useState } from 'react';
import { computeQQPlot } from '../../lib/utils/Charts/stat';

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
 * OriasQQPlotChart — Magical Normal Q-Q Plot (SPSS Explore Normality Diagnostic)
 * Plots Blom theoretical Z-quantiles vs observed sample values against a glowing
 * Orias prism diagonal, highlighting tail deviations as golden Citrine spark stars!
 */
export function OriasQQPlotChart({
  data,
  showCorridor = true,
  unit = '',
  height = 300,
  ariaLabel = 'Normal Q-Q Plot diagnostik normalitas Orias',
  className = '',
  testId = 'orias-qqplot-chart',
}: OriasQQPlotChartProps) {
  const uid = useId().replace(/:/g, '');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const qq = useMemo(() => computeQQPlot(data), [data]);

  const vbHeight = Math.max(240, height);
  const plotW = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotH;

  if (qq.points.length < 3) {
    return (
      <div
        data-testid={testId}
        className={`rounded-[16px] border border-dashed border-[#CBD5E1] bg-[#F8FAFF] p-8 text-center text-sm text-[#545A6E] ${className}`}
      >
        Minimal 3 observasi numerik diperlukan untuk membentuk Q-Q Plot.
      </div>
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

  // Corridor polygon (+- 0.58 SD envelope around reference line)
  const corridorBand = qq.stdDev * 0.58;
  const corridorPoints = [
    `${xForZ(zMin).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMin + corridorBand))).toFixed(1)}`,
    `${xForZ(zMax).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMax + corridorBand))).toFixed(1)}`,
    `${xForZ(zMax).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMax - corridorBand))).toFixed(1)}`,
    `${xForZ(zMin).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yForObs(lineYAtZMin - corridorBand))).toFixed(1)}`,
  ].join(' ');

  const deviantCount = qq.points.filter((p) => p.isDeviant).length;
  const activePt = hoverIdx !== null ? qq.points[hoverIdx] ?? null : null;

  const fitColor =
    qq.rSquared >= 0.96
      ? 'bg-[#F4F0FF] border-[#D4C5FC] text-[#5227CC]'
      : qq.rSquared >= 0.9
        ? 'bg-[#E5F4FF] border-[#93D2FF] text-[#0A549E]'
        : 'bg-[#FFF8D4] border-[#F2D572] text-[#7A5B00]';

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Normality Oracle Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-[10px] border px-2.5 py-1 font-display text-xs font-bold ${fitColor}`}>
            <span>✦</span>
            <span>{qq.normalityLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white border border-[#D4DBE6] px-2.5 py-1 font-mono text-[11px] font-bold text-[#1A1429] tabular-nums">
            <span>Q-Q R² =</span>
            <span>{qq.rSquared.toFixed(3)}</span>
          </span>
        </div>

        <span className="font-mono text-[11px] font-semibold text-[#545A6E] tabular-nums">
          n = {qq.points.length} · Deviasi ekor: {deviantCount}
        </span>
      </div>

      {/* Main Q-Q Prism Diagonal Canvas */}
      <div className="relative rounded-[18px] border border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FAF9FF] to-[#F2F8FF] p-3 sm:p-4 overflow-hidden">
        <svg
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
          className="w-full h-auto overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id={`${uid}-qq-beam`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#49A6F2" />
              <stop offset="50%" stopColor="#5227CC" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>
            <linearGradient id={`${uid}-corridor`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.24" />
              <stop offset="50%" stopColor="#C7B4FA" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFE678" stopOpacity="0.24" />
            </linearGradient>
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
                  stroke="#E6ECF7"
                  strokeDasharray="4 5"
                />
                <text
                  x={PAD_LEFT - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#64708A] font-mono text-[10px] font-semibold"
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
                  stroke={z === 0 ? '#CBD5E1' : '#EEF2FA'}
                  strokeDasharray={z === 0 ? undefined : '4 5'}
                />
                <text
                  x={x}
                  y={baselineY + 18}
                  textAnchor="middle"
                  className="fill-[#64708A] font-mono text-[10px] font-semibold"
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
            className="fill-[#545A6E] font-sans text-[11px] font-semibold"
          >
            Kuantil Teoritis Normal (Z-Score)
          </text>
          <text
            x={16}
            y={PAD_TOP + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${PAD_TOP + plotH / 2})`}
            className="fill-[#545A6E] font-sans text-[11px] font-semibold"
          >
            Nilai Observasi{unit ? ` (${unit})` : ''}
          </text>

          {/* Soft Normality Tolerance Corridor */}
          {showCorridor && (
            <polygon
              points={corridorPoints}
              fill={`url(#${uid}-corridor)`}
              stroke="#93D2FF"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          )}

          {/* Glowing Normal Reference Diagonal Prism Beam */}
          <line
            x1={xForZ(zMin)}
            y1={yForObs(lineYAtZMin)}
            x2={xForZ(zMax)}
            y2={yForObs(lineYAtZMax)}
            stroke="#93D2FF"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.22"
          />
          <line
            x1={xForZ(zMin)}
            y1={yForObs(lineYAtZMin)}
            x2={xForZ(zMax)}
            y2={yForObs(lineYAtZMax)}
            stroke={`url(#${uid}-qq-beam)`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Residual Connector on Hovered Point */}
          {activePt && (
            <line
              x1={xForZ(activePt.theoretical)}
              y1={yForObs(activePt.observed)}
              x2={xForZ(activePt.theoretical)}
              y2={yForObs(activePt.expectedOnLine)}
              stroke="#5227CC"
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />
          )}

          {/* Quantile Star & Crystal Nodes */}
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
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 12 : 8}
                  fill={pt.isDeviant ? '#FFD426' : '#7C5AF0'}
                  opacity={isHovered ? 0.34 : 0.14}
                />
                {pt.isDeviant ? (
                  <path
                    d={`M ${cx} ${cy - 7} L ${cx + 2.3} ${cy - 2.3} L ${cx + 7} ${cy} L ${cx + 2.3} ${cy + 2.3} L ${cx} ${cy + 7} L ${cx - 2.3} ${cy + 2.3} L ${cx - 7} ${cy} L ${cx - 2.3} ${cy - 2.3} Z`}
                    fill="#FFD426"
                    stroke="#1A1429"
                    strokeWidth="1.3"
                  />
                ) : (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 6 : 4.5}
                    fill="#5227CC"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Floating Quantile Inspector Tooltip */}
        {activePt && (
          <div
            role="status"
            className="pointer-events-none absolute top-3 right-3 rounded-[14px] border-[1.5px] border-[#93D2FF] bg-white/96 backdrop-blur-md px-3.5 py-2.5 shadow-[0_6px_22px_-8px_rgba(82,39,204,0.32)] text-xs space-y-1 min-w-[176px]"
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
              {activePt.isDeviant ? '✦ Deviasi Ekor Kuantil' : 'Kuantil Normal'}
            </p>
            <div className="flex justify-between gap-3">
              <span className="text-[#545A6E]">Teoritis (Z)</span>
              <strong className="font-mono text-[#0A549E] tabular-nums">
                {activePt.theoretical > 0
                  ? `+${activePt.theoretical}`
                  : activePt.theoretical}
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#545A6E]">Observasi</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                {activePt.observed}{unit}
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#545A6E]">Selisih Garis</span>
              <strong className="font-mono text-[#5227CC] tabular-nums">
                {activePt.residual >= 0 ? `+${activePt.residual}` : activePt.residual}
              </strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
