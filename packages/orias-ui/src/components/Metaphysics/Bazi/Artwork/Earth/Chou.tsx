import { Star4 } from '../../../shared';
import { BaziBrushPaths, EarthCrystalMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 49 41 C 72 38, 95 38, 112 41 C 110 68, 106 96, 101 122', weight: 0.98 },
  { d: 'M 79 40 C 76 68, 70 96, 62 122', weight: 0.96 },
  { d: 'M 42 80 C 68 78, 94 78, 118 80', weight: 0.96 },
  { d: 'M 36 123 C 66 120, 96 120, 125 123', weight: 1.06, shimmerDash: '34 10' },
];

/** 丑 (Chǒu) — Yin Earth · Ox: Steady pillar anchored to a wide earthen base */
export function Chou({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10} />
      <EarthCrystalMotif x={42} y={38} scale={0.84} rotate={-12} p={p} />
      <Star4 cx={125} cy={70} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
