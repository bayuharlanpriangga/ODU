import { Star4 } from '../../../shared';
import { BaziBrushPaths, WaterDropletMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 110 34 C 89 43, 66 49, 44 52', weight: 0.96 },
  { d: 'M 36 80 C 66 77, 96 77, 124 80', weight: 1.04, shimmerDash: '32 10' },
  { d: 'M 80 46 L 80 122', weight: 1.06, shimmerDash: '26 8' },
  { d: 'M 44 123 C 68 120, 92 120, 116 123', weight: 1.02 },
];

/** 壬 (Rén) — Yang Water: Sweeping oceanic horizon uniting sky and deep water */
export function Ren({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10.5} />
      <WaterDropletMotif x={115} y={36} scale={0.86} rotate={12} p={p} />
      <Star4 cx={40} cy={104} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
