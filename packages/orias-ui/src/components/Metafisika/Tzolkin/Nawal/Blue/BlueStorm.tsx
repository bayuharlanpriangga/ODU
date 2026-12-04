import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 19 · Cauac — Cosmic Typhoon Vortex, Pearl Cloud Cushions & Golden Lightning */
export function BlueStorm({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Swirling Catalytic Vortex Rings */}
      <TzolkinAuroraRibbon
        d="M 46 82 C 62 114, 118 114, 134 82"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={4}
        opacity={0.86}
      />
      <TzolkinAuroraRibbon
        d="M 52 104 C 68 128, 112 128, 128 104"
        colorA={p.primary}
        colorB={p.spark}
        width={3.4}
        opacity={0.78}
      />

      {/* Sculpted Pearl Cloud Crown */}
      <path
        d="M 50 76 C 42 76, 38 70, 42 62 C 45 56, 54 54, 60 58 C 66 44, 88 42, 98 54 C 108 46, 126 50, 128 62 C 136 62, 140 70, 134 76 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="2"
      />

      {/* Radiant Golden Catalytic Lightning Bolt */}
      <path
        d="M 96 68 L 76 96 H 92 L 82 132 L 114 90 H 96 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.9"
      />
      <TzolkinJewel x={94} y={94} r={5.5} fill={g.main} stroke="#FFFFFF" />

      {/* Electric Raindrops & Starlight */}
      <Star4 cx={56} cy={120} r={6} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={126} cy={118} r={6} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <TzolkinJewel x={62} y={64} r={4.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
