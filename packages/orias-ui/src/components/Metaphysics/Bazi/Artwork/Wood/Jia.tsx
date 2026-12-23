import { Star4 } from '../../../shared';
import { BaziBrushPaths, WoodSproutMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 44 38 C 44 60, 46 76, 48 92', weight: 0.96 },
  { d: 'M 44 38 C 68 35, 94 35, 116 38 C 116 58, 114 75, 112 91', shimmerDash: '26 10' },
  { d: 'M 47 64 C 68 62, 92 62, 113 64', weight: 0.92 },
  { d: 'M 49 89 C 70 87, 90 87, 111 89', weight: 0.95 },
  { d: 'M 80 37 L 80 132', weight: 1.08, shimmerDash: '32 10' },
];

/** 甲 (Jiǎ) — Yang Wood: Bold majestic canopy box pierced by a deep grounding trunk */
export function Jia({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={10.5} />
      <WoodSproutMotif x={80} y={32} scale={0.92} rotate={-4} p={p} />
      <Star4 cx={126} cy={46} r={5.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
