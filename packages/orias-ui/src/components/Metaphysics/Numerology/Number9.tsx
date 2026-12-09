import { NumerologyBrushPaths, type NumerologyGlyphProps } from './shared';

/** Numerology 9 — The Cosmic Lantern: Indigo-aurora numeral holding a glowing star lantern orb in its crown */
export function Number9({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Handcrafted Numeral 9 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14.5}
        strokes={[
          { d: 'M 62 120 C 90 122, 108 96, 108 68 C 108 46, 90 40, 76 40 C 60 40, 50 52, 50 66 C 50 82, 62 92, 78 92 C 94 92, 106 80, 107 68' },
        ]}
      />

      {/* Luminous Star Lantern Orb Nestled Inside Upper Loop */}
      <circle cx="79" cy="65" r="8.5" fill={p.spark} stroke={p.deep} strokeWidth="2" />
      <path
        d="M 79 59.5 L 80.5 63.5 L 84.5 65 L 80.5 66.5 L 79 70.5 L 77.5 66.5 L 73.5 65 L 77.5 63.5 Z"
        fill="#FFFFFF"
      />

      {/* Comet Tail Spark at Lower Tip */}
      <circle cx="59" cy="120" r="4.5" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
    </g>
  );
}
