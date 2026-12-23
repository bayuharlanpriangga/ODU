import {
  ArchmageMiniCrown,
  CrystalGemCharm,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Master Number 33 — Master Archmage Teacher: Grand twin 3s crowned by a triple-gem Archmage Diadem */
export function Number33({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Luminous Aether Halo Ring Connecting Both 3s */}
      <ellipse
        cx="80"
        cy="82"
        rx="48"
        ry="30"
        stroke={p.spark}
        strokeWidth="1.8"
        strokeDasharray="4 5"
        fill="none"
        opacity="0.72"
      />

      {/* Twin Handcrafted Numeral 3s */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={11.5}
        strokes={[
          { d: 'M 40 54 C 50 44, 73 45, 73 61 C 73 72, 64 78, 54 79 C 66 80, 75 88, 75 100 C 75 115, 50 118, 39 108' },
          { d: 'M 86 54 C 96 44, 119 45, 119 61 C 119 72, 110 78, 100 79 C 112 80, 121 88, 121 100 C 121 115, 96 118, 85 108' },
        ]}
      />

      {/* Grand Archmage Diadem & Heart Prism Center */}
      <ArchmageMiniCrown x={80} y={31} scale={0.96} p={p} />
      <CrystalGemCharm x={80} y={81} scale={0.78} p={p} />
    </g>
  );
}
