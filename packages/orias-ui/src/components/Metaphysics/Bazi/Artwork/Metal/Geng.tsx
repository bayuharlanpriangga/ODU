import { Star4 } from '../../../shared';
import { BaziBrushPaths, MetalPrismMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 78 24 L 83 34', weight: 0.9 },
  { d: 'M 45 41 C 70 39, 96 39, 120 41', weight: 0.92 },
  { d: 'M 45 41 C 45 76, 42 104, 34 126', weight: 0.92 },
  { d: 'M 59 59 C 76 57, 94 57, 109 59 L 106 84', weight: 0.88 },
  { d: 'M 49 85 C 74 83, 98 83, 122 85', weight: 0.94 },
  { d: 'M 83 45 C 83 78, 76 106, 51 128', weight: 0.94 },
  { d: 'M 82 91 C 94 108, 108 120, 125 127', weight: 0.94 },
];

/** 庚 (Gēng) — Yang Metal: Forged blade sheltered under an arched ridge */
export function Geng({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.2} />
      <MetalPrismMotif x={122} y={40} scale={0.84} rotate={12} p={p} />
      <Star4 cx={37} cy={72} r={5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
