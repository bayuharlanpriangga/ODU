import { Star4 } from '../../../shared';
import { BaziBrushPaths, EarthCrystalMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 48 48 C 48 78, 45 104, 35 126', weight: 0.92 },
  { d: 'M 48 48 C 72 45, 98 45, 120 47', weight: 0.94 },
  { d: 'M 55 77 C 66 75, 78 75, 88 77', weight: 0.88 },
  { d: 'M 81 28 C 87 68, 99 104, 119 124 C 123 128, 126 120, 126 106', weight: 1.02, shimmerDash: '36 10' },
  { d: 'M 113 72 C 102 92, 87 109, 68 121', weight: 0.9 },
  { d: 'M 102 30 L 112 38', weight: 0.86 },
];

/** 戌 (Xū) — Yang Earth · Dog: Loyal mountain bastion guarding the inner hearth */
export function Xu({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.4} />
      <EarthCrystalMotif x={66} y={96} scale={0.78} rotate={-8} p={p} />
      <Star4 cx={125} cy={58} r={5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
