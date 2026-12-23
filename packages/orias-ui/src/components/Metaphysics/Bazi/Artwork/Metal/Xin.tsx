import { Star4 } from '../../../shared';
import { BaziBrushPaths, MetalPrismMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 78 26 L 82 36', weight: 0.92 },
  { d: 'M 47 44 C 70 42, 90 42, 113 44', weight: 0.94 },
  { d: 'M 63 50 L 68 65', weight: 0.85 },
  { d: 'M 98 48 L 91 65', weight: 0.85 },
  { d: 'M 36 72 C 66 70, 94 70, 124 72', weight: 1.0 },
  { d: 'M 46 98 C 68 96, 92 96, 114 98', weight: 0.94 },
  { d: 'M 80 72 L 80 132', weight: 1.04, shimmerDash: '26 8' },
];

/** 辛 (Xīn) — Yin Metal: Faceted crystal chisel stacked symmetrically on a central blade */
export function Xin({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.6} />
      <MetalPrismMotif x={80} y={24} scale={0.88} p={p} />
      <Star4 cx={123} cy={90} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
