import { NumerologyBrushPaths, type NumerologyGlyphProps } from './shared';

/** Numerology 6 — The Crystal Guardian: Rose-amethyst numeral cradling a glowing heart gem inside its loop */
export function Number6({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Handcrafted Numeral 6 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14.5}
        strokes={[
          { d: 'M 98 44 C 70 42, 52 68, 52 96 C 52 118, 70 124, 84 124 C 100 124, 110 112, 110 98 C 110 82, 98 72, 82 72 C 66 72, 54 84, 53 96' },
        ]}
      />

      {/* Glowing Playful Crystal Heart Nestled in the Inner Loop */}
      <path
        d="M 81 106 C 75 101, 71 96.5, 73 92.5 C 74.8 89, 79 89.5, 81 92.5 C 83 89.5, 87.2 89, 89 92.5 C 91 96.5, 87 101, 81 106 Z"
        fill={p.spark}
        stroke={p.deep}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="77" cy="94" r="1.4" fill="#FFFFFF" />

      {/* Blooming Blossom Spark on Top Tip */}
      <circle cx="101" cy="44" r="4.6" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
    </g>
  );
}
