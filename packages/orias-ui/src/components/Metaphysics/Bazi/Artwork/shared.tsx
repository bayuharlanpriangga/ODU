import type { OriasBaziPalette, OriasBaziSymbolData } from '../../../../lib/catalogs/Metaphysics/bazi';

export interface BaziSymbolGlyphProps {
  p: OriasBaziPalette;
  gradUrl: string;
}

export interface BaziGlyphProps extends BaziSymbolGlyphProps {
  symbol: OriasBaziSymbolData;
}

export interface BaziStrokeSpec {
  /** SVG path `d` on a 160x160 coordinate canvas */
  d: string;
  /** Optional relative width multiplier (default 1) */
  weight?: number;
  /** Optional dashed shimmer on the inner highlight pass */
  shimmerDash?: string;
}

/**
 * Renders Hanzi calligraphic strokes in Orias's 3-layer Magical-Playful Crystal style:
 * 1. Deep rounded bezel silhouette (ensures crisp legibility on any background without a card)
 * 2. Vibrant Wu Xing elemental gradient body
 * 3. Luminous upper-left inner crystal gleam
 */
export function BaziBrushPaths({
  strokes,
  p,
  gradUrl,
  baseWidth = 10.5,
}: {
  strokes: readonly BaziStrokeSpec[];
  p: OriasBaziPalette;
  gradUrl: string;
  baseWidth?: number;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Layer 1: Deep Sticker Bezel */}
      {strokes.map((s, idx) => {
        const w = baseWidth * (s.weight ?? 1);
        return (
          <path
            key={`bezel-${idx}`}
            d={s.d}
            stroke={p.deep}
            strokeWidth={w + 6.4}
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
            strokeOpacity={0.35}
            strokeWidth={w + 1.8}
          />
        );
      })}

      {/* Layer 3: Primary Elemental Gradient Body */}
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

      {/* Layer 4: Luminous Crystal Shimmer Highlight */}
      {strokes.map((s, idx) => {
        const w = baseWidth * (s.weight ?? 1);
        return (
          <path
            key={`gleam-${idx}`}
            d={s.d}
            stroke="#FFFFFF"
            strokeOpacity={0.58}
            strokeWidth={Math.max(1.7, w * 0.25)}
            strokeDasharray={s.shimmerDash}
            transform="translate(-0.85, -1.05)"
          />
        );
      })}
    </g>
  );
}

/** Playful twin sprouting leaves for Wood (木) symbols */
export function WoodSproutMotif({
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
  p: OriasBaziPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M 0 0 C -2 -8, -11 -13, -15 -7 C -17 -2, -9 3, 0 0 Z"
        fill={p.light}
        stroke={p.deep}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0 C 3 -10, 13 -14, 16 -7 C 17 -1, 9 4, 0 0 Z"
        fill={p.accent}
        stroke={p.deep}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-2" r="2.2" fill={p.spark} stroke={p.deep} strokeWidth="1.2" />
    </g>
  );
}

/** Luminous stylized flame wisp for Fire (火) symbols */
export function FireFlameMotif({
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
  p: OriasBaziPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M 0 -14 C 5 -7, 10 -3, 9 4 C 8 9, 4 12, 0 12 C -5 12, -9 8, -9 3 C -9 -3, -4 -7, 0 -14 Z"
        fill={p.accent}
        stroke={p.deep}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 0 -5 C 3 -1, 5 2, 4 6 C 3 9, -2 10, -4 6 C -5 2, -2 -1, 0 -5 Z"
        fill={p.spark}
      />
    </g>
  );
}

/** Faceted amber crystal diamond for Earth (土) symbols */
export function EarthCrystalMotif({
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
  p: OriasBaziPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <polygon
        points="0,-11 9,-2 5,9 -5,9 -9,-2"
        fill={p.light}
        stroke={p.deep}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <polygon points="0,-11 9,-2 0,2 -9,-2" fill={p.spark} fillOpacity="0.85" />
      <path d="M -9 -2 L 0 2 L 9 -2 M 0 2 L 0 9" stroke={p.deep} strokeWidth="1.3" fill="none" />
    </g>
  );
}

/** Sleek faceted metallic prism glint for Metal (金) symbols */
export function MetalPrismMotif({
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
  p: OriasBaziPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <polygon
        points="0,-11 8,0 0,11 -8,0"
        fill={p.light}
        stroke={p.deep}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <polygon points="0,-11 8,0 0,0" fill="#FFFFFF" fillOpacity="0.85" />
      <polygon points="0,0 8,0 0,11" fill={p.accent} fillOpacity="0.65" />
    </g>
  );
}

/** Playful glowing water droplet & ripple for Water (水) symbols */
export function WaterDropletMotif({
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
  p: OriasBaziPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M 0 -12 C 5 -5, 9 0, 9 5 C 9 10, 5 13, 0 13 C -5 13, -9 10, -9 5 C -9 0, -5 -5, 0 -12 Z"
        fill={p.light}
        stroke={p.deep}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M -3.5 4 C -3.5 7, -1.5 9, 1 9"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="-3.5" cy="0.5" r="1.3" fill="#FFFFFF" />
    </g>
  );
}
