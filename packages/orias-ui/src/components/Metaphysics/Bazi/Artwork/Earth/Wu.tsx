import { Star4 } from '../../../shared';
import { BaziBrushPaths, EarthCrystalMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 49 52 C 49 82, 46 106, 36 126', weight: 0.96 },
  { d: 'M 49 52 C 74 49, 98 48, 120 50', weight: 0.98 },
  { d: 'M 80 30 C 86 68, 98 104, 118 124 C 122 128, 125 120, 125 106', weight: 1.04, shimmerDash: '36 10' },
  { d: 'M 112 73 C 101 92, 86 108, 67 120', weight: 0.92 },
  { d: 'M 101 31 L 111 39', weight: 0.88 },
];

/** 戊 (Wù) — Yang Earth: Mountain fortress ridge with sweeping halberd arc */
export function Wu({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.8} />
      <EarthCrystalMotif x={42} y={40} scale={0.85} rotate={-10} p={p} />
      <Star4 cx={126} cy={62} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
