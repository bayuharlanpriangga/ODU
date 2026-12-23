import { Star4 } from '../../../shared';
import { BaziBrushPaths, EarthCrystalMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 46 37 C 72 35, 98 35, 120 37', weight: 0.94 },
  { d: 'M 46 37 C 46 72, 43 102, 34 126', weight: 0.94 },
  { d: 'M 58 55 C 76 53, 94 53, 110 55', weight: 0.84 },
  { d: 'M 47 74 C 74 71, 100 71, 123 74', weight: 0.92 },
  { d: 'M 62 74 L 62 124 L 82 111', weight: 0.9 },
  { d: 'M 114 82 C 107 90, 99 96, 91 101', weight: 0.82 },
  { d: 'M 78 82 C 92 102, 107 117, 126 126', weight: 0.94 },
];

/** 辰 (Chén) — Yang Earth · Dragon: Cliff shelter over layered ridges and sweeping tail */
export function Chen({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9} />
      <EarthCrystalMotif x={120} y={34} scale={0.82} rotate={14} p={p} />
      <Star4 cx={36} cy={70} r={4.8} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
