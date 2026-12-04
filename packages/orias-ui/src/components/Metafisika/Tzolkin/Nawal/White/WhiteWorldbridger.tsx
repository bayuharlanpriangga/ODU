import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 06 · Cimi — Twin Pearl Archways & Rainbow Crystal Bridge */
export function WhiteWorldbridger({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Starlight Bridge Arc */}
      <TzolkinAuroraRibbon
        d="M 48 106 Q 90 54 132 106"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={4.6}
        opacity={0.92}
      />

      {/* Left & Right Celestial Gateway Torii Pillars */}
      <path
        d="M 46 126 V 84 C 46 76, 62 76, 62 84 V 126 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="1.8"
      />
      <path
        d="M 118 126 V 84 C 118 76, 134 76, 134 84 V 126 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="1.8"
      />
      <rect x="42" y="122" width="24" height="8" rx="3" fill={g.gold} stroke={p.deep} strokeWidth="1.5" />
      <rect x="114" y="122" width="24" height="8" rx="3" fill={g.gold} stroke={p.deep} strokeWidth="1.5" />

      {/* Gilded Crystal Bridge Deck */}
      <path
        d="M 52 106 Q 90 88 128 106 L 124 114 Q 90 98 56 114 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.6"
      />

      {/* Luminous Infinity Key Halo at Zenith */}
      <circle cx="90" cy="64" r="14" fill={g.pearl} stroke={g.gold} strokeWidth="2.4" />
      <path
        d="M 80 64 C 80 58, 86 58, 90 64 C 94 70, 100 70, 100 64 C 100 58, 94 58, 90 64 C 86 70, 80 70, 80 64 Z"
        fill="none"
        stroke={p.spark}
        strokeWidth="2.4"
      />

      {/* Corner Gems & Sparks */}
      <TzolkinJewel x={54} y={76} r={4.8} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={126} y={76} r={4.8} fill={p.spark} stroke={p.deep} />
      <Star4 cx={90} cy={124} r={6.5} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
    </g>
  );
}
