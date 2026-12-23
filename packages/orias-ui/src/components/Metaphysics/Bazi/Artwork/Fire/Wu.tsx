import { Star4 } from '../../../shared';
import { BaziBrushPaths, FireFlameMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 63 30 C 56 44, 48 56, 39 66', weight: 0.94 },
  { d: 'M 54 51 C 72 49, 94 49, 114 51', weight: 0.98 },
  { d: 'M 36 82 C 66 79, 96 79, 124 82', weight: 1.04, shimmerDash: '32 10' },
  { d: 'M 81 51 L 81 132', weight: 1.08, shimmerDash: '30 10' },
];

/** 午 (Wǔ) — Yang Fire · Horse: High-noon solar horse pillar */
export function Wu({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10.5} />
      <FireFlameMotif x={81} y={32} scale={0.92} p={p} />
      <Star4 cx={123} cy={56} r={5.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
