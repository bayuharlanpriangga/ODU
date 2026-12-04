import { useId } from 'react';
import { Star4 } from '../shared';

/**
 * Generates an SVG-safe unique ID prefix per Tarot card instance so multiple cards
 * (and card modal previews) never collide on gradient/filter IDs.
 */
export function useTarotUid(prefix: string): string {
  const raw = useId().replace(/:/g, '');
  return `${prefix}-${raw}`;
}

/**
 * Blazing multi-layered roaring magical flame with glowing ember halo & spark droplets
 */
export function BlazingFlame({
  x,
  y,
  scale = 1,
  rotate = 0,
  hue = 'fire',
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  hue?: 'fire' | 'arcane' | 'solar';
}) {
  const aura =
    hue === 'arcane' ? '#93D2FF' : hue === 'solar' ? '#FFE678' : '#FFB81C';
  const outer =
    hue === 'arcane' ? '#7C5AF0' : hue === 'solar' ? '#FF7A2F' : '#FF4D1A';
  const mid =
    hue === 'arcane' ? '#49A6F2' : hue === 'solar' ? '#FFD426' : '#FF9E2C';
  const inner = hue === 'arcane' ? '#93D2FF' : '#FFE678';
  const core = '#FFFDF5';
  const stroke = hue === 'arcane' ? '#3B1899' : '#9A3412';

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Radiant Flame Halo */}
      <circle cx="0" cy="-2" r="22" fill={aura} fillOpacity="0.26" />
      {/* Dancing Side Flame Wisps */}
      <path
        d="M -9 9 C -18 1 -16 -10 -10 -15 C -11 -7 -7 -3 -4 4 Z"
        fill={mid}
        fillOpacity="0.88"
      />
      <path
        d="M 9 9 C 18 1 16 -10 10 -15 C 11 -7 7 -3 4 4 Z"
        fill={mid}
        fillOpacity="0.88"
      />
      {/* Main Blazing Tongue */}
      <path
        d="M 0 -30 C 12 -17 18 -4 12 9 C 9 16 4.5 18 0 18 C -4.5 18 -9.5 15 -12.5 9 C -18 -3 -10 -17 0 -30 Z"
        fill={outer}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M 0 -22 C 8 -12 11.5 -2 8 8 C 6 13 2.5 15 0 15 C -3 15 -6.5 12 -8 7 C -10.5 -2 -6 -12 0 -22 Z"
        fill={mid}
      />
      <path
        d="M 0 -15 C 5 -8 6.5 0 4.5 8 C 3 11.5 1.5 12.5 0 12.5 C -2 12.5 -4 10.5 -4.8 7.5 C -6 0 -3 -7 0 -15 Z"
        fill={inner}
      />
      <path
        d="M 0 -9 C 2.6 -4 3.4 2 2 7 C 1.3 9.5 0.6 10.5 0 10.5 C -1 10.5 -2 8.5 -2.4 6 C -3 2 -1.4 -4 0 -9 Z"
        fill={core}
      />
      {/* Rising Ember Sparks */}
      <circle cx="-11" cy="-21" r="1.9" fill={inner} />
      <circle cx="12" cy="-19" r="1.7" fill={core} />
      <circle cx="1" cy="-35" r="2.1" fill={core} />
    </g>
  );
}

/**
 * Radiant starburst halo beams (alternating tapered flares + crisp sunbeams)
 */
