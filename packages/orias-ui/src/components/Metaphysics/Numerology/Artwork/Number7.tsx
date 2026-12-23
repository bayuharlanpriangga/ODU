import { NumerologyBrushPaths, type NumerologyGlyphProps } from './shared';

/** Numerology 7 — The Astral Mystic: Royal amethyst numeral crowned with a playful starry Mystic Eye */
export function Number7({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Handcrafted Numeral 7 with Classic Arcane Crossbar */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14.5}
        strokes={[
          { d: 'M 50 48 L 108 48 L 72 122' },
          { d: 'M 68 85 L 98 85', weight: 0.72 },
        ]}
      />

      {/* Playful All-Seeing Mystic Eye Perched Above the Bar */}
      <g transform="translate(79, 30)">
        <path
          d="M -14 0 Q 0 -10, 14 0 Q 0 10, -14 0 Z"
          fill="#FFFFFF"
          stroke={p.deep}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="0" r="4.5" fill={p.primary} stroke={p.deep} strokeWidth="1.4" />
        <circle cx="0" cy="0" r="2" fill={p.spark} />
        <circle cx="-1.6" cy="-1.4" r="1" fill="#FFFFFF" />
      </g>

      {/* Constellation Dot on Crossbar Tip */}
      <circle cx="101" cy="85" r="3.6" fill={p.spark} stroke={p.deep} strokeWidth="1.5" />
    </g>
  );
}
