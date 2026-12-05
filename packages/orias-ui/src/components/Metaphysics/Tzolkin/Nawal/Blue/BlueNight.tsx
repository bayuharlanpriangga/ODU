import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 03 · Akbal — Midnight Sanctuary Portal, Nebula Crescent & Dream Key */
export function BlueNight({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Dream Sanctuary Celestial Arch */}
      <path
        d="M 52 128 V 82 C 52 54, 128 54, 128 82 V 128 Z"
        fill={g.deep}
        stroke={g.gold}
        strokeWidth="2.4"
      />
      <path
        d="M 60 124 V 84 C 60 64, 120 64, 120 84 V 124 Z"
        fill={g.main}
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Swirling Stardust Ribbon Inside Dream Realm */}
      <TzolkinAuroraRibbon
        d="M 48 118 Q 90 96 132 118"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.2}
        opacity={0.84}
      />

      {/* Luminous Golden Dream Crescent */}
      <path
        d="M 98 68 C 80 70, 68 84, 70 100 C 72 114, 88 122, 104 114 C 92 114, 84 104, 84 92 C 84 80, 90 72, 98 68 Z"
        fill={g.gold}
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />

      {/* Suspended Intuition Eye & Star */}
      <circle cx="106" cy="92" r="9.5" fill={g.pearl} stroke={g.gold} strokeWidth="1.8" />
      <Star4 cx={106} cy={92} r={5.5} fill={p.spark} stroke={p.deep} strokeWidth={0.7} />

      {/* Threshold Base & Portal Finial */}
      <rect x="44" y="124" width="92" height="10" rx="4" fill={g.gold} stroke={p.deep} strokeWidth="1.6" />
      <TzolkinJewel x={90} y={54} r={5.5} fill={p.spark} stroke={p.deep} />
      <Star4 cx={66} cy={80} r={4.5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.7} />
      <Star4 cx={126} cy={52} r={5.5} fill={p.spark} stroke={p.deep} strokeWidth={0.75} />
    </g>
  );
}
