import type { OriasNumerologyPalette } from '../../../../lib/catalogs/Metaphysics/numerology';

export interface NumerologyGlyphProps {
  p: OriasNumerologyPalette;
  gradUrl: string;
}

export interface NumerologyStrokeSpec {
  /** SVG path `d` on a 160x160 coordinate canvas */
  d: string;
  /** Optional relative width multiplier (default 1) */
  weight?: number;
  /** Optional dashed shimmer on the inner gleam pass */
  shimmerDash?: string;
}

/**
 * Renders Orias Numerology numerals in a 4-layer Archmage 3D Crystal-Sticker style:
 * 1. Deep ink outer contour bezel (crisp playful silhouette on any canvas)
 * 2. Luminous soft rim edge
 * 3. Vibrant primary elemental gradient body
 * 4. Specular white crystal highlight along the upper-left bevel
 */
export function NumerologyBrushPaths({
  strokes,
  p,
  gradUrl,
  baseWidth = 14,
}: {
  strokes: readonly NumerologyStrokeSpec[];
  p: OriasNumerologyPalette;
  gradUrl: string;
  baseWidth?: number;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Layer 1: Deep Sticker Contour */}
      {strokes.map((s, idx) => {
        const w = baseWidth * (s.weight ?? 1);
        return (
          <path
            key={`bezel-${idx}`}
            d={s.d}
            stroke={p.deep}
            strokeWidth={w + 7}
          />
        );
      })}

      {/* Layer 2: Soft Inner Rim Contrast */}
      {strokes.map((s, idx) => {
        const w = baseWidth * (s.weight ?? 1);
        return (
          <path
            key={`rim-${idx}`}
            d={s.d}
            stroke={p.light}
            strokeOpacity={0.45}
            strokeWidth={w + 2.2}
          />
        );
      })}

      {/* Layer 3: Vibrant Gradient Body */}
      {strokes.map((s, idx) => {
        const w = baseWidth * (s.weight ?? 1);
        return (
          <path
            key={`body-${idx}`}
            d={s.d}
            stroke={gradUrl}
            strokeWidth={w}
          />
        );
      })}

      {/* Layer 4: Glossy Crystal Gleam */}
      {strokes.map((s, idx) => {
        const w = baseWidth * (s.weight ?? 1);
        return (
          <path
            key={`gleam-${idx}`}
            d={s.d}
            stroke="#FFFFFF"
            strokeOpacity={0.65}
            strokeWidth={Math.max(2, w * 0.24)}
            strokeDasharray={s.shimmerDash}
            transform="translate(-1.05, -1.25)"
          />
        );
      })}
    </g>
  );
}

/** Miniature playful Archmage Crown perched on numerals */
export function ArchmageMiniCrown({
  x,
  y,
  scale = 1,
  rotate = 0,
  p,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  p: OriasNumerologyPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M -13 6 L -15 -6 L -6 0 L 0 -10 L 6 0 L 15 -6 L 13 6 Z"
        fill={p.spark}
        stroke={p.deep}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-11" r="2.2" fill="#FFFFFF" stroke={p.deep} strokeWidth="1.2" />
      <circle cx="-15" cy="-7" r="1.8" fill={p.light} stroke={p.deep} strokeWidth="1.1" />
      <circle cx="15" cy="-7" r="1.8" fill={p.light} stroke={p.deep} strokeWidth="1.1" />
      <circle cx="0" cy="1.8" r="2" fill={p.primary} stroke={p.deep} strokeWidth="1" />
    </g>
  );
}

/** Playful crescent moon charm */
export function LunarCharm({
  x,
  y,
  scale = 1,
  rotate = 0,
  p,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  p: OriasNumerologyPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M 5 -10 A 11 11 0 1 0 5 10 A 7.8 7.8 0 1 1 5 -10 Z"
        fill={p.spark}
        stroke={p.deep}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="5" cy="-2" r="1.9" fill="#FFFFFF" />
    </g>
  );
}

/** Faceted floating crystal diamond gem */
export function CrystalGemCharm({
  x,
  y,
  scale = 1,
  rotate = 0,
  p,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  p: OriasNumerologyPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <polygon
        points="0,-11 8,0 0,11 -8,0"
        fill={p.spark}
        stroke={p.deep}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon points="0,-11 8,0 0,0 -8,0" fill="#FFFFFF" fillOpacity="0.45" />
      <path d="M -8 0 L 8 0" stroke={p.deep} strokeWidth="1.1" />
    </g>
  );
}
