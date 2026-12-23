import {
  LunarCharm,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Numerology 2 — The Lunar Diplomat: Flowing graceful numeral cradled by twin crescents & harmony pearl */
export function Number2({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Delicate Starlit Water Ripple Below Base */}
      <path
        d="M 46 132 Q 64 126, 80 132 T 114 132"
        stroke={p.light}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />

      {/* Handcrafted Numeral 2 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14.5}
        strokes={[
          { d: 'M 54 62 C 54 40, 104 38, 104 64 C 104 84, 68 96, 52 120 L 108 120' },
        ]}
      />

      {/* Playful Lunar Crescent Charm Hugging the Upper Arch */}
      <LunarCharm x={47} y={50} scale={0.85} rotate={-18} p={p} />

      {/* Floating Pearl of Harmony on the Tail */}
      <circle cx="110" cy="112" r="5" fill="#FFFFFF" stroke={p.deep} strokeWidth="1.8" />
      <circle cx="109" cy="110.5" r="1.6" fill={p.spark} />
    </g>
  );
}
