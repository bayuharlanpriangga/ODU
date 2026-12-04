import { Star4 } from '../../../shared';
import {
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 18 · Etznab — Faceted Diamond Truth Mirror in Gilded Octagonal Bezel */
export function WhiteMirror({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Outer Gilded Octagonal Mirror Frame */}
      <polygon
        points="90,40 124,54 138,90 124,126 90,140 56,126 42,90 56,54"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="2"
      />

      {/* Inner Crystalline Mirror Surface */}
      <polygon
        points="90,48 118,60 130,90 118,120 90,132 62,120 50,90 62,60"
        fill={g.pearl}
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />

      {/* Prismatic Facet Cut Lines */}
      <polygon
        points="90,58 112,68 120,90 112,112 90,122 68,112 60,90 68,68"
        fill="#FFFFFF"
        fillOpacity="0.65"
        stroke={p.spark}
        strokeWidth="1.4"
      />
      <path
        d="M 66 72 L 108 114 M 76 62 L 118 104 M 90 58 L 90 122 M 60 90 L 120 90"
        stroke={p.spark}
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />

      {/* Central Truth Star Core */}
      <Star4 cx={90} cy={90} r={14} fill={p.spark} stroke={p.deep} strokeWidth={1.2} />
      <TzolkinJewel x={90} y={90} r={5} fill="#FFFFFF" stroke={p.deep} />

      {/* Cardinal Bezel Cabochons */}
      <TzolkinJewel x={90} y={44} r={4.5} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={136} y={90} r={4.5} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={90} y={136} r={4.5} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={44} y={90} r={4.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
