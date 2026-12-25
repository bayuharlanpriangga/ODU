import { useId, useMemo, useState } from 'react';
import {
  computeNiceYScale,
  getOriasSeriesStyle,
  type OriasChartTone,
} from '../../lib/utils/Charts/base';
import { computeBoxPlotSummary } from '../../lib/utils/Charts/stat';
import {
  OriasChartEmpty,
  OriasChartFloorShelf,
  OriasChartStage,
  OriasChartStar,
  OriasChartTelemetryRail,
  OriasChartTooltip,
} from './OriasChartPrimitives';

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
const PAD_TOP = 30;
const PAD_RIGHT = 26;
const PAD_BOTTOM = 46;
const PAD_LEFT = 56;

/**
 * OriasBoxPlotChart — True 3D Sculpted Cylindrical Crystal Capsules & Orbiting Golden Median Ring
 * - Real 3D glass cylinder chambers (elliptical 3D top crown at Q3, 3D crystal base at Q1,
 *   multi-stop cylindrical refraction shading) grounded above a 3D Frosted Crystal Floor Plinth
 * - 3D Golden Median Ring literally wraps AROUND the crystal capsule (back arc + bright front arc!)
 * - Sculpted 3D diamond Mean jewel, pearl whisker caps, and twinkling 4-point Citrine Star outliers
 */
