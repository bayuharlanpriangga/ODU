import {
  CrystalGemCharm,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Numerology 3 — The Prism Muse: Joyful expressive numeral accented by a triad of playful prism stars */
export function Number3({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Celebratory Swirl Ribbon Arc */}
      <path
        d="M 42 54 C 30 74, 34 102, 48 118"
        stroke={p.accent}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="4 6"
        fill="none"
        opacity="0.85"
      />

      {/* Handcrafted Numeral 3 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14.5}
        strokes={[
          { d: 'M 54 50 C 66 38, 102 38, 102 59 C 102 74, 88 79, 74 80 C 92 81, 106 90, 106 105 C 106 124, 68 128, 52 114' },
        ]}
      />

      {/* Triad of Muse Jewels */}
      <CrystalGemCharm x={47} y={80} scale={0.78} rotate={-12} p={p} />
      <circle cx="52" cy="49" r="4" fill={p.spark} stroke={p.deep} strokeWidth="1.6" />
      <circle cx="51" cy="115" r="4" fill={p.accent} stroke={p.deep} strokeWidth="1.6" />
    </g>
  );
}
