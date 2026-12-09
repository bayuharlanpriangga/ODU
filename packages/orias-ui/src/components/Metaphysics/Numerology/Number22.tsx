import {
  CrystalGemCharm,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Master Number 22 — Master Architect: Twin sapphire-crystal numerals framed by a sacred golden compass triangle */
export function Number22({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Sacred Golden Architectural Triangle Behind the Twin 2s */}
      <polygon
        points="80,24 128,124 32,124"
        fill="none"
        stroke={p.spark}
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeDasharray="5 4"
        opacity="0.88"
      />

      {/* Twin Handcrafted Numeral 2s */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={11.5}
        strokes={[
          { d: 'M 38 64 C 38 48, 72 47, 72 65 C 72 80, 48 92, 38 114 L 74 114' },
          { d: 'M 86 64 C 86 48, 120 47, 120 65 C 120 80, 96 92, 86 114 L 122 114' },
        ]}
      />

      {/* Master Keystone Crystal Perched at the Apex */}
      <CrystalGemCharm x={80} y={30} scale={0.92} p={p} />
      <circle cx="80" cy="114" r="4" fill={p.accent} stroke={p.deep} strokeWidth="1.6" />
    </g>
  );
}
