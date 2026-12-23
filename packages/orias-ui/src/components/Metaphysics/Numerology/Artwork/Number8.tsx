import {
  CrystalGemCharm,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Numerology 8 — The Sovereign Infinity: Gilded infinity loop numeral clasped by a sovereign center diamond */
export function Number8({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Twin Golden Orbiting Sparks */}
      <path
        d="M 42 78 C 36 62, 44 46, 56 44"
        stroke={p.accent}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M 118 82 C 124 98, 116 114, 104 116"
        stroke={p.accent}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />

      {/* Handcrafted Numeral 8 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14}
        strokes={[
          { d: 'M 80 78 C 60 76, 54 66, 54 57 C 54 45, 65 40, 80 40 C 95 40, 106 45, 106 57 C 106 66, 100 76, 80 78 Z' },
          { d: 'M 80 78 C 58 80, 50 91, 50 103 C 50 116, 63 124, 80 124 C 97 124, 110 116, 110 103 C 110 91, 102 80, 80 78 Z' },
        ]}
      />

      {/* Sovereign Center Diamond Clasp */}
      <CrystalGemCharm x={80} y={78} scale={0.86} p={p} />
    </g>
  );
}
