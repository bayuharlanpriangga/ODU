import {
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { OriasEmptyState } from '../Notifications/Empty/OriasEmptyState';

export interface OriasChartStageProps {
  children: ReactNode;
  className?: string;
  compact?: boolean;
  onMouseLeave?: () => void;
}

/**
 * OriasChartStage — Full-HD+++ 3D Sculpted Crystal Observatory Stage.
 * Translucent porcelain-crystal surface with soft tri-color Orias prism rim,
 * inner top glass specular bevel, and live cursor optical sheen.
 */
export function OriasChartStage({
  children,
  className = '',
  compact = false,
  onMouseLeave,
}: OriasChartStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onMouseLeave={onMouseLeave}
      className={`orias-chart-stage relative w-full select-none ${
        compact ? 'p-2.5 sm:p-3' : 'p-3.5 sm:p-4.5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export interface OriasChartTooltipProps {
  /** Horizontal anchor in % (0..100) relative to stage */
  xPct: number;
  /** Vertical anchor in % (0..100) relative to stage */
  yPct: number;
  /** Optional override for testId */
  testId?: string;
  children: ReactNode;
  className?: string;
}

/**
 * OriasChartTooltip — Magnetic Spring-Gliding 3D Crystal Lens Tooltip.
 * Glides fluidly to follow the hovered column, bin, star, or tile and flips
 * quadrants automatically so it never clips off the observatory stage.
 */
export function OriasChartTooltip({
  xPct,
  yPct,
  testId,
  children,
  className = '',
}: OriasChartTooltipProps) {
  const safeX = Math.max(4, Math.min(96, xPct));
  const safeY = Math.max(6, Math.min(90, yPct));
  const flipLeft = safeX >= 54;
  const shiftUp = safeY >= 64;

  const translateX = flipLeft ? 'calc(-100% - 16px)' : '16px';
  const translateY = shiftUp ? 'calc(-100% + 12px)' : '-14px';

  return (
    <div
      role="status"
      data-testid={testId}
      className={`orias-chart-tooltip orias-chart-tooltip-glide pointer-events-none absolute z-30 min-w-[172px] px-3.5 py-2.5 ${className}`}
      style={{
        left: `${safeX.toFixed(2)}%`,
        top: `${safeY.toFixed(2)}%`,
        transform: `translate3d(${translateX}, ${translateY}, 0)`,
      }}
    >
      {children}
    </div>
  );
}

export interface OriasTelemetryItem {
  id: string;
  label: string;
  value: string;
  dotColor?: string;
  accentColor?: string;
}

/**
 * OriasChartTelemetryRail — Unified 3D Crystal Glass Telemetry Rail.
 * Replaces scattered flat AI pill badges with one cohesive sculpted prism rail
 * separated by delicate silver hairlines and crisp tabular numerals.
 */
export function OriasChartTelemetryRail({
  items,
  trailing,
  className = '',
}: {
  items: readonly OriasTelemetryItem[];
  trailing?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-2.5 ${className}`}>
      <div className="orias-chart-telemetry-rail inline-flex flex-wrap items-center divide-x divide-[#E3E9F5]">
        {items.map((item) => (
          <div
            key={item.id}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 first:pl-3.5 last:pr-3.5"
          >
            {item.dotColor && (
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  backgroundColor: item.dotColor,
                  boxShadow: `0 0 8px ${item.dotColor}80`,
                }}
              />
            )}
            <span className="text-[11px] font-semibold text-[#646D85]">
              {item.label}
            </span>
            <span
              className="font-mono text-[11.5px] font-bold tabular-nums"
              style={{ color: item.accentColor ?? '#1A1429' }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
      {trailing && <div className="flex flex-wrap items-center gap-3">{trailing}</div>}
    </div>
  );
}

/**
 * OriasChartEmpty — Unified Compact 3D Crystal Snowglobe Empty State for all Charts.
 */
export function OriasChartEmpty({
  title,
  message,
  className = '',
  testId,
}: {
  title: string;
  message: string;
  className?: string;
  testId?: string;
}) {
  return (
    <div
      data-testid={testId}
      data-state="empty"
      className={`orias-chart-stage rounded-[22px] ${className}`}
    >
      <OriasEmptyState
        illustration="empty"
        size="sm"
        frameless
        title={title}
        description={message}
      />
    </div>
  );
}

/**
 * OriasChartStar — Zero-Black-Stroke Sculpted 4-Point Luminous Orias Crystal Star.
 */
export function OriasChartStar({
  cx,
  cy,
  radius = 7,
  fill = '#FFD426',
  haloColor = '#FFD426',
  haloOpacity = 0.28,
  className = '',
  style,
}: {
  cx: number;
  cy: number;
  radius?: number;
  fill?: string;
  haloColor?: string;
  haloOpacity?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const inner = radius * 0.31;
  const d = [
    `M ${cx} ${cy - radius}`,
    `L ${cx + inner} ${cy - inner}`,
    `L ${cx + radius} ${cy}`,
    `L ${cx + inner} ${cy + inner}`,
    `L ${cx} ${cy + radius}`,
    `L ${cx - inner} ${cy + inner}`,
    `L ${cx - radius} ${cy}`,
    `L ${cx - inner} ${cy - inner}`,
    'Z',
  ].join(' ');

  return (
    <g className={className} style={style}>
      <circle cx={cx} cy={cy} r={radius * 1.45} fill={haloColor} fillOpacity={haloOpacity} />
      <path d={d} fill={fill} stroke="#FFFFFF" strokeWidth="1.15" strokeLinejoin="round" />
      <circle cx={cx - radius * 0.14} cy={cy - radius * 0.14} r={Math.max(1.1, radius * 0.18)} fill="#FFFFFF" fillOpacity="0.92" />
    </g>
  );
}

/**
 * OriasChartGemDot — Sculpted 3D Crystal Pearl Vertex/Scatter Node (Zero Harsh Black Rim).
 */
export function OriasChartGemDot({
  cx,
  cy,
  r = 5,
  color,
  highlight = '#FFFFFF',
  active = false,
}: {
  cx: number;
  cy: number;
  r?: number;
  color: string;
  highlight?: string;
  active?: boolean;
}) {
  return (
    <g>
      {active && (
        <circle
          cx={cx}
          cy={cy}
          r={r * 2.35}
          fill={color}
          fillOpacity={0.22}
          className="orias-chart-node-pulse"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      )}
      <circle
        cx={cx}
        cy={cy}
        r={active ? r * 1.45 : r * 1.2}
        fill={color}
        fillOpacity={active ? 0.24 : 0.14}
      />
      <circle
        cx={cx}
        cy={cy}
        r={active ? r * 1.15 : r}
        fill={color}
        stroke="#FFFFFF"
        strokeWidth={active ? 2.2 : 1.75}
      />
      <circle
        cx={cx - r * 0.3}
        cy={cy - r * 0.3}
        r={Math.max(1.1, r * 0.32)}
        fill={highlight}
        fillOpacity={0.92}
      />
    </g>
  );
}

/**
 * OriasChartFloorShelf — 3D Perspective Frosted Crystal Plinth along the chart baseline.
 * Grounds 3D monolith bars, ribbons, and capsules physically in space.
 */
export function OriasChartFloorShelf({
  x,
  width,
  baselineY,
  depthX = 11,
  depthY = 8,
  uid,
}: {
  x: number;
  width: number;
  baselineY: number;
  depthX?: number;
  depthY?: number;
  uid: string;
}) {
  const x0 = x - 4;
  const x1 = x + width + 4;
  const backY = baselineY - depthY;
  const frontThickness = 4.5;

  return (
    <g aria-hidden="true" className="pointer-events-none">
      <defs>
        <linearGradient id={`${uid}-shelf-top`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#EFEAFE" stopOpacity="0.88" />
          <stop offset="52%" stopColor="#E6F4FF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFF8D8" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={`${uid}-shelf-lip`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.45" />
          <stop offset="52%" stopColor="#49A6F2" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFD426" stopOpacity="0.52" />
        </linearGradient>
      </defs>
      {/* Top 3D Perspective Frosted Glass Deck */}
      <polygon
        points={`${x0},${baselineY} ${x0 + depthX},${backY} ${x1 + depthX},${backY} ${x1},${baselineY}`}
        fill={`url(#${uid}-shelf-top)`}
        stroke="rgba(255, 255, 255, 0.9)"
        strokeWidth="1"
      />
      {/* Front 3D Prism Thickness Lip */}
      <polygon
        points={`${x0},${baselineY} ${x1},${baselineY} ${x1},${baselineY + frontThickness} ${x0},${baselineY + frontThickness}`}
        fill={`url(#${uid}-shelf-lip)`}
      />
      {/* Crisp Front Specular Edge */}
      <line
        x1={x0}
        y1={baselineY + 0.6}
        x2={x1}
        y2={baselineY + 0.6}
        stroke="#FFFFFF"
        strokeWidth="1.25"
        strokeOpacity="0.92"
      />
    </g>
  );
}

/**
 * OriasChartCrystalPrism3D — True 3-Face 3D Isometric Extruded Crystal Monolith Bar.
 * Renders:
 * 1) Sunlit angled 3D top parallelogram crystal roof cap
 * 2) Deeper shaded right 3D extruded side wall
 * 3) Translucent front crystal pane with internal diagonal glass refraction streak & rim
 */
export function OriasChartCrystalPrism3D({
  x,
  y,
  width,
  height,
  depthX = 9,
  depthY = 6,
  frontFill,
  sideFill,
  topFill,
  glowColor,
  active = false,
  showTopCap = true,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  depthX?: number;
  depthY?: number;
  frontFill: string;
  sideFill: string;
  topFill: string;
  glowColor: string;
  active?: boolean;
  showTopCap?: boolean;
}) {
  if (height <= 0.5 || width <= 1) return null;

  const bottom = y + height;
  const xR = x + width;
  const dx = Math.min(depthX, width * 0.42);
  const dy = Math.min(depthY, dx * 0.72);

  return (
    <g
      style={
        active
          ? { filter: `drop-shadow(0 10px 18px ${glowColor}55)` }
          : { filter: `drop-shadow(0 4px 8px ${glowColor}1E)` }
      }
    >
      {/* 1) Right 3D Extruded Side Wall */}
      <polygon
        points={`${xR},${y} ${xR + dx},${y - dy} ${xR + dx},${bottom - dy} ${xR},${bottom}`}
        fill={sideFill}
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />

      {/* 2) Sunlit 3D Isometric Top Crystal Roof Cap */}
      {showTopCap && (
        <polygon
          points={`${x},${y} ${x + dx},${y - dy} ${xR + dx},${y - dy} ${xR},${y}`}
          fill={topFill}
          stroke="#FFFFFF"
          strokeWidth={active ? '1.35' : '0.95'}
          strokeLinejoin="round"
        />
      )}

      {/* 3) Front Translucent Sculpted Crystal Pane */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="1.5"
        fill={frontFill}
        stroke={active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.58)'}
        strokeWidth={active ? '1.35' : '0.85'}
      />

      {/* Internal Diagonal Glass Refraction Facet */}
      {height >= 14 && (
        <polygon
          points={`${x + 1.5},${y + 1.5} ${x + width * 0.55},${y + 1.5} ${x + 1.5},${y + Math.min(height - 2, width * 1.45)}`}
          fill="#FFFFFF"
          fillOpacity={active ? 0.36 : 0.24}
        />
      )}

      {/* Crisp Left Vertical Glass Specular Strip */}
      {height >= 10 && (
        <line
          x1={x + 2.4}
          y1={y + 3}
          x2={x + 2.4}
          y2={bottom - 3}
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity={active ? 0.72 : 0.44}
        />
      )}

      {/* Radiant Top Edge Highlight */}
      <line
        x1={x + 1}
        y1={y + 0.8}
        x2={xR - 1}
        y2={y + 0.8}
        stroke="#FFFFFF"
        strokeWidth={active ? '2' : '1.4'}
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
    </g>
  );
}

