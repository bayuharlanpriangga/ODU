import {
  CrystalGemCharm,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Numerology 4 — The Sacred Architect: Crisp emerald numeral anchored by a 4-point compass diamond */
export function Number4({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Sacred Compass Diamond Frame Behind Intersection */}
      <polygon
        points="90,74 108,92 90,110 72,92"
        fill={p.light}
        fillOpacity="0.45"
        stroke={p.deep}
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Handcrafted Numeral 4 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={14.5}
        strokes={[
          { d: 'M 90 122 L 90 42 L 48 96 L 112 96' },
        ]}
      />

      {/* Emerald Keystone Gem perched at the Peak */}
      <CrystalGemCharm x={90} y={34} scale={0.78} p={p} />
      <circle cx="114" cy="96" r="4.2" fill={p.spark} stroke={p.deep} strokeWidth="1.7" />
    </g>
  );
}
