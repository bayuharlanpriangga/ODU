import { useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import {
  computeLinearRegression,
  type ScatterDatum,
} from '../../lib/utils/Charts/stat';
import {
  OriasChartEmpty,
  OriasChartStage,
  OriasChartStar,
  OriasChartTelemetryRail,
  OriasChartTooltip,
} from './OriasChartPrimitives';
import { OriasChartEnergyFx, type ChartConstellationStar } from './OriasChartEnergyFx';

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
const PAD_TOP = 26;
const PAD_RIGHT = 28;
const PAD_BOTTOM = 46;
const PAD_LEFT = 58;

const GROUP_TONES: OriasChartTone[] = ['amethyst', 'ice', 'citrine', 'deepIce'];

/**
 * OriasScatterChart — Living 3D Celestial Constellation Observatory + 60fps Starlight Canvas
 * - True 3D radial-shaded crystal glass sphere orbs with cast floor shadows
 * - 60fps Canvas draws magnetic constellation threads to nearest stars on hover/cursor movement
 * - Shimmering prism comet glides along OLS regression ray + 60fps golden shockwave burst on click-add
 */
export function OriasScatterChart({
  data,
  xLabel = 'Variabel X',
  yLabel = 'Variabel Y',
  showRegression = true,
  showConfidenceBand = true,
  onAddPoint,
  height = 318,
  ariaLabel = 'Scatter plot konstelasi regresi linear Orias',
  className = '',
  testId = 'orias-scatter-chart',
}: OriasScatterChartProps) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [cursorVb, setCursorVb] = useState<{ x: number; y: number } | null>(null);
  const [focusedGroup, setFocusedGroup] = useState<string | null>(null);
  const [conjureBurst, setConjureBurst] = useState<{ x: number; y: number; key: number } | null>(null);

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

  const vbHeight = Math.max(248, height);
  const plotW = VB_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = vbHeight - PAD_TOP - PAD_BOTTOM;
  const baselineY = PAD_TOP + plotH;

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
      .map(
        (b) =>
          `${xFor(b.x).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yFor(b.upper))).toFixed(1)}`
      )
      .join(' ');
    const bottomEdge = [...reg.band]
      .reverse()
      .map(
        (b) =>
          `${xFor(b.x).toFixed(1)},${Math.max(PAD_TOP, Math.min(baselineY, yFor(b.lower))).toFixed(1)}`
      )
      .join(' ');
    return `${topEdge} ${bottomEdge}`;
  }, [showConfidenceBand, reg.band, xDomainMin, xSpan, yDomainMin, ySpan, baselineY]);

  const constellationStars: ChartConstellationStar[] = useMemo(
    () =>
      data.map((pt) => {
        const st = groupStyleMap.get(pt.group ?? 'Observasi') ?? getOriasSeriesStyle(0);
        return { x: xFor(pt.x), y: yFor(pt.y), color: st.fillStart };
      }),
    [data, groupStyleMap, xDomainMin, xSpan, yDomainMin, ySpan, baselineY]
  );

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
    setConjureBurst({ x: svgX, y: svgY, key: Date.now() });
    onAddPoint({ x: valX, y: valY });
  };

  if (data.length === 0) {
    return (
      <OriasChartEmpty
        testId={testId}
        title="Konstelasi Kosong"
        message="Belum ada titik observasi untuk Scatter Plot."
        className={className}
      />
    );
  }

  const activePoint = hoverIndex !== null ? data[hoverIndex] ?? null : null;
  const focusPoint = activePoint
    ? { x: xFor(activePoint.x), y: yFor(activePoint.y) }
    : cursorVb;
  const signStr = reg.intercept >= 0 ? '+' : '−';

  const regressionRay =
    showRegression && reg.n >= 2
      ? {
          x1: xFor(reg.xMin),
          y1: yFor(reg.intercept + reg.slope * reg.xMin),
          x2: xFor(reg.xMax),
          y2: yFor(reg.intercept + reg.slope * reg.xMax),
        }
      : null;

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Unified 3D Crystal Telemetry Rail + Interactive Cluster Legend */}
      <OriasChartTelemetryRail
        items={[
          {
            id: 'r',
            label: 'r',
            value: reg.r >= 0 ? `+${reg.r}` : `${reg.r}`,
            dotColor: '#7C5AF0',
            accentColor: '#5227CC',
          },
          {
            id: 'r2',
            label: 'R²',
            value: `${(reg.rSquared * 100).toFixed(1)}%`,
            dotColor: '#49A6F2',
            accentColor: '#0A549E',
          },
          {
            id: 'eq',
            label: 'ŷ',
            value: `${reg.slope}x ${signStr} ${Math.abs(reg.intercept)}`,
            dotColor: '#FFD426',
            accentColor: '#876200',
          },
        ]}
        trailing={
          <div className="flex flex-wrap items-center gap-2">
            {groups.map((g) => {
              const isFocused = focusedGroup === g.name;
              return (
                <button
                  key={g.name}
                  type="button"
                  onMouseEnter={() => setFocusedGroup(g.name)}
                  onMouseLeave={() => setFocusedGroup(null)}
                  className={`orias-chart-legend-pill inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    isFocused ? 'text-[#5227CC]' : 'text-[#1A1429]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      background: `radial-gradient(circle at 30% 28%, #FFFFFF 0%, ${g.style.fillStart} 42%, ${g.style.stroke} 100%)`,
                    }}
                  />
                  <span>{g.name}</span>
                </button>
              );
            })}
          </div>
        }
      />

      {/* Main 3D Constellation Observatory Stage + 60fps Starlight Canvas */}
      <OriasChartStage
        onMouseLeave={() => {
          setHoverIndex(null);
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
            onClick={handleCanvasClick}
            className={`w-full h-auto overflow-visible select-none ${
              onAddPoint ? 'cursor-crosshair' : ''
            }`}
          >
            <defs>
              <linearGradient id={`${uid}-reg-ray`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#49A6F2" />
                <stop offset="52%" stopColor="#6E42EE" />
                <stop offset="100%" stopColor="#FFD426" />
              </linearGradient>
              <linearGradient id={`${uid}-ci-band`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.28" />
                <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#FFE678" stopOpacity="0.26" />
              </linearGradient>
              {groups.map((g, idx) => (
                <radialGradient
                  key={`orb-${idx}`}
                  id={`${uid}-orb-${idx}`}
                  cx="32%"
                  cy="28%"
                  r="68%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="34%" stopColor={g.style.fillStart} />
                  <stop offset="78%" stopColor={g.style.stroke} />
                  <stop offset="100%" stopColor={g.style.text} />
                </radialGradient>
              ))}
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
            {xTicks.map((t) => {
              const x = xFor(t);
              return (
                <g key={`gx-${t}`}>
                  <line
                    x1={x}
                    y1={PAD_TOP}
                    x2={x}
                    y2={baselineY}
                    stroke="rgba(196, 206, 232, 0.28)"
                    strokeDasharray="3 5"
                  />
                  <text
                    x={x}
                    y={baselineY + 18}
                    textAnchor="middle"
                    className="fill-[#646D85] font-mono text-[10.5px] font-semibold"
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
              className="fill-[#585F76] font-sans text-[11px] font-semibold"
            >
              {xLabel}
            </text>
            <text
              x={16}
              y={PAD_TOP + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 16 ${PAD_TOP + plotH / 2})`}
              className="fill-[#585F76] font-sans text-[11px] font-semibold"
            >
              {yLabel}
            </text>

            {/* 95% Confidence Band Iridescent Aurora Ribbon */}
            {confidencePolygon && (
              <polygon
                points={confidencePolygon}
                fill={`url(#${uid}-ci-band)`}
                stroke="rgba(147, 210, 255, 0.65)"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="pointer-events-none transition-all duration-300"
              />
            )}

            {/* Illuminated OLS Comet Regression Ray */}
            {regressionRay && (
              <g className="pointer-events-none">
                <line
                  x1={regressionRay.x1}
                  y1={regressionRay.y1}
                  x2={regressionRay.x2}
                  y2={regressionRay.y2}
                  stroke="#93D2FF"
                  strokeWidth="10"
                  strokeLinecap="round"
                  opacity="0.24"
                />
                <line
                  x1={regressionRay.x1}
                  y1={regressionRay.y1}
                  x2={regressionRay.x2}
                  y2={regressionRay.y2}
                  stroke={`url(#${uid}-reg-ray)`}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <line
                  x1={regressionRay.x1}
                  y1={regressionRay.y1 - 0.8}
                  x2={regressionRay.x2}
                  y2={regressionRay.y2 - 0.8}
                  stroke="#FFFFFF"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  opacity="0.68"
                />
              </g>
            )}

            {/* Hovered Residual Energy Tether */}
            {activePoint && showRegression && (
              <g className="pointer-events-none">
                <line
                  x1={xFor(activePoint.x)}
                  y1={yFor(activePoint.y)}
                  x2={xFor(activePoint.x)}
                  y2={yFor(reg.intercept + reg.slope * activePoint.x)}
                  stroke="#6E42EE"
                  strokeWidth="2.1"
                  strokeDasharray="3 3"
                  opacity="0.86"
                />
                <circle
                  cx={xFor(activePoint.x)}
                  cy={yFor(reg.intercept + reg.slope * activePoint.x)}
                  r="3.5"
                  fill="#FFFFFF"
                  stroke="#6E42EE"
                  strokeWidth="1.8"
                />
              </g>
            )}

            {/* 3D Radial-Shaded Crystal Sphere Observation Nodes */}
            {data.map((pt, idx) => {
              const cx = xFor(pt.x);
              const cy = yFor(pt.y);
              const grpName = pt.group ?? 'Observasi';
              const gIdx = Math.max(0, groups.findIndex((g) => g.name === grpName));
              const st = groupStyleMap.get(grpName) ?? getOriasSeriesStyle(0);
              const isHovered = hoverIndex === idx;
              const isUserAdded = pt.group === 'Bintang Baru';
              const isDimmed = focusedGroup !== null && focusedGroup !== grpName;

              return (
                <g
                  key={pt.id ?? `${pt.x}-${pt.y}-${idx}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIndex(idx)}
                  style={{
                    opacity: isDimmed ? 0.2 : 1,
                    transition: 'opacity 180ms ease',
                  }}
                >
                  {isUserAdded ? (
                    <OriasChartStar
                      cx={cx}
                      cy={cy}
                      radius={isHovered ? 10 : 8.4}
                      fill="#FFD426"
                      haloColor="#FFD426"
                      haloOpacity={isHovered ? 0.45 : 0.32}
                      className="orias-stat-star-pop"
                      style={{ transformOrigin: `${cx}px ${cy}px` }}
                    />
                  ) : (
                    <g>
                      {/* Cast 3D Drop Halo */}
                      <ellipse
                        cx={cx + 1}
                        cy={cy + 6.5}
                        rx={isHovered ? 6 : 4.2}
                        ry={2}
                        fill={st.stroke}
                        fillOpacity={isHovered ? 0.34 : 0.16}
                      />
                      {isHovered && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={14.5}
                          fill={st.fillStart}
                          fillOpacity={0.26}
                          className="orias-chart-node-pulse"
                          style={{ transformOrigin: `${cx}px ${cy}px` }}
                        />
                      )}
                      {/* True 3D Glossy Crystal Sphere */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isHovered ? 7.6 : 6.1}
                        fill={`url(#${uid}-orb-${gIdx})`}
                        stroke="#FFFFFF"
                        strokeWidth={isHovered ? 2.1 : 1.4}
                      />
                      <circle
                        cx={cx - 2}
                        cy={cy - 2}
                        r={isHovered ? 2.2 : 1.7}
                        fill="#FFFFFF"
                        fillOpacity="0.92"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* 60fps Living Constellation Threads + Comet Ray + Star Conjure Shockwave */}
          <OriasChartEnergyFx
            mode="constellation"
            vbWidth={VB_WIDTH}
            vbHeight={vbHeight}
            stars={constellationStars}
            focusPoint={focusPoint}
            ray={regressionRay}
            conjurePoint={conjureBurst}
          />
        </div>

        {/* Magnetic Spring-Gliding Point & Residual Tooltip */}
        {activePoint && (
          <OriasChartTooltip
            xPct={(xFor(activePoint.x) / VB_WIDTH) * 100}
            yPct={Math.max(12, Math.min(72, (yFor(activePoint.y) / vbHeight) * 100))}
            className="min-w-[174px] text-xs space-y-1.5"
          >
            <p className="font-display text-xs font-extrabold text-[#5227CC] pb-1 border-b border-[#E6ECF8]">
              {activePoint.label ?? activePoint.group ?? 'Titik Observasi'}
            </p>
            <div className="flex justify-between gap-3">
              <span className="text-[#585F76]">Koordinat</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                ({activePoint.x}, {activePoint.y})
              </strong>
            </div>
            {showRegression && (
              <div className="flex justify-between gap-3">
                <span className="text-[#585F76]">Residual (e)</span>
                <strong className="font-mono text-[#0A549E] tabular-nums">
                  {(activePoint.y - (reg.intercept + reg.slope * activePoint.x)).toFixed(2)}
                </strong>
              </div>
            )}
          </OriasChartTooltip>
        )}
      </OriasChartStage>
    </div>
  );
}
