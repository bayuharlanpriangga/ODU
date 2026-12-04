import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 12 · Eb — Golden Chalice of Free Will & Radiant Wisdom Halo */
export function YellowHuman({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Radiant Enlightenment Halo */}
      <circle cx="90" cy="68" r="26" fill={g.pearl} fillOpacity="0.6" stroke={g.gold} strokeWidth="2.2" />
      <TzolkinAuroraRibbon
        d="M 46 88 Q 90 116 134 88"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.78}
      />

      {/* Gilded Chalice of Wisdom Vessel */}
      <path
        d="M 60 76 H 120 C 120 104, 102 114, 90 114 C 78 114, 60 104, 60 76 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="2"
      />
      <path d="M 90 114 V 128 M 68 132 H 112" stroke={p.deep} strokeWidth="4.5" />
      <path d="M 90 114 V 128 M 68 132 H 112" stroke={g.gold} strokeWidth="2.5" />

      {/* Sovereign Crown Orb Ascending From Chalice */}
      <circle cx="90" cy="64" r="13" fill={g.pearl} stroke={p.deep} strokeWidth="1.9" />
      <TzolkinJewel x={90} y={94} r={7} fill={p.spark} stroke="#FFFFFF" />
      <Star4 cx={90} cy={64} r={7.5} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />

      {/* Crown Constellation Sparks */}
      <Star4 cx={54} cy={52} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
      <Star4 cx={126} cy={52} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
    </g>
  );
}
