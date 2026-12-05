import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 02 · Ik — Pearl-Winged Zephyr Spirit & Maya Breath Vortex */
export function WhiteWind({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Swirling Azure Breath Streams */}
      <TzolkinAuroraRibbon
        d="M 42 74 C 66 56, 114 56, 134 72 C 142 78, 136 90, 122 88"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={4}
        opacity={0.85}
      />
      <TzolkinAuroraRibbon
        d="M 136 108 C 114 126, 66 126, 46 110 C 38 104, 44 92, 58 94"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.78}
      />

      {/* Sculpted Symmetrical Pearl Wings */}
      <path
        d="M 86 88 C 66 70, 44 74, 42 88 C 52 90, 62 94, 72 98 C 56 98, 48 106, 52 114 C 66 114, 78 108, 88 98 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="1.7"
      />
      <path
        d="M 94 88 C 114 70, 136 74, 138 88 C 128 90, 118 94, 108 98 C 124 98, 132 106, 128 114 C 114 114, 102 108, 92 98 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="1.7"
      />

      {/* Central Maya Ik Breath Emblem Medallion */}
      <circle cx="90" cy="90" r="17" fill={g.gold} stroke={p.deep} strokeWidth="1.8" />
      <path
        d="M 80 82 H 100 V 88 H 93 V 100 H 87 V 88 H 80 Z"
        fill="#FFFFFF"
        stroke={p.deep}
        strokeWidth="1.4"
      />

      {/* Zephyr Pearls & Starlight */}
      <TzolkinJewel x={90} y={54} r={5.5} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={90} y={126} r={5.5} fill={g.pearl} stroke={p.primary} />
      <Star4 cx={128} cy={54} r={6} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={52} cy={126} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
