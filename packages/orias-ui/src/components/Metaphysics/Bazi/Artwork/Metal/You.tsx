import { Star4 } from '../../../shared';
import { BaziBrushPaths, MetalPrismMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 40 39 C 68 37, 92 37, 120 39', weight: 0.96 },
  { d: 'M 46 60 L 46 126', weight: 0.92 },
  { d: 'M 46 60 C 68 58, 92 58, 114 60 L 114 126', weight: 0.94 },
  { d: 'M 71 39 C 71 68, 67 84, 54 96', weight: 0.85 },
  { d: 'M 89 39 L 89 84 C 89 92, 95 94, 107 93', weight: 0.85 },
  { d: 'M 47 109 C 68 107, 92 107, 113 109', weight: 0.86 },
  { d: 'M 46 124 C 68 122, 92 122, 114 124', weight: 0.92 },
];

/** 酉 (Yǒu) — Yin Metal · Rooster: Refined alchemy vessel holding paired inner spirits */
export function You({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.2} />
      <MetalPrismMotif x={122} y={36} scale={0.82} rotate={15} p={p} />
      <Star4 cx={36} cy={88} r={5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
