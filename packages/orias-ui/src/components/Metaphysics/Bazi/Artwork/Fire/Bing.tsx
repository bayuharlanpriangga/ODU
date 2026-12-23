import { Star4 } from '../../../shared';
import { BaziBrushPaths, FireFlameMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 40 39 C 66 36, 94 36, 120 39', weight: 0.98 },
  { d: 'M 43 63 L 43 128', weight: 0.95 },
  { d: 'M 43 63 C 68 61, 92 61, 117 63 L 117 120 C 117 129, 110 131, 102 123', weight: 0.96 },
  { d: 'M 80 39 C 80 68, 76 92, 56 112', weight: 0.95 },
  { d: 'M 80 86 C 91 95, 99 103, 105 111', weight: 0.9 },
];

/** 丙 (Bǐng) — Yang Fire: Radiant sun canopy housing a bright inner hearth */
export function Bing({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.8} />
      <FireFlameMotif x={80} y={28} scale={0.88} p={p} />
      <Star4 cx={127} cy={48} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
