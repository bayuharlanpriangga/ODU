import { Star4 } from '../../../shared';
import { BaziBrushPaths, EarthCrystalMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 45 41 C 70 39, 94 39, 112 41 L 108 72', weight: 0.98 },
  { d: 'M 48 73 C 68 71, 88 71, 108 72', weight: 0.94 },
  {
    d: 'M 48 73 L 48 106 C 48 122, 58 126, 86 126 C 110 126, 121 122, 122 112 C 122 104, 121 97, 120 91',
    weight: 1.02,
    shimmerDash: '40 12',
  },
];

/** 己 (Jǐ) — Yin Earth: Open fertile courtyard curling into a steady foundation */
export function Ji({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10.5} />
      <EarthCrystalMotif x={118} y={38} scale={0.86} rotate={12} p={p} />
      <Star4 cx={36} cy={92} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
