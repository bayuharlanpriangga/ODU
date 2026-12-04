import { Star4 } from '../../../shared';
import {
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 08 · Lamat — Imperial 8-Pointed Venus Harmonic Star Mandala */
export function YellowStar({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Concentric Celestial Harmony Rings */}
      <circle cx="90" cy="90" r="38" fill="none" stroke={g.gold} strokeWidth="2" />
      <circle cx="90" cy="90" r="28" fill="none" stroke={p.spark} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 4" />

      {/* Secondary Diagonal Diamond Star Layer */}
      <path
        d="M 60 60 L 90 76 L 120 60 L 104 90 L 120 120 L 90 104 L 60 120 L 76 90 Z"
        fill={p.spark}
        stroke={p.deep}
        strokeWidth="1.6"
      />

      {/* Primary Imperial Golden 4-Point Compass Star */}
      <path
        d="M 90 40 L 100 80 L 140 90 L 100 100 L 90 140 L 80 100 L 40 90 L 80 80 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.9"
      />

      {/* Faceted Diamond Heart & Constellation Jewels */}
      <circle cx="90" cy="90" r="12" fill={g.pearl} stroke={p.deep} strokeWidth="1.6" />
      <Star4 cx={90} cy={90} r={7.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
      <TzolkinJewel x={62} y={62} r={4.5} fill={g.gold} stroke={p.deep} />
      <TzolkinJewel x={118} y={62} r={4.5} fill={g.gold} stroke={p.deep} />
      <TzolkinJewel x={62} y={118} r={4.5} fill={g.gold} stroke={p.deep} />
      <TzolkinJewel x={118} y={118} r={4.5} fill={g.gold} stroke={p.deep} />
    </g>
  );
}
