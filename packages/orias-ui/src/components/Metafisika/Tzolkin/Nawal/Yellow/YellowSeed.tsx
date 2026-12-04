import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 04 · Kan — Blossoming Imperial Gold Seed Chalice & Luminous Sprout */
export function YellowSeed({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Flowering Growth Aura */}
      <TzolkinAuroraRibbon
        d="M 46 116 Q 90 138 134 116"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.78}
      />

      {/* Blossoming Outer Lotus Leaves */}
      <path
        d="M 88 124 C 66 122, 46 106, 46 86 C 64 88, 78 98, 88 116 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.8"
      />
      <path
        d="M 92 124 C 114 122, 134 106, 134 86 C 116 88, 102 98, 92 116 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.8"
      />

      {/* Sculpted Golden Seed Vessel */}
      <path
        d="M 90 50 C 112 68, 114 108, 90 128 C 66 108, 68 68, 90 50 Z"
        fill={g.pearl}
        stroke={p.deep}
        strokeWidth="2"
      />
      <path
        d="M 90 58 C 104 72, 104 102, 90 118 C 76 102, 76 72, 90 58 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.4"
      />

      {/* Amethyst-Gold Consciousness Core & Top Sprout */}
      <TzolkinJewel x={90} y={90} r={8.5} fill={p.spark} stroke="#FFFFFF" />
      <Star4 cx={90} cy={90} r={4.5} fill="#FFFFFF" stroke={p.deep} strokeWidth={0.7} />
      <Star4 cx={90} cy={42} r={7} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.9} />
      <Star4 cx={54} cy={62} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
      <Star4 cx={126} cy={62} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
