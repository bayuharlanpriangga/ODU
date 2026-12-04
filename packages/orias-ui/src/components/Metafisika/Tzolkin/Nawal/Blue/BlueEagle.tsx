import { Star4 } from '../../../shared';
import {
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 15 · Men — Imperial Soaring Sapphire Eagle & Golden Solar Horizon Ring */
export function BlueEagle({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Golden Vision Sun Halo Behind Eagle */}
      <circle cx="90" cy="84" r="32" fill={g.pearl} fillOpacity="0.45" stroke={g.gold} strokeWidth="2.4" />

      {/* Layered Spread Royal Wings */}
      <path
        d="M 86 86 C 68 58, 42 54, 38 66 C 46 72, 56 76, 68 82 C 48 80, 40 88, 44 96 C 58 98, 72 96, 86 96 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="1.8"
      />
      <path
        d="M 94 86 C 112 58, 138 54, 142 66 C 134 72, 124 76, 112 82 C 132 80, 140 88, 136 96 C 122 98, 108 96, 94 96 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="1.8"
      />

      {/* Golden Wing Edge Highlights */}
      <path d="M 44 66 Q 64 68 82 84 M 136 66 Q 116 68 98 84" stroke={g.gold} strokeWidth="2" fill="none" />

      {/* Sculpted Eagle Body, Tail Plume & Crowned Head */}
      <path
        d="M 82 100 L 76 130 L 90 124 L 104 130 L 98 100 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.6"
      />
      <ellipse cx="90" cy="88" rx="12" ry="18" fill={g.pearl} stroke={p.deep} strokeWidth="1.8" />
      <path d="M 80 70 L 90 52 L 100 70 Z" fill={g.gold} stroke={p.deep} strokeWidth="1.5" />
      <path d="M 86 68 L 96 64 L 90 74 Z" fill={p.spark} stroke={p.deep} strokeWidth="1.1" />

      {/* Third-Eye Vision Jewel */}
      <TzolkinJewel x={90} y={88} r={6.5} fill={g.main} stroke={g.gold} />
      <Star4 cx={90} cy={44} r={7} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={52} cy={122} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
      <Star4 cx={128} cy={122} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
