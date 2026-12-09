import { NumerologyBrushPaths, type NumerologyGlyphProps } from './shared';

/** Numerology 5 — The Celestial Voyager: Dynamic numeral adorned with playful wind wings & comet spark */
export function Number5({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Playful Miniature Sky Wings Sprouting from Upper Shoulder */}
      <path
        d="M 102 44 C 118 32, 132 36, 126 48 C 122 54, 112 54, 102 50 Z"
        fill={p.light}
        stroke={p.deep}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 104 52 C 118 50, 128 56, 120 63 C 115 66, 107 62, 102 57 Z"
        fill={p.spark}
        stroke={p.deep}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Handcrafted Numeral 5 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14.5}
        strokes={[
          { d: 'M 104 44 L 62 44 L 58 76 C 72 68, 104 72, 104 98 C 104 120, 74 128, 52 115' },
        ]}
      />

      {/* Drifting Wind Swirl Trail */}
      <path
        d="M 38 92 C 44 86, 52 88, 52 95 C 52 100, 44 102, 41 98"
        stroke={p.spark}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="52" cy="116" r="4.2" fill={p.spark} stroke={p.deep} strokeWidth="1.6" />
    </g>
  );
}
