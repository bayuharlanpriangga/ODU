import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 10 · Oc — Royal Winged Heart Crest & Loyal Celestial Guardian Hound */
export function WhiteDog({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Radiant Heartbeat Ribbon */}
      <TzolkinAuroraRibbon
        d="M 42 96 Q 90 144 138 96"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.78}
      />

      {/* Winged Gilded Heart Crest Behind Guardian */}
      <path
        d="M 60 76 C 46 66, 38 78, 46 90 C 52 94, 60 94, 64 90"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />
      <path
        d="M 120 76 C 134 66, 142 78, 134 90 C 128 94, 120 94, 116 90"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />
      <path
        d="M 90 128 C 90 128, 56 106, 56 82 C 56 66, 76 62, 90 76 C 104 62, 124 66, 124 82 C 124 106, 90 128, 90 128 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="2"
      />

      {/* Cute-Majestic Alabaster Guardian Dog Head */}
      <path d="M 68 72 L 62 46 L 80 62 Z" fill={g.pearl} stroke={p.deep} strokeWidth="1.8" />
      <path d="M 112 72 L 118 46 L 100 62 Z" fill={g.pearl} stroke={p.deep} strokeWidth="1.8" />
      <circle cx="90" cy="84" r="22" fill="#FFFFFF" stroke={p.deep} strokeWidth="2" />

      {/* Warm Playful Facial Features */}
      <circle cx="81" cy="80" r="3.2" fill={p.deep} />
      <circle cx="99" cy="80" r="3.2" fill={p.deep} />
      <circle cx="80" cy="79" r="1.1" fill="#FFFFFF" />
      <circle cx="98" cy="79" r="1.1" fill="#FFFFFF" />
      <path d="M 86 89 L 94 89 L 90 94 Z" fill={p.deep} />
      <path d="M 82 95 Q 90 100 98 95" stroke={p.deep} strokeWidth="1.8" fill="none" />

      {/* Sapphire Heart Collar Jewel */}
      <TzolkinJewel x={90} y={114} r={7.2} fill={p.spark} stroke={p.deep} />
      <Star4 cx={54} cy={52} r={5.5} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={126} cy={52} r={5.5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
