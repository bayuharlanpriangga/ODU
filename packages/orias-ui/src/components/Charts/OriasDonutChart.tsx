import { useId, useMemo, useState } from 'react';
import {
  computeDonutSegments,
  formatChartCompactValue,
  type DonutSliceInput,
} from '../../lib/utils/Charts/base';
import { OriasChartEmpty, OriasChartStage } from './OriasChartPrimitives';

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
 * Computes a point on a tilted 3D perspective ellipse (0° = 12 o'clock, clockwise).
 */
function ellipsePt(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  deg: number
): { x: number; y: number } {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: cx + rx * Math.cos(rad),
    y: cy + ry * Math.sin(rad),
  };
}

/**
 * Top tilted 3D elliptical crystal face for an arc sector.
 */
function build3DTorusTopPath(
  cx: number,
  cy: number,
  outerRx: number,
  outerRy: number,
  innerRx: number,
  innerRy: number,
  startDeg: number,
  endDeg: number
): string {
  const span = Math.max(0.6, Math.min(359.5, endDeg - startDeg));
  const largeArc = span > 180 ? 1 : 0;
  const o0 = ellipsePt(cx, cy, outerRx, outerRy, startDeg);
  const o1 = ellipsePt(cx, cy, outerRx, outerRy, startDeg + span);
  const i1 = ellipsePt(cx, cy, innerRx, innerRy, startDeg + span);
  const i0 = ellipsePt(cx, cy, innerRx, innerRy, startDeg);

  return [
    `M ${o0.x.toFixed(2)} ${o0.y.toFixed(2)}`,
    `A ${outerRx.toFixed(2)} ${outerRy.toFixed(2)} 0 ${largeArc} 1 ${o1.x.toFixed(2)} ${o1.y.toFixed(2)}`,
    `L ${i1.x.toFixed(2)} ${i1.y.toFixed(2)}`,
    `A ${innerRx.toFixed(2)} ${innerRy.toFixed(2)} 0 ${largeArc} 0 ${i0.x.toFixed(2)} ${i0.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

/**
 * Extruded vertical 3D crystal side-wall along an elliptical arc (used for both
 * outer front walls and visible back inner-hole walls!).
 */
function build3DArcWallPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  depth: number,
  startDeg: number,
  endDeg: number
): string {
  const span = Math.max(0.4, Math.min(359.5, endDeg - startDeg));
  const largeArc = span > 180 ? 1 : 0;
  const t0 = ellipsePt(cx, cy, rx, ry, startDeg);
  const t1 = ellipsePt(cx, cy, rx, ry, startDeg + span);
  const b1 = { x: t1.x, y: t1.y + depth };
  const b0 = { x: t0.x, y: t0.y + depth };

  return [
    `M ${t0.x.toFixed(2)} ${t0.y.toFixed(2)}`,
    `A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 ${largeArc} 1 ${t1.x.toFixed(2)} ${t1.y.toFixed(2)}`,
    `L ${b1.x.toFixed(2)} ${b1.y.toFixed(2)}`,
    `A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 ${largeArc} 0 ${b0.x.toFixed(2)} ${b0.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

/**
 * Intersects an arc `[a, b]` (within 0..360) with a visibility window `[wStart, wEnd]`
 * (where 90..270 is the front half of the 3D ellipse, and 270..360 ∪ 0..90 is the back half).
 */
function clipArcInterval(
  startDeg: number,
  endDeg: number,
  wStart: number,
  wEnd: number
): [number, number] | null {
  const lo = Math.max(startDeg, wStart);
  const hi = Math.min(endDeg, wEnd);
  return hi - lo > 0.5 ? [lo, hi] : null;
}

/**
 * OriasDonutChart — True 3D Extruded Tilted Crystal Torus Ring Chart (Full-HD+++)
 * - Genuine 3D perspective ring with physical extruded vertical crystal walls (outer front wall
 *   + visible inner-hole wall + sunlit beveled top crystal faces)
 * - Active slice physically LEVITATES upward in Z-height (-10px) AND pops radially outward
 * - Floating 3D Porcelain-Crystal Center Medallion + proportional crystal legend breakdown
 */
export function OriasDonutChart({
  slices,
  size = 216,
  thickness = 30,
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

  const safeSize = Math.max(176, size);
  const safeThickness = Math.max(18, Math.min(thickness, safeSize / 4.2));
  const outerRx = (safeSize - 26) / 2;
  const innerRx = Math.max(30, outerRx - safeThickness);
  const tilt = 0.68;
  const outerRy = outerRx * tilt;
  const innerRy = innerRx * tilt;
  const extrudeDepth = Math.round(safeSize * 0.105); // ~22px real 3D wall depth!

  const svgW = safeSize;
  const svgH = Math.round(outerRy * 2 + extrudeDepth + 44);
  const cx = svgW / 2;
  const cy = Math.round(outerRy + 20);

  const { total, segments } = useMemo(
    () => computeDonutSegments(slices, (outerRx + innerRx) / 2, 6),
    [slices, outerRx, innerRx]
  );

  const activeSliceId = hoveredSliceId ?? lockedSliceId;
  const activeSegment = segments.find((s) => s.id === activeSliceId) ?? null;

  const toggleLock = (id: string) => {
    setLockedSliceId((prev) => (prev === id ? null : id));
  };

  if (loading) {
    return (
      <OriasChartStage className={className}>
        <div
          data-testid={testId}
          data-state="loading"
          className="flex flex-col sm:flex-row items-center gap-6 p-1"
        >
          <div
            className="orias-chart-skeleton rounded-full shrink-0"
            style={{ width: safeSize, height: safeSize * 0.78 }}
          />
          <div className="flex-1 w-full space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="orias-chart-skeleton h-8 w-full rounded-[11px]" />
            ))}
          </div>
        </div>
      </OriasChartStage>
    );
  }

  if (total <= 0 || segments.length === 0) {
    return (
      <OriasChartEmpty
        testId={testId}
        title="Distribusi Kosong"
        message={emptyMessage}
        className={className}
      />
    );
  }

  const gapDeg = segments.length > 1 ? 3.2 : 0;

  // Painter's algorithm sort: back slices first (near 0°/360°), front slices last (near 180°)
  const sortedSegments = [...segments].sort((a, b) => {
    const midA = (a.startAngleDeg + a.endAngleDeg) / 2;
    const midB = (b.startAngleDeg + b.endAngleDeg) / 2;
    const depthA = -Math.cos((midA * Math.PI) / 180); // -1 at back (0°), +1 at front (180°)
    const depthB = -Math.cos((midB * Math.PI) / 180);
    return depthA - depthB;
  });

  const medallionW = Math.max(82, innerRx * 1.72);
  const medallionH = Math.max(66, innerRy * 1.78);

  return (
    <OriasChartStage className={className}>
      <div
        data-testid={testId}
        data-state="populated"
        data-active-slice={activeSegment?.id ?? ''}
        className="flex flex-col sm:flex-row items-center gap-6 sm:gap-7"
      >
        {/* True 3D Extruded Tilted Crystal Torus */}
        <div
          className="relative shrink-0 inline-flex items-center justify-center select-none"
          style={{ width: svgW, height: svgH }}
          onMouseLeave={() => setHoveredSliceId(null)}
        >
          <svg
            width={svgW}
            height={svgH}
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={ariaLabel}
            className="orias-chart-donut-spin overflow-visible"
          >
            <defs>
              {segments.map((seg) => (
                <g key={`d-defs-${seg.id}`}>
                  <linearGradient
                    id={`orias-d3-top-${uid}-${seg.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                    <stop offset="18%" stopColor={seg.style.fillStart} />
                    <stop offset="100%" stopColor={seg.style.fillEnd} />
                  </linearGradient>
                  <linearGradient
                    id={`orias-d3-wall-${uid}-${seg.id}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={seg.style.stroke} />
                    <stop offset="100%" stopColor={seg.style.text} stopOpacity="0.92" />
                  </linearGradient>
                  <linearGradient
                    id={`orias-d3-inner-${uid}-${seg.id}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={seg.style.text} stopOpacity="0.88" />
                    <stop offset="100%" stopColor={seg.style.fillEnd} stopOpacity="0.68" />
                  </linearGradient>
                </g>
              ))}
              <radialGradient id={`orias-d3-floor-${uid}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6E42EE" stopOpacity="0.24" />
                <stop offset="68%" stopColor="#49A6F2" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#49A6F2" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ambient 3D Cast Floor Caustic Shadow */}
            <ellipse
              cx={cx}
              cy={cy + extrudeDepth + 12}
              rx={outerRx * 1.04}
              ry={outerRy * 0.96}
              fill={`url(#orias-d3-floor-${uid})`}
            />

            {/* 3D Extruded Crystal Slices (Sorted Back -> Front) */}
            {sortedSegments.map((seg) => {
              const isSelected = activeSegment?.id === seg.id;
              const isDimmed = activeSegment !== null && !isSelected;
              const startA = seg.startAngleDeg + gapDeg / 2;
              const endA = Math.max(startA + 1, seg.endAngleDeg - gapDeg / 2);
              const midRad = (((startA + endA) / 2 - 90) * Math.PI) / 180;

              // Active slice LEVITATES upward (-10px) AND explodes radially outward!
              const radialPop = isSelected ? 7.5 : 0;
              const tx = Math.cos(midRad) * radialPop;
              const ty = Math.sin(midRad) * radialPop * tilt - (isSelected ? 10 : 0);

              // Visible front outer wall spans angles 90°..270°
              const frontOuterArc = clipArcInterval(startA, endA, 90, 270);
              // Visible back inner-hole wall spans angles 0°..90° and 270°..360°
              const backInner1 = clipArcInterval(startA, endA, 0, 90);
              const backInner2 = clipArcInterval(startA, endA, 270, 360);

              const topPath = build3DTorusTopPath(
                cx,
                cy,
                outerRx,
                outerRy,
                innerRx,
                innerRy,
                startA,
                endA
              );
              const glossPath = build3DTorusTopPath(
                cx,
                cy,
                outerRx - 1.5,
                outerRy - 1,
                outerRx - 7.5,
                outerRy - 5,
                startA + 1,
                Math.max(startA + 1.5, endA - 1)
              );

              // End-cap vertical walls (visible when slice explodes or at gap boundaries)
              const oStart = ellipsePt(cx, cy, outerRx, outerRy, startA);
              const iStart = ellipsePt(cx, cy, innerRx, innerRy, startA);
              const oEnd = ellipsePt(cx, cy, outerRx, outerRy, endA);
              const iEnd = ellipsePt(cx, cy, innerRx, innerRy, endA);

              return (
                <g
                  key={seg.id}
                  className="cursor-pointer"
                  style={{
                    transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`,
                    opacity: isDimmed ? 0.36 : 1,
                    filter: isSelected
                      ? `drop-shadow(0 14px 18px ${seg.style.stroke}52)`
                      : 'drop-shadow(0 4px 8px rgba(82, 39, 204, 0.14))',
                    transition:
                      'transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 200ms ease, filter 220ms ease',
                  }}
                  onMouseEnter={() => setHoveredSliceId(seg.id)}
                  onClick={() => toggleLock(seg.id)}
                >
                  {/* Back Inner-Hole 3D Extruded Crystal Wall */}
                  {backInner1 && (
                    <path
                      d={build3DArcWallPath(cx, cy, innerRx, innerRy, extrudeDepth, backInner1[0], backInner1[1])}
                      fill={`url(#orias-d3-inner-${uid}-${seg.id})`}
                    />
                  )}
                  {backInner2 && (
                    <path
                      d={build3DArcWallPath(cx, cy, innerRx, innerRy, extrudeDepth, backInner2[0], backInner2[1])}
                      fill={`url(#orias-d3-inner-${uid}-${seg.id})`}
                    />
                  )}

                  {/* Cut-Face 3D Side End-Caps */}
                  <polygon
                    points={`${iStart.x},${iStart.y} ${oStart.x},${oStart.y} ${oStart.x},${oStart.y + extrudeDepth} ${iStart.x},${iStart.y + extrudeDepth}`}
                    fill={seg.style.stroke}
                    fillOpacity="0.72"
                  />
                  <polygon
                    points={`${iEnd.x},${iEnd.y} ${oEnd.x},${oEnd.y} ${oEnd.x},${oEnd.y + extrudeDepth} ${iEnd.x},${iEnd.y + extrudeDepth}`}
                    fill={seg.style.stroke}
                    fillOpacity="0.72"
                  />

                  {/* Outer Front 3D Extruded Crystal Wall */}
                  {frontOuterArc && (
                    <path
                      d={build3DArcWallPath(cx, cy, outerRx, outerRy, extrudeDepth, frontOuterArc[0], frontOuterArc[1])}
                      fill={`url(#orias-d3-wall-${uid}-${seg.id})`}
                      stroke="rgba(255,255,255,0.42)"
                      strokeWidth="0.9"
                    />
                  )}

                  {/* Sunlit Beveled Top 3D Crystal Face */}
                  <path
                    d={topPath}
                    fill={`url(#orias-d3-top-${uid}-${seg.id})`}
                    stroke="#FFFFFF"
                    strokeWidth={isSelected ? 1.85 : 1.15}
                    strokeLinejoin="round"
                  />

                  {/* Specular Curved Glass Rim Highlight */}
                  <path
                    d={glossPath}
                    fill="#FFFFFF"
                    fillOpacity={isSelected ? 0.34 : 0.22}
                    className="pointer-events-none"
                  />
                </g>
              );
            })}
          </svg>

          {/* Levitating 3D Porcelain-Crystal Center Medallion */}
          <div
            data-testid={`${testId}-center`}
            style={{
              width: medallionW,
              height: medallionH,
              top: `${cy - medallionH / 2 + 2}px`,
            }}
            className="orias-chart-donut-medallion pointer-events-none absolute flex flex-col items-center justify-center text-center px-3 transition-transform duration-200"
          >
            <span className="text-[10px] font-semibold text-[#646D85] truncate max-w-full">
              {activeSegment ? activeSegment.label : centerLabel}
            </span>
            <span className="mt-0.5 font-mono text-[14px] font-extrabold text-[#1A1429] tabular-nums leading-tight">
              {formatChartCompactValue(activeSegment ? activeSegment.value : total, {
                prefix: valuePrefix,
                suffix: valueSuffix,
              })}
            </span>
            {activeSegment && (
              <span
                className="mt-0.5 font-mono text-[10.5px] font-bold tabular-nums"
                style={{ color: activeSegment.style.text }}
              >
                {activeSegment.percentage.toString().replace('.', ',')}%
              </span>
            )}
          </div>
        </div>

        {/* Interactive Crystal Breakdown Legend Rows with Proportional Meter */}
        {showLegend && (
          <div className="flex-1 w-full min-w-0 space-y-1.5">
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
                  className={`w-full rounded-[13px] px-3 py-2 text-left cursor-pointer transition-all duration-180 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#F3EEFF] via-[#EDF7FF] to-[#FFFBE4] shadow-[0_3px_12px_-6px_rgba(82,39,204,0.28)]'
                      : 'hover:bg-white/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{
                          background: `radial-gradient(circle at 30% 26%, #FFFFFF 0%, ${seg.style.fillStart} 42%, ${seg.style.stroke} 100%)`,
                          boxShadow: `0 2px 6px ${seg.style.stroke}44`,
                        }}
                      />
                      <span className="text-xs font-bold text-[#1A1429] truncate">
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
                      <span
                        className="w-11 text-right text-[11px] font-bold"
                        style={{ color: isSelected ? seg.style.text : '#646D85' }}
                      >
                        {seg.percentage.toString().replace('.', ',')}%
                      </span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#EAEFF8] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(4, Math.min(100, seg.percentage))}%`,
                        background: `linear-gradient(90deg, ${seg.style.fillStart}, ${seg.style.stroke})`,
                        opacity: isSelected ? 1 : 0.78,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </OriasChartStage>
  );
}
