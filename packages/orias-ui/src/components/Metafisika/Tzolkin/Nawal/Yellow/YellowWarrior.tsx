import { Star4 } from '../../../shared';
import {
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 16 · Cib — Winged Imperial Shield of Courage & Fearless Star Crest */
export function YellowWarrior({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Winged Honor Crest Behind Shield */}
      <path
        d="M 64 76 C 48 64, 38 70, 42 82 C 50 84, 58 88, 64 92 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="1.6"
      />
      <path
        d="M 116 76 C 132 64, 142 70, 138 82 C 130 84, 122 88, 116 92 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="1.6"
      />

      {/* Sculpted Golden Shield of Intelligence */}
      <path
        d="M 62 56 L 90 46 L 118 56 V 92 C 118 114, 90 132, 90 132 C 90 132, 62 114, 62 92 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="2.1"
      />
      <path
        d="M 70 62 L 90 54 L 110 62 V 90 C 110 107, 90 122, 90 122 C 90 122, 70 107, 70 90 Z"
        fill={g.pearl}
        stroke={p.primary}
        strokeWidth="1.4"
      />

      {/* Courage Star & Spear Finial */}
      <Star4 cx={90} cy={88} r={14} fill={p.spark} stroke="#FFFFFF" strokeWidth={1.1} />
      <TzolkinJewel x={90} y={88} r={5.5} fill={g.gold} stroke={p.deep} />
      <TzolkinJewel x={90} y={54} r={4.5} fill={p.spark} stroke="#FFFFFF" />
      <Star4 cx={50} cy={52} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
      <Star4 cx={130} cy={52} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
    </g>
  );
}