export function OriasBoxPlotChart({
  groups,
  showRawPoints = true,
  showMean = true,
  unit = '',
  height = 312,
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

  const vbHeight = Math.max(250, height);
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
      <OriasChartEmpty
        testId={testId}
        title="Data Kelompok Kosong"
        message="Belum ada kelompok data untuk ditampilkan pada Box Plot."
        className={className}
      />
    );
  }

  const slotW = plotW / summaries.length;
  const boxW = Math.min(72, Math.max(36, slotW * 0.44));
  const capRx = boxW / 2;
  const capRy = Math.max(5.5, Math.min(9.5, boxW * 0.14));

  const activeSummary = hoverIdx !== null ? summaries[hoverIdx] ?? null : null;
  const activeCx = hoverIdx !== null ? PAD_LEFT + slotW * hoverIdx + slotW / 2 : PAD_LEFT;
  const activeY = activeSummary ? yForVal(activeSummary.q3) : PAD_TOP;
  const totalOutliers = summaries.reduce((acc, s) => acc + s.outliers.length, 0);

  return (
    <div data-testid={testId} className={`space-y-3.5 ${className}`}>
      {/* Unified Crystal Legend & Telemetry Rail */}
      <OriasChartTelemetryRail
        items={[
          {
            id: 'groups',
            label: 'Kelompok',
            value: `${summaries.length}`,
            dotColor: '#7C5AF0',
            accentColor: '#5227CC',
          },
          {
            id: 'samples',
            label: 'Observasi',
            value: `${allValues.length}`,
            dotColor: '#49A6F2',
            accentColor: '#0A549E',
          },
          {
            id: 'outliers',
            label: 'Outlier ✦',
            value: `${totalOutliers}`,
            dotColor: '#FFD426',
            accentColor: '#876200',
          },
        ]}
        trailing={
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#585F76]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-1.5 rounded-full bg-gradient-to-r from-[#F5B400] via-[#FFD426] to-[#FFF2A6] shadow-[0_1px_4px_rgba(245,180,0,0.45)]" />
              <span>Cincin Median (Q2)</span>
            </span>
            {showMean && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#FFFFFF] to-[#DCD2FF] border border-[#7C5AF0]" />
                <span>Mean</span>
              </span>
            )}
          </div>
        }
      />

      {/* Main 3D Cylindrical Crystal Capsule Stage */}
      <OriasChartStage onMouseLeave={() => setHoverIdx(null)}>
        <svg
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${VB_WIDTH} ${vbHeight}`}
          className="w-full h-auto overflow-visible select-none"
        >
          <defs>
            {summaries.map((s, idx) => (
              <g key={`bp-defs-${s.id}`}>
                {/* True Cylindrical 3D Glass Shading (Bright Specular Left -> Translucent Core -> Deep Shade Right -> Back Rim Bounce) */}
                <linearGradient id={`${uid}-cyl-${idx}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={s.style.fillStart} stopOpacity="0.92" />
                  <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.88" />
                  <stop offset="46%" stopColor={s.style.fillStart} stopOpacity="0.82" />
                  <stop offset="82%" stopColor={s.style.stroke} stopOpacity="0.92" />
                  <stop offset="100%" stopColor={s.style.fillStart} stopOpacity="0.84" />
                </linearGradient>
                <radialGradient id={`${uid}-cap-${idx}`} cx="38%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="58%" stopColor={s.style.softBg} />
                  <stop offset="100%" stopColor={s.style.fillStart} />
                </radialGradient>
              </g>
            ))}
            <linearGradient id={`${uid}-median-gold`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E5A200" />
              <stop offset="35%" stopColor="#FFF2A6" />
              <stop offset="68%" stopColor="#FFD426" />
              <stop offset="100%" stopColor="#E5A200" />
            </linearGradient>
            <linearGradient id={`${uid}-spotlight`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#93D2FF" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines */}
          {yScale.ticks.map((tick) => {
            const y = yForVal(tick);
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

          {/* Smooth Gliding Hover Spotlight Beam */}
          {hoverIdx !== null && (
            <g
              className="orias-chart-crosshair-glide pointer-events-none"
              style={{ transform: `translateX(${PAD_LEFT + slotW * hoverIdx}px)` }}
            >
              <rect
                x={slotW * 0.1}
                y={PAD_TOP - 4}
                width={slotW * 0.8}
                height={plotH + 4}
                rx="16"
                fill={`url(#${uid}-spotlight)`}
              />
            </g>
          )}

          {/* 3D Cylindrical Crystal Capsules */}
          {summaries.map((s, idx) => {
            const cx = PAD_LEFT + slotW * idx + slotW / 2;
            const yQ1 = yForVal(s.q1);
            const yQ3 = yForVal(s.q3);
            const yMed = yForVal(s.median);
            const yMean = yForVal(s.mean);
            const yLow = yForVal(s.whiskerLow);
            const yHigh = yForVal(s.whiskerHigh);
            const boxH = Math.max(12, yQ1 - yQ3);
            const isHovered = hoverIdx === idx;
            const isDimmed = hoverIdx !== null && !isHovered;

            // 3D Orbiting Golden Median Ring radii (slightly wider than cylinder!)
            const ringRx = capRx + 6.5;
            const ringRy = capRy + 2;

            return (
              <g
                key={s.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
                style={{
                  opacity: isDimmed ? 0.46 : 1,
                  transition: 'opacity 180ms ease',
                }}
              >
                {/* Cast Floor Reflection Shadow on Crystal Plinth */}
                <ellipse
                  cx={cx}
                  cy={baselineY}
                  rx={capRx * 0.92}
                  ry={3.8}
                  fill={s.style.stroke}
                  fillOpacity={isHovered ? 0.28 : 0.14}
                />

                {/* Jittered Starlight Raw Observation Pearls */}
                {showRawPoints &&
                  s.values.map((val, ptIdx) => {
                    const jitter =
                      (((ptIdx * 37) % 11) / 10 - 0.5) * (boxW * 0.96);
                    const py = yForVal(val);
                    const isOutlier = s.outliers.includes(val);
                    if (isOutlier) return null;
                    return (
                      <circle
                        key={`pt-${ptIdx}`}
                        cx={cx + jitter}
                        cy={py}
                        r={isHovered ? 3.5 : 2.7}
                        fill={s.style.stroke}
                        fillOpacity={isHovered ? 0.64 : 0.34}
                        stroke="#FFFFFF"
                        strokeWidth="1"
                      />
                    );
                  })}

                {/* Glowing Vertical Energy Whisker Beams */}
                <line
                  x1={cx}
                  y1={yHigh}
                  x2={cx}
                  y2={yQ3}
                  stroke={s.style.fillStart}
                  strokeWidth="5"
                  strokeOpacity="0.22"
                  strokeLinecap="round"
                />
                <line
                  x1={cx}
                  y1={yHigh}
                  x2={cx}
                  y2={yQ3}
                  stroke={s.style.stroke}
                  strokeWidth="2.1"
                  strokeDasharray="4 3"
                />
                <line
                  x1={cx}
                  y1={yQ1}
                  x2={cx}
                  y2={yLow}
                  stroke={s.style.fillStart}
                  strokeWidth="5"
                  strokeOpacity="0.22"
                  strokeLinecap="round"
                />
                <line
                  x1={cx}
                  y1={yQ1}
                  x2={cx}
                  y2={yLow}
                  stroke={s.style.stroke}
                  strokeWidth="2.1"
                  strokeDasharray="4 3"
                />

                {/* 3D Elliptical Whisker Discs & Pearl Nodes */}
                <ellipse
                  cx={cx}
                  cy={yHigh}
                  rx={capRx * 0.56}
                  ry={3.2}
                  fill="#FFFFFF"
                  stroke={s.style.stroke}
                  strokeWidth="1.8"
                />
                <ellipse
                  cx={cx}
                  cy={yLow}
                  rx={capRx * 0.56}
                  ry={3.2}
                  fill="#FFFFFF"
                  stroke={s.style.stroke}
                  strokeWidth="1.8"
                />

                {/* 3D Cylindrical Crystal Quartile Capsule */}
                <g
                  className="orias-stat-bar-rise"
                  style={{
                    transformOrigin: `${cx}px ${yMed}px`,
                    animationDelay: `${idx * 65}ms`,
                  }}
                >
                  <g
                    style={{
                      transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                      filter: isHovered
                        ? `drop-shadow(0 14px 20px ${s.style.stroke}48)`
                        : 'drop-shadow(0 6px 12px rgba(82, 39, 204, 0.16))',
                      transition:
                        'transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 200ms ease',
                    }}
                  >
                    {/* Back Half of Orbiting 3D Golden Median Ring (Behind Glass!) */}
                    <path
                      d={`M ${(cx - ringRx).toFixed(2)} ${yMed.toFixed(2)} A ${ringRx.toFixed(2)} ${ringRy.toFixed(2)} 0 0 1 ${(cx + ringRx).toFixed(2)} ${yMed.toFixed(2)}`}
                      fill="none"
                      stroke="#E5A200"
                      strokeWidth="3.2"
                      strokeOpacity="0.58"
                    />

                    {/* Cylindrical Crystal Capsule Body (Smooth Bottom Arc -> Vertical Walls -> Top) */}
                    <path
                      d={`M ${(cx - capRx).toFixed(2)} ${yQ3.toFixed(2)} L ${(cx - capRx).toFixed(2)} ${yQ1.toFixed(2)} A ${capRx.toFixed(2)} ${capRy.toFixed(2)} 0 0 0 ${(cx + capRx).toFixed(2)} ${yQ1.toFixed(2)} L ${(cx + capRx).toFixed(2)} ${yQ3.toFixed(2)} Z`}
                      fill={`url(#${uid}-cyl-${idx})`}
                      stroke={isHovered ? '#FFFFFF' : 'rgba(255,255,255,0.68)'}
                      strokeWidth={isHovered ? '1.6' : '1.15'}
                    />

                    {/* Vertical Glossy Glass Specular Highlight Column */}
                    <rect
                      x={cx - capRx * 0.64}
                      y={yQ3 + capRy * 0.5}
                      width={Math.max(4, capRx * 0.28)}
                      height={Math.max(4, boxH - capRy * 0.5)}
                      rx="4"
                      fill="#FFFFFF"
                      fillOpacity="0.45"
                    />

                    {/* Sunlit 3D Elliptical Crystal Crown Cap at Q3 */}
                    <ellipse
                      cx={cx}
                      cy={yQ3}
                      rx={capRx}
                      ry={capRy}
                      fill={`url(#${uid}-cap-${idx})`}
                      stroke="#FFFFFF"
                      strokeWidth={isHovered ? '1.8' : '1.3'}
                    />

                    {/* Sculpted 3D Diamond Mean Jewel Floating Inside Capsule */}
                    {showMean && (
                      <g
                        style={{
                          filter: 'drop-shadow(0 3px 6px rgba(82, 39, 204, 0.36))',
                        }}
                      >
                        <path
                          d={`M ${cx} ${yMean - 7} L ${cx + 7} ${yMean} L ${cx} ${yMean + 7} L ${cx - 7} ${yMean} Z`}
                          fill="#FFFFFF"
                          stroke={s.style.stroke}
                          strokeWidth="1.9"
                          strokeLinejoin="round"
                        />
                        <path
                          d={`M ${cx} ${yMean - 3.6} L ${cx + 3.6} ${yMean} L ${cx} ${yMean + 3.6} L ${cx - 3.6} ${yMean} Z`}
                          fill={s.style.fillStart}
                          opacity="0.52"
                        />
                      </g>
                    )}

                    {/* Front Half of Orbiting 3D Golden Median Ring (Wraps In Front of Crystal!) */}
                    <path
                      d={`M ${(cx - ringRx).toFixed(2)} ${yMed.toFixed(2)} A ${ringRx.toFixed(2)} ${ringRy.toFixed(2)} 0 0 0 ${(cx + ringRx).toFixed(2)} ${yMed.toFixed(2)}`}
                      fill="none"
                      stroke="#FFD426"
                      strokeWidth="8.5"
                      strokeLinecap="round"
                      strokeOpacity="0.28"
                    />
                    <path
                      d={`M ${(cx - ringRx).toFixed(2)} ${yMed.toFixed(2)} A ${ringRx.toFixed(2)} ${ringRy.toFixed(2)} 0 0 0 ${(cx + ringRx).toFixed(2)} ${yMed.toFixed(2)}`}
                      fill="none"
                      stroke={`url(#${uid}-median-gold)`}
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${(cx - ringRx + 3).toFixed(2)} ${(yMed + 0.3).toFixed(2)} A ${(ringRx - 3).toFixed(2)} ${(ringRy - 1).toFixed(2)} 0 0 0 ${(cx + ringRx - 3).toFixed(2)} ${(yMed + 0.3).toFixed(2)}`}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeOpacity="0.86"
                    />
                  </g>
                </g>

                {/* Twinkling Rogue Outlier 4-Point Citrine Stars */}
                {s.outliers.map((outVal, outIdx) => {
                  const oy = yForVal(outVal);
                  const ox = cx + (outIdx % 2 === 0 ? 0 : outIdx % 4 === 1 ? 10 : -10);
                  return (
                    <OriasChartStar
                      key={`out-${outIdx}`}
                      cx={ox}
                      cy={oy}
                      radius={8}
                      fill="#FFD426"
                      haloColor="#FFD426"
                      haloOpacity={0.38}
                      className="orias-stat-outlier-pulse"
                      style={{ transformOrigin: `${ox}px ${oy}px` }}
                    />
                  );
                })}

                {/* Group X-Axis Label */}
                <text
                  x={cx}
                  y={baselineY + 23}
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

        {/* Magnetic Spring-Gliding Quartile Summary Tooltip */}
        {activeSummary && (
          <OriasChartTooltip
            xPct={(activeCx / VB_WIDTH) * 100}
            yPct={Math.max(12, Math.min(62, (activeY / vbHeight) * 100))}
            className="min-w-[192px] text-xs space-y-1.5"
          >
            <p className="font-display text-xs font-extrabold text-[#5227CC] pb-1 border-b border-[#E6ECF8]">
              {activeSummary.label} (n={activeSummary.count})
            </p>
            <div className="flex justify-between gap-3">
              <span className="text-[#585F76]">Median / Mean</span>
              <strong className="font-mono text-[#1A1429] tabular-nums">
                {activeSummary.median} / {activeSummary.mean}{unit}
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#585F76]">Q1 – Q3 (IQR)</span>
              <strong className="font-mono text-[#0A549E] tabular-nums">
                {activeSummary.q1}–{activeSummary.q3} ({activeSummary.iqr})
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#585F76]">Outlier ✦</span>
              <strong className="font-mono text-[#876200] tabular-nums">
                {activeSummary.outliers.length > 0
                  ? activeSummary.outliers.join(', ')
                  : 'Tidak ada'}
              </strong>
            </div>
          </OriasChartTooltip>
        )}
      </OriasChartStage>
    </div>
  );
}
