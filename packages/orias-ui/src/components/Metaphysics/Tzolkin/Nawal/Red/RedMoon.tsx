import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 09 · Muluc — Ruby Crescent Cradle & Cosmic Water-Drop Chalice */
export function RedMoon({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Concentric Lunar Ripple Rings */}
      <circle cx="90" cy="94" r="44" stroke={p.border} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="5 5" fill="none" />
      <circle cx="90" cy="94" r="33" stroke={g.gold} strokeOpacity="0.72" strokeWidth="1.5" fill="none" />

      {/* Flowing Tide Ribbon */}
      <TzolkinAuroraRibbon
        d="M 42 114 Q 90 144 138 112"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.78}
      />

      {/* Sculpted Crimson Lunar Crescent */}
      <path
        d="M 106 46 C 72 48, 46 74, 48 104 C 50 132, 80 146, 114 134 C 92 134, 76 118, 76 94 C 76 70, 90 54, 106 46 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="2"
      />
      <path
        d="M 96 54 C 74 60, 62 78, 62 98"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="3"
        fill="none"
      />

      {/* Sacred Living Water Drop (Muluc Essence) */}
      <path
        d="M 106 66 C 106 66, 128 92, 128 106 C 128 119, 118 128, 106 128 C 94 128, 84 119, 84 106 C 84 92, 106 66, 106 66 Z"
        fill={g.pearl}
        stroke={g.gold}
        strokeWidth="2.4"
      />
      <path
        d="M 96 102 C 96 96, 102 84, 106 78"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        fill="none"
      />

      {/* Floating Tide Pearls & Spark */}
      <TzolkinJewel x={106} y={108} r={7} fill={g.gold} stroke={p.deep} />
      <TzolkinJewel x={132} y={76} r={5} fill={g.pearl} stroke={p.primary} />
      <Star4 cx={126} cy={52} r={6.5} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={56} cy={56} r={4.8} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.7} />
    </g>
  );
}
