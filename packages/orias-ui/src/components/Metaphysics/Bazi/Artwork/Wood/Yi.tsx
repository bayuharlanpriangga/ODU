import { Star4 } from '../../../shared';
import { BaziBrushPaths, WoodSproutMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  {
    d: 'M 44 43 C 68 41, 92 38, 108 35 C 90 56, 62 84, 46 108 C 40 118, 49 125, 72 125 C 96 125, 116 123, 120 116 C 122 110, 121 100, 120 92',
    weight: 1.08,
    shimmerDash: '42 12',
  },
];

/** 乙 (Yǐ) — Yin Wood: Graceful curving vine sweeping down and blossoming upward */
export function Yi({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={11} />
      <WoodSproutMotif x={120} y={88} scale={0.95} rotate={18} p={p} />
      <Star4 cx={42} cy={62} r={5.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
