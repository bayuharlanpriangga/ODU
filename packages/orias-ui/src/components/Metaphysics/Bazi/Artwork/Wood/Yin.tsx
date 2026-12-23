import { Star4 } from '../../../shared';
import { BaziBrushPaths, WoodSproutMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 78 25 L 82 33', weight: 0.9 },
  { d: 'M 42 42 L 40 56', weight: 0.85 },
  { d: 'M 42 42 C 68 39, 96 39, 118 42 L 113 54', weight: 0.92 },
  { d: 'M 57 54 C 72 52, 88 52, 103 54', weight: 0.84 },
  { d: 'M 52 68 L 54 98', weight: 0.85 },
  { d: 'M 52 68 C 70 66, 90 66, 108 68 L 106 98', weight: 0.88 },
  { d: 'M 54 83 C 70 81, 90 81, 106 83', weight: 0.82 },
  { d: 'M 55 98 C 70 96, 90 96, 105 98', weight: 0.85 },
  { d: 'M 80 54 L 80 97', weight: 0.86 },
  { d: 'M 66 111 C 58 120, 48 126, 39 130', weight: 0.92 },
  { d: 'M 94 111 C 103 120, 112 126, 121 130', weight: 0.92 },
];

/** 寅 (Yín) — Yang Wood · Tiger: Crowned roof over inner frame and sturdy legs */
export function Yin({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.2} />
      <WoodSproutMotif x={118} y={38} scale={0.82} rotate={24} p={p} />
      <Star4 cx={34} cy={88} r={5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
