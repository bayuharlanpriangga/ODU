import { useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import {
  computeLinearRegression,
  type ScatterDatum,
} from '../../lib/utils/Charts/stat';

export interface OriasScatterChartProps {
  data: readonly ScatterDatum[];
  xLabel?: string;
  yLabel?: string;
  /** Render OLS linear regression comet ray (default true) */
  showRegression?: boolean;
  /** Render 95% confidence interval aurora ribbon (default true) */
  showConfidenceBand?: boolean;
  /** Optional interactive click-to-conjure new star point callback */
  onAddPoint?: (point: { x: number; y: number }) => void;
  height?: number;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const VB_WIDTH = 720;
const PAD_TOP = 24;
const PAD_RIGHT = 28;
const PAD_BOTTOM = 46;
const PAD_LEFT = 58;

const GROUP_TONES: OriasChartTone[] = ['amethyst', 'ice', 'citrine', 'deepIce'];

/**
 * OriasScatterChart — Constellation Regression Scatter Plot
 * Features glowing cluster star-nodes, OLS comet regression ray, 95% Biru Ice
 * confidence aurora ribbon, live Pearson r & R² telemetry, and optional click-to-add stars!
 */
export function OriasScatterChart({
  data,
  xLabel = 'Variabel X',
  yLabel = 'Variabel Y',
  showRegression = true,
  showConfidenceBand = true,
  onAddPoint,
  height = 310,
  ariaLabel = 'Scatter plot konstelasi regresi linear Orias',
  className = '',
  testId = 'orias-scatter-chart',
}: OriasScatterChartProps) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const reg = useMemo(() => computeLinearRegression(data), [data]);

  const groups = useMemo(() => {
    const names = Array.from(new Set(data.map((d) => d.group ?? 'Observasi')));
    return names.map((name, idx) => ({
      name,
      style: getOriasSeriesStyle(idx, GROUP_TONES[idx % GROUP_TONES.length]),
    }));
  }, [data]);

  const groupStyleMap = useMemo(
    () => new Map(groups.map((g) => [g.name, g.style])),
    [groups]
  );

  const vbHeight = Math.max(240, height);
  const plotW = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotH;

  // Clean padded axis bounds
  const xPad = Math.max(1, (reg.xMax - reg.xMin) * 0.1);
  const yPad = Math.max(1, (reg.yMax - reg.yMin) * 0.14);
  const xDomainMin = Math.floor(reg.xMin - xPad);
  const xDomainMax = Math.ceil(reg.xMax + xPad);
  const yDomainMin = Math.floor(reg.yMin - yPad);
  const yDomainMax = Math.ceil(reg.yMax + yPad);

  const xSpan = Math.max(0.0001, xDomainMax - xDomainMin);
  const ySpan = Math.max(0.0001, yDomainMax - yDomainMin);

  const xFor = (v: number) => PAD_LEFT + ((v - xDomainMin) / xSpan) * plotW;
  const yFor = (v: number) => baselineY - ((v - yDomainMin) / ySpan) * plotH;

  const xTicks = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) =>
        Number((xDomainMin + (xSpan * i) / 4).toFixed(1))
      ),
    [xDomainMin, xSpan]
  );
  const yTicks = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) =>
        Number((yDomainMin + (ySpan * i) / 4).toFixed(1))
      ),
    [yDomainMin, ySpan]
  );

  const confidencePolygon = useMemo(() => {
    if (!showConfidenceBand || reg.band.length < 2) return '';
    const topEdge = reg.band
      .map((b) => `${xFor(b.x).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yFor(b.upper))).toFixed(1)}`)
      .join(' ');
    const bottomEdge = [...reg.band]
      .reverse()
      .map((b) => `${xFor(b.x).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yFor(b.lower))).toFixed(1)}`)
      .join(' ');
    return `${topEdge} ${bottomEdge}`;
  }, [showConfidenceBand, reg.band, xDomainMin, xSpan, yDomainMin, ySpan, baselineY]);

  const handleCanvasClick = (e: MouseEvent<SVGSVGElement>) => {
    if (!onAddPoint || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * VB_WIDTH;
    const svgY = ((e.clientY - rect.top) / rect.height) * vbHeight;
    if (
      svgX < PAD_LEFT ||
      svgX > PAD_LEFT + plotW ||
      svgY < PAD_TOP ||
      svgY > baselineY
    ) {
      return;
    }
    const valX = Number((xDomainMin + ((svgX - PAD_LEFT) / plotW) * xSpan).toFixed(1));
    const valY = Number((yDomainMin + ((baselineY - svgY) / plotH) * ySpan).toFixed(1));
    onAddPoint({ x: valX, y: valY });
  };

  if (data.length === 0) {
    return (
      <div
        data-testid={testId}
        className={`rounded-[16px] border border-dashed border-[#CBD5E1] bg-[#F8FAFF] p-8 text-center text-sm text-[#545A6E] ${className}`}
      >
        Belum ada titik observasi untuk Scatter Plot.
      </div>
    );
  }

  const activePoint = hoverIndex !== null ? data[hoverIndex] ?? null : null;
  const signStr = reg.intercept >= 0 ? '+' : '−';

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Live Regression Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#F4F0FF] border border-[#D4C5FC] px-2.5 py-1 font-mono text-[11px] font-bold text-[#5227CC] tabular-nums">
            <span>r =</span>
            <span>{reg.r >= 0 ? `+${reg.r}` : reg.r}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#E5F4FF] border border-[#93D2FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#0A549E] tabular-nums">
            <span>R² =</span>
            <span>{(reg.rSquared * 100).toFixed(1)}%</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#FFF8D4] border border-[#F2D572] px-2.5 py-1 font-mono text-[11px] font-bold text-[#7A5B00] tabular-nums">
            <span>ŷ = {reg.slope}x {signStr} {Math.abs(reg.intercept)}</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-[#545A6E]">
          {groups.map((g) => (
            <span key={g.name} className="inline-flex items-center gap-1.5 font-semibold">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: g.style.stroke }}
              />
              <span>{g.name}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Constellation Scatter Canvas */}
      <div className="relative rounded-[18px] border border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FBFBFF] to-[#F1F7FF] p-3 sm:p-4 overflow-hidden">
        <svg
          ref={svgRef}
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
          onClick={handleCanvasClick}
          onMouseLeave={() => setHoverIndex(null)}
          className={`w-full h-auto overflow-visible select-none ${
            onAddPoint ? 'cursor-crosshair' : ''
          }`}
        >
          <defs>
            <linearGradient id={`${uid}-reg-ray`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#49A6F2" />
              <stop offset="50%" stopColor="#5227CC" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>
            <linearGradient id={`${uid}-ci-band`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#C7B4FA" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#FFE678" stopOpacity="0.26" />
            </linearGradient>
          </defs>

          {/* Gridlines X & Y */}
          {yTicks.map((t) => {
            const y = yFor(t);
            return (
              <g key={`gy-${t}`}>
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
          {xTicks.map((t) => {
            const x = xFor(t);
            return (
              <g key={`gx-${t}`}>
                <line
                  x1={x}
                  y1={PAD_TOP}
                  x2={x}
                  y2={baselineY}
                  stroke="#EEF2FA"
                  strokeDasharray="4 5"
                />
                <text
                  x={x}
                  y={baselineY + 18}
                  textAnchor="middle"
                  className="fill-[#64708A] font-mono text-[10px] font-semibold"
                >
                  {t}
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
            {xLabel}
          </text>
          <text
            x={16}
            y={PAD_TOP + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${PAD_TOP + plotH / 2})`}
            className="fill-[#545A6E] font-sans text-[11px] font-semibold"
          >
            {yLabel}
          </text>

          {/* 95% Confidence Band Aurora Ribbon */}
          {confidencePolygon && (
            <polygon
              points={confidencePolygon}
              fill={`url(#${uid}-ci-band)`}
              stroke="#93D2FF"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="pointer-events-none transition-all duration-300"
            />
          )}

          {/* OLS Comet Regression Ray */}
          {showRegression && reg.n >= 2 && (
            <g className="pointer-events-none">
              <line
                x1={xFor(reg.xMin)}
                y1={yFor(reg.intercept + reg.slope * reg.xMin)}
                x2={xFor(reg.xMax)}
                y2={yFor(reg.intercept + reg.slope * reg.xMax)}
                stroke="#FFD426"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.2"
              />
              <line
                x1={xFor(reg.xMin)}
                y1={yFor(reg.intercept + reg.slope * reg.xMin)}
                x2={xFor(reg.xMax)}
                y2={yFor(reg.intercept + reg.slope * reg.xMax)}
                stroke={`url(#${uid}-reg-ray)`}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Hovered Residual Drop Line to Regression Ray */}
          {activePoint && showRegression && (
            <line
              x1={xFor(activePoint.x)}
              y1={yFor(activePoint.y)}
              x2={xFor(activePoint.x)}
              y2={yFor(reg.intercept + reg.slope * activePoint.x)}
              stroke="#5227CC"
              strokeWidth="1.6"
              strokeDasharray="3 3"
              opacity="0.75"
              className="pointer-events-none"
            />
          )}

          {/* Luminous Constellation Star Observation Points */}
          {data.map((pt, idx) => {
            const cx = xFor(pt.x);
            const cy = yFor(pt.y);
            const st =
              groupStyleMap.get(pt.group ?? 'Observasi') ??
              getOriasSeriesStyle(0);
            const isHovered = hoverIndex === idx;
            const isUserAdded = pt.group === 'Bintang Baru';

            return (
              <g
                key={pt.id ?? `${pt.x}-${pt.y}-${idx}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoverIndex(idx)}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 13 : isUserAdded ? 10 : 8}
                  fill={st.fillStart}
                  opacity={isHovered ? 0.34 : 0.16}
                  className="transition-all duration-200"
                />
                {isUserAdded ? (
                  <path
                    d={`M ${cx} ${cy - 7.5} L ${cx + 2.4} ${cy - 2.4} L ${cx + 7.5} ${cy} L ${cx + 2.4} ${cy + 2.4} L ${cx} ${cy + 7.5} L ${cx - 2.4} ${cy + 2.4} L ${cx - 7.5} ${cy} L ${cx - 2.4} ${cy - 2.4} Z`}
                    fill="#FFD426"
                    stroke="#1A1429"
                    strokeWidth="1.4"
                    className="orias-stat-star-pop"
                    style={{ transformOrigin: `${cx}px ${cy}px` }}
                  />
                ) : (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 6.6 : 5}
                    fill={st.stroke}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    className="transition-all duration-150"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Floating Point & Residual Tooltip */}
        {activePoint && (
          <div
            role="status"
            className="pointer-events-none absolute top-3 right-3 rounded-[14px] border-[1.5px] border-[#93D2FF] bg-white/96 backdrop-blur-md px-3.5 py-2.5 shadow-[0_6px_22px_-8px_rgba(82,39,204,0.32)] text-xs space-y-1 min-w-[164px]"
          >
            <p className="font-display text-xs font-bold text-[#5227CC]">
              {activePoint.label ?? activePoint.group ?? 'Titik Observasi'}
            </p>
            <div className="flex justify-between gap-3">
              <span className="text-[#545A6E]">Koordinat</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                ({activePoint.x}, {activePoint.y})
              </strong>
            </div>
            {showRegression && (
              <div className="flex justify-between gap-3">
                <span className="text-[#545A6E]">Residual (e)</span>
                <strong className="font-mono text-[#0A549E] tabular-nums">
                  {(activePoint.y - (reg.intercept + reg.slope * activePoint.x)).toFixed(2)}
                </strong>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
