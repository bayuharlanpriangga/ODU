import { Star4 } from '../../../shared';
import { BaziBrushPaths, WaterDropletMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 77 26 L 82 36', weight: 0.92 },
  { d: 'M 38 45 C 66 42, 94 42, 122 45', weight: 0.96 },
  { d: 'M 75 45 L 55 72 L 85 78', weight: 0.92 },
  { d: 'M 98 58 C 84 78, 63 98, 41 112', weight: 0.94 },
  { d: 'M 109 80 C 93 102, 71 118, 44 129', weight: 0.96, shimmerDash: '26 10' },
  { d: 'M 91 105 C 103 112, 113 120, 121 128', weight: 0.94 },
];

/** 亥 (Hài) — Yin Water · Pig: Rippling midnight current flowing into gentle twin waves */
export function Hai({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.4} />
      <WaterDropletMotif x={80} y={24} scale={0.82} p={p} />
      <Star4 cx={40} cy={72} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
