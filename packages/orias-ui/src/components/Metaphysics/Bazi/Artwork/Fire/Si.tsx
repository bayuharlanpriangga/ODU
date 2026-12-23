import { Star4 } from '../../../shared';
import { BaziBrushPaths, FireFlameMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 48 41 C 72 39, 94 39, 110 41 L 106 72', weight: 0.98 },
  { d: 'M 49 73 C 70 71, 88 71, 106 72', weight: 0.94 },
  {
    d: 'M 48 41 L 48 106 C 48 122, 58 126, 86 126 C 110 126, 121 122, 122 112 C 122 104, 121 97, 120 91',
    weight: 1.02,
    shimmerDash: '40 12',
  },
];

/** 巳 (Sì) — Yin Fire · Snake: Coiled flame serpent sweeping smoothly into a luminous tail hook */
export function Si({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10.5} />
      <FireFlameMotif x={120} y={84} scale={0.88} rotate={12} p={p} />
      <Star4 cx={40} cy={62} r={5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
