import type { OriasTzolkinPalette } from '../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../shared';

export interface TzolkinGradRefs {
  main: string;
  gold: string;
  pearl: string;
  deep: string;
}

export type TzolkinNawalRenderProps = {
  p: OriasTzolkinPalette;
  g: TzolkinGradRefs;
};

/**
 * Tapered Luxury Sunburst Rays behind Nawal medallions & Castle spires
 */
export function TzolkinSunburst({
  cx,
  cy,
  inner = 34,
  outer = 74,
  count = 20,
  colorA,
  colorB = '#FFD426',
  opacity = 0.72,
}: {
  cx: number;
  cy: number;
  inner?: number;
  outer?: number;
  count?: number;
  colorA: string;
  colorB?: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const deg = i * (360 / count);
        const rad = (deg * Math.PI) / 180;
        const spread = (3.2 * Math.PI) / 180;
        const isPrimary = i % 2 === 0;
        const tipR = isPrimary ? outer : inner + (outer - inner) * 0.62;

        if (isPrimary) {
          const x1 = cx + Math.cos(rad - spread) * inner;
          const y1 = cy + Math.sin(rad - spread) * inner;
          const x2 = cx + Math.cos(rad + spread) * inner;
          const y2 = cy + Math.sin(rad + spread) * inner;
          const tipX = cx + Math.cos(rad) * tipR;
          const tipY = cy + Math.sin(rad) * tipR;
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} L ${tipX} ${tipY} L ${x2} ${y2} Z`}
              fill={colorB}
              fillOpacity="0.46"
            />
          );
        }

        return (
          <line
            key={i}
            x1={cx + Math.cos(rad) * inner}
            y1={cy + Math.sin(rad) * inner}
            x2={cx + Math.cos(rad) * tipR}
            y2={cy + Math.sin(rad) * tipR}
            stroke={colorA}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        );
      })}
    </g>
  );
}

/**
 * Ornate 20-Notch Mayan Solar Calendar Astrolabe Bezel Ring (Borderless)
 */
export function MayanAstrolabeRing({
  cx = 100,
  cy = 100,
  r = 76,
  p,
  goldUrl,
}: {
  cx?: number;
  cy?: number;
  r?: number;
  p: OriasTzolkinPalette;
  goldUrl: string;
}) {
  return (
    <g>
      {/* Outer Shimmering Celestial Ring */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        stroke={goldUrl}
        strokeWidth="2.4"
        strokeOpacity="0.92"
        fill="none"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r - 6}
        stroke={p.primary}
        strokeWidth="1.2"
        strokeDasharray="3 5"
        strokeOpacity="0.6"
        fill="none"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r - 12}
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.85"
        fill="none"
      />

      {/* 20 Precision Maya Day-Seal Calendar Notches */}
      {Array.from({ length: 20 }).map((_, idx) => {
        const rad = ((idx * 18 - 90) * Math.PI) / 180;
        const isCardinal = idx % 5 === 0;
        const r1 = r - 4.5;
        const r2 = isCardinal ? r + 5.5 : r + 2.2;
        return (
          <line
            key={idx}
            x1={cx + Math.cos(rad) * r1}
            y1={cy + Math.sin(rad) * r1}
            x2={cx + Math.cos(rad) * r2}
            y2={cy + Math.sin(rad) * r2}
            stroke={isCardinal ? goldUrl : p.primary}
            strokeWidth={isCardinal ? 2.4 : 1.3}
            strokeLinecap="round"
            strokeOpacity={isCardinal ? 0.95 : 0.6}
          />
        );
      })}

      {/* 4 Cardinal Diamond Jewel Finials (East, South, West, North) */}
      {[
        [cx, cy - r - 3],
        [cx + r + 3, cy],
        [cx, cy + r + 3],
        [cx - r - 3, cy],
      ].map(([jx, jy], idx) => (
        <g key={idx}>
          <circle cx={jx} cy={jy} r="6.2" fill="#FFFFFF" stroke={goldUrl} strokeWidth="1.6" />
          <Star4 cx={jx} cy={jy} r={4.5} fill={idx % 2 === 0 ? p.spark : p.primary} stroke={p.deep} strokeWidth={0.65} />
        </g>
      ))}
    </g>
  );
}

/**
 * Faceted Jewel Cabochon Accent
 */
export function TzolkinJewel({
  x,
  y,
  r = 6,
  fill,
  stroke,
}: {
  x: number;
  y: number;
  r?: number;
  fill: string;
  stroke: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r={r} fill={fill} stroke={stroke} strokeWidth="1.4" />
      <ellipse cx={-r * 0.25} cy={-r * 0.28} rx={r * 0.42} ry={r * 0.24} fill="#FFFFFF" fillOpacity="0.72" />
    </g>
  );
}

/**
 * Sweeping Luxury Cosmic Energy Ribbon
 */
export function TzolkinAuroraRibbon({
  d,
  colorA,
  colorB = '#FFFFFF',
  width = 4.2,
  opacity = 0.8,
}: {
  d: string;
  colorA: string;
  colorB?: string;
  width?: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <path d={d} stroke={colorA} strokeWidth={width + 4} strokeOpacity="0.24" strokeLinecap="round" fill="none" />
      <path d={d} stroke={colorA} strokeWidth={width} strokeLinecap="round" fill="none" />
      <path
        d={d}
        stroke={colorB}
        strokeWidth={Math.max(1.4, width * 0.4)}
        strokeDasharray="6 6"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}
