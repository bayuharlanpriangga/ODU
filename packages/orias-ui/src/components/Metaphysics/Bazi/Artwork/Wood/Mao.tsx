import { Star4 } from '../../../shared';
import { BaziBrushPaths, WoodSproutMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 68 35 C 60 40, 50 44, 41 46', weight: 0.88 },
  { d: 'M 41 47 L 41 112 C 48 106, 57 98, 66 90', weight: 0.96 },
  { d: 'M 69 60 C 70 82, 68 106, 54 128', weight: 0.94 },
  { d: 'M 89 41 C 101 39, 112 39, 119 41 L 118 92 C 118 102, 112 104, 105 98', weight: 0.96 },
  { d: 'M 89 41 L 89 131', weight: 1.02, shimmerDash: '30 10' },
];

/** 卯 (Mǎo) — Yin Wood · Rabbit: Paired gates facing in spring symmetry */
export function Mao({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.8} />
      <WoodSproutMotif x={89} y={36} scale={0.85} rotate={-8} p={p} />
      <Star4 cx={125} cy={112} r={5.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
