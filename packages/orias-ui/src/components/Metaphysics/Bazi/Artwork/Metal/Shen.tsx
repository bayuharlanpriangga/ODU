import { Star4 } from '../../../shared';
import { BaziBrushPaths, MetalPrismMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 43 52 C 44 72, 46 86, 48 100', weight: 0.94 },
  { d: 'M 43 52 C 68 50, 92 50, 117 52 C 115 70, 113 84, 112 100', shimmerDash: '28 10' },
  { d: 'M 46 75 C 68 73, 92 73, 114 75', weight: 0.92 },
  { d: 'M 49 98 C 70 96, 90 96, 111 98', weight: 0.94 },
  { d: 'M 80 28 L 80 132', weight: 1.08, shimmerDash: '36 10' },
];

/** 申 (Shēn) — Yang Metal · Monkey: Symmetrical celestial shield pierced by a luminous silver axis */
export function Shen({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10.2} />
      <MetalPrismMotif x={80} y={25} scale={0.85} p={p} />
      <Star4 cx={126} cy={62} r={5.4} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
