import {
  ArchmageMiniCrown,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Numerology 1 — The Solar Pioneer: Radiant wand-pillar numeral crowned with a Solar Archmage Diadem */
export function Number1({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Solar Rays Behind Crown */}
      <g stroke={p.spark} strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <line x1="80" y1="22" x2="80" y2="14" />
        <line x1="64" y1="27" x2="58" y2="21" />
        <line x1="96" y1="27" x2="102" y2="21" />
      </g>

      {/* Bold Handcrafted Numeral 1 */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={15.5}
        strokes={[
          { d: 'M 62 56 L 80 42 L 80 120' },
          { d: 'M 60 120 L 100 120', weight: 0.9 },
        ]}
      />

      {/* Playful Archmage Solar Crown Perched on the Peak */}
      <ArchmageMiniCrown x={80} y={32} scale={0.86} rotate={-4} p={p} />

      {/* Sparking Wand Orb Accent */}
      <circle cx="58" cy="59" r="4.5" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
    </g>
  );
}