export function CelestialRays({
  cx,
  cy,
  inner = 22,
  outer = 44,
  count = 12,
  colorA = '#FFD426',
  colorB = '#FF8A2B',
  width = 2.2,
  opacity = 0.85,
}: {
  cx: number;
  cy: number;
  inner?: number;
  outer?: number;
  count?: number;
  colorA?: string;
  colorB?: string;
  width?: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const angleDeg = i * (360 / count);
        const rad = (angleDeg * Math.PI) / 180;
        const spread = (3.4 * Math.PI) / 180;
        const isMajor = i % 2 === 0;
        const r2 = isMajor ? outer : inner + (outer - inner) * 0.68;

        if (isMajor) {
          const x1 = cx + Math.cos(rad - spread) * inner;
          const y1 = cy + Math.sin(rad - spread) * inner;
          const x2 = cx + Math.cos(rad + spread) * inner;
          const y2 = cy + Math.sin(rad + spread) * inner;
          const tipX = cx + Math.cos(rad) * r2;
          const tipY = cy + Math.sin(rad) * r2;
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} L ${tipX} ${tipY} L ${x2} ${y2} Z`}
              fill={colorA}
              fillOpacity="0.58"
            />
          );
        }

        return (
          <line
            key={i}
            x1={cx + Math.cos(rad) * inner}
            y1={cy + Math.sin(rad) * inner}
            x2={cx + Math.cos(rad) * r2}
            y2={cy + Math.sin(rad) * r2}
            stroke={colorB}
            strokeWidth={width * 0.78}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

/**
 * Glowing Sacred Astrolabe Ring with cardinal diamond ticks
 */
export function ArcaneHaloRing({
  cx,
  cy,
  r = 46,
  color = '#FFD426',
  accent = '#7C5AF0',
  opacity = 0.75,
}: {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
  accent?: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <circle cx={cx} cy={cy} r={r} stroke={color} strokeWidth="1.6" strokeOpacity="0.85" fill="none" />
      <circle
        cx={cx}
        cy={cy}
        r={r - 6}
        stroke={accent}
        strokeWidth="1.2"
        strokeDasharray="4 4"
        strokeOpacity="0.78"
        fill="none"
      />
      <Star4 cx={cx} cy={cy - r} r={4.2} fill={color} stroke={accent} strokeWidth={0.7} />
      <Star4 cx={cx + r} cy={cy} r={3.8} fill="#FFFFFF" stroke={accent} strokeWidth={0.7} />
      <Star4 cx={cx} cy={cy + r} r={4.2} fill={color} stroke={accent} strokeWidth={0.7} />
      <Star4 cx={cx - r} cy={cy} r={3.8} fill="#FFFFFF" stroke={accent} strokeWidth={0.7} />
    </g>
  );
}

/**
 * Luminous Sweeping Magic Energy Ribbon for dynamic spell motion
 */
export function MagicSwirlRibbon({
  d,
  colorA = '#FFD426',
  colorB = '#93D2FF',
  width = 5,
  opacity = 0.8,
}: {
  d: string;
  colorA?: string;
  colorB?: string;
  width?: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <path d={d} stroke={colorA} strokeWidth={width + 3} strokeOpacity="0.28" strokeLinecap="round" fill="none" />
      <path d={d} stroke={colorA} strokeWidth={width} strokeLinecap="round" fill="none" />
      <path
        d={d}
        stroke={colorB}
        strokeWidth={Math.max(1.4, width * 0.42)}
        strokeDasharray="6 6"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/**
 * Faceted Sparkling Magic Gem Prism
 */
export function GemPrism({
  x,
  y,
  scale = 1,
  color = '#49A6F2',
  highlight = '#E5F4FF',
  stroke = '#3B1899',
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
  highlight?: string;
  stroke?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <polygon
        points="0,-13 9,0 0,13 -9,0"
        fill={color}
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <polygon points="0,-13 0,13 -9,0" fill={highlight} fillOpacity="0.65" />
      <polygon points="0,-13 4,-2 0,4 -4,-2" fill="#FFFFFF" fillOpacity="0.72" />
    </g>
  );
}

/**
 * Playful puffed celestial cloud with radiant pearl highlight & soft underside rim
 */
export function MagicCloud({
  x,
  y,
  scale = 1,
  fill = '#FFFFFF',
  stroke = '#49A6F2',
  tint = '#DCEEFF',
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  stroke?: string;
  tint?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M -32 10 H 32 C 39 10 44 5 44 -1 C 44 -7 39 -12 32 -12 C 29 -21 20 -26 10 -24 C 4 -29 -6 -29 -12 -23 C -20 -24 -28 -18 -29 -10 C -35 -9 -39 -4 -38 2 C -38 7 -35 10 -32 10 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M -29 7 H 29 C 34 7 38 4 38 1 C 32 4 20 5 0 5 C -20 5 -30 3 -34 1 C -34 5 -32 7 -29 7 Z"
        fill={tint}
      />
      <path
        d="M -18 -14 C -12 -20 -2 -22 6 -19"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.78"
        fill="none"
      />
    </g>
  );
}

/**
 * Layered glowing crystal cluster
 */
export function CrystalCluster({
  x,
  y,
  scale = 1,
  primary = '#93D2FF',
  highlight = '#FFFFFF',
  shadow = '#5227CC',
}: {
  x: number;
  y: number;
  scale?: number;
  primary?: string;
  highlight?: string;
  shadow?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="-10" r="20" fill={primary} fillOpacity="0.22" />
      <path d="M -16 8 L -11 -14 L -3 -10 L -1 8 Z" fill={primary} stroke={shadow} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M 16 8 L 12 -11 L 3 -8 L 1 8 Z" fill={primary} stroke={shadow} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M -7 10 L -5 -22 L 0 -28 L 5 -22 L 7 10 Z" fill={highlight} stroke={shadow} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M 0 -28 L 5 -22 L 7 10 L 0 10 Z" fill={primary} fillOpacity="0.65" />
      <Star4 cx={0} cy={-31} r={4.6} fill="#FFD426" stroke={shadow} strokeWidth={0.7} />
    </g>
  );
}

/**
 * Blazing ember / stardust accents scattered around focal scenes
 */
export function SparkleField({
  points,
  color = '#FFD426',
  stroke = '#5227CC',
}: {
  points: readonly [number, number, number?][];
  color?: string;
  stroke?: string;
}) {
  return (
    <g>
      {points.map(([px, py, r], idx) => (
        <g key={idx}>
          <circle cx={px} cy={py} r={(r ?? 4.5) * 1.4} fill={color} fillOpacity="0.24" />
          <Star4
            cx={px}
            cy={py}
            r={r ?? 4.5}
            fill={idx % 2 === 0 ? color : '#FFFFFF'}
            stroke={stroke}
            strokeWidth={0.75}
          />
        </g>
      ))}
    </g>
  );
}

/**
 * Shimmering water wave bands for Cups & ocean scenes
 */
export function WaterRipples({
  y = 178,
  color = '#49A6F2',
  highlight = '#93D2FF',
}: {
  y?: number;
  color?: string;
  highlight?: string;
}) {
  return (
    <g>
      <path
        d={`M 20 ${y} Q 45 ${y - 8} 70 ${y} T 120 ${y} T 160 ${y}`}
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M 28 ${y + 9} Q 55 ${y + 3} 82 ${y + 9} T 136 ${y + 9} T 156 ${y + 9}`}
        stroke={highlight}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/**
 * Playful blooming rose / botanical emblem
 */
export function MagicFlower({
  x,
  y,
  scale = 1,
  petal = '#FFFFFF',
  core = '#FFD426',
  stroke = '#5227CC',
}: {
  x: number;
  y: number;
  scale?: number;
  petal?: string;
  core?: string;
  stroke?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="-6" r="5" fill={petal} stroke={stroke} strokeWidth="1.15" />
      <circle cx="6" cy="-2" r="5" fill={petal} stroke={stroke} strokeWidth="1.15" />
      <circle cx="4" cy="5" r="5" fill={petal} stroke={stroke} strokeWidth="1.15" />
      <circle cx="-4" cy="5" r="5" fill={petal} stroke={stroke} strokeWidth="1.15" />
      <circle cx="-6" cy="-2" r="5" fill={petal} stroke={stroke} strokeWidth="1.15" />
      <circle cx="0" cy="0" r="3.8" fill={core} stroke={stroke} strokeWidth="0.95" />
      <circle cx="-1" cy="-1" r="1.2" fill="#FFFFFF" fillOpacity="0.8" />
    </g>
  );
}
