import { Star4 } from '../../../shared';
import { BaziBrushPaths, WaterDropletMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 48 37 L 70 34 C 63 52, 50 67, 36 78', weight: 0.88 },
  { d: 'M 45 48 L 54 55', weight: 0.8 },
  { d: 'M 103 31 L 91 44', weight: 0.82 },
  { d: 'M 117 42 L 103 55', weight: 0.82 },
  { d: 'M 80 35 C 93 52, 108 65, 124 74', weight: 0.88 },
  { d: 'M 55 71 C 72 69, 88 69, 105 71', weight: 0.88 },
  { d: 'M 44 93 C 68 91, 92 91, 116 93', weight: 0.94 },
  { d: 'M 80 71 C 80 96, 67 116, 42 128', weight: 0.94 },
  { d: 'M 81 95 C 93 111, 107 121, 122 128', weight: 0.94 },
];

/** 癸 (Guǐ) — Yin Water: Rain canopy mist descending over twin streams */
export function Gui({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={8.8} />
      <WaterDropletMotif x={80} y={24} scale={0.78} p={p} />
      <Star4 cx={123} cy={92} r={5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
