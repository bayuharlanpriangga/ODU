import { Star4 } from '../../../shared';
import { BaziBrushPaths, FireFlameMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 36 45 C 66 41, 96 41, 124 45', weight: 1.06, shimmerDash: '32 10' },
  { d: 'M 82 44 L 82 117 C 82 128, 74 132, 63 122', weight: 1.08, shimmerDash: '30 10' },
];

/** 丁 (Dīng) — Yin Fire: Focused lantern nail with crisp horizon and deep anchor hook */
export function Ding({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={11.5} />
      <FireFlameMotif x={82} y={32} scale={0.95} p={p} />
      <Star4 cx={46} cy={88} r={5.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
