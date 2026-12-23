import {
  ArchmageMiniCrown,
  NumerologyBrushPaths,
  type NumerologyGlyphProps,
} from './shared';

/** Master Number 11 — Master Illuminator: Twin celestial pillars bridged by a starlight lightning arc */
export function Number11({ p, gradUrl }: NumerologyGlyphProps) {
  return (
    <g>
      {/* Twin Pillars of Light */}
      <NumerologyBrushPaths
        p={p}
        gradUrl={gradUrl}
        baseWidth={12.5}
        strokes={[
          { d: 'M 47 58 L 60 46 L 60 118' },
          { d: 'M 47 118 L 72 118', weight: 0.85 },
          { d: 'M 87 58 L 100 46 L 100 118' },
          { d: 'M 87 118 L 112 118', weight: 0.85 },
        ]}
      />

      {/* Electric Starlight Bridge Arc Between the Twin Pillars */}
      <path
        d="M 60 78 L 76 72 L 84 84 L 100 78"
        stroke={p.spark}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="80" cy="78" r="5" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
      <circle cx="80" cy="78" r="2" fill="#FFFFFF" />

      {/* Royal Illuminator Crown Spanning the Twin Peaks */}
      <ArchmageMiniCrown x={80} y={32} scale={0.95} p={p} />
    </g>
  );
}
