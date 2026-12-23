import { Star4 } from '../../../shared';
import { BaziBrushPaths, EarthCrystalMotif, type BaziStrokeSpec, type BaziSymbolGlyphProps } from '../shared';

const STROKES: readonly BaziStrokeSpec[] = [
  { d: 'M 47 50 C 68 48, 92 48, 113 50', weight: 0.92 },
  { d: 'M 37 76 C 66 74, 94 74, 123 76', weight: 0.98 },
  { d: 'M 80 28 L 80 132', weight: 1.06, shimmerDash: '32 10' },
  { d: 'M 80 76 C 67 96, 52 112, 36 122', weight: 0.94 },
  { d: 'M 80 76 C 93 96, 108 112, 124 122', weight: 0.94 },
];

/** 未 (Wèi) — Yin Earth · Goat: Ripening branches balanced over a central trunk */
export function Wei({ p, gradUrl }: BaziSymbolGlyphProps) {
  return (
    <g>
      <BaziBrushPaths strokes={STROKES} p={p} gradUrl={gradUrl} baseWidth={9.8} />
      <EarthCrystalMotif x={80} y={24} scale={0.84} p={p} />
      <Star4 cx={123} cy={52} r={5.2} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
