import { Star4 } from '../../../shared';
import { BaziBrushPaths, WaterDropletMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 50 40 C 72 37, 94 37, 108 39 C 99 49, 89 56, 80 62', weight: 1.0 },
  { d: 'M 80 62 C 85 84, 86 104, 83 121 C 81 129, 73 131, 63 122', weight: 1.04, shimmerDash: '28 10' },
  { d: 'M 36 82 C 66 79, 96 79, 124 82', weight: 1.06, shimmerDash: '32 10' },
];

/** 子 (Zǐ) — Yang Water · Rat: Midnight cradle & poised crescent hook */
export function Zi({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10.5} />
      <WaterDropletMotif x={115} y={40} scale={0.86} rotate={10} p={p} />
      <Star4 cx={42} cy={112} r={5.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
