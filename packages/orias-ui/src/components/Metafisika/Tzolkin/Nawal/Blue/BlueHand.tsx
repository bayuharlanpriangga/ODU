import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 07 · Manik — Lapis Healing Hand Cupping a Luminous Solar Lotus */
export function BlueHand({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Healing Energy Halo */}
      <circle cx="90" cy="72" r="24" fill={g.pearl} fillOpacity="0.65" stroke={g.gold} strokeWidth="1.8" strokeDasharray="4 4" />
      <TzolkinAuroraRibbon
        d="M 46 84 C 66 56, 114 56, 134 84"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.82}
      />

      {/* Sculpted Royal Healing Hand */}
      <path
        d="M 64 114 L 54 90 C 51 84, 58 80, 62 86 L 68 96 V 64 C 68 58, 76 58, 76 64 V 90 V 56 C 76 50, 84 50, 84 56 V 88 V 54 C 84 48, 92 48, 92 54 V 88 V 60 C 92 54, 100 54, 100 60 V 96 L 110 82 C 114 76, 121 82, 116 88 L 104 114 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="1.9"
      />

      {/* Gilded Sapphire Wrist Bangle */}
      <rect x="62" y="112" width="44" height="12" rx="5" fill={g.gold} stroke={p.deep} strokeWidth="1.7" />
      <TzolkinJewel x={84} y={118} r={4.2} fill={g.pearl} stroke={p.deep} />

      {/* Glowing Healing Mandala in Palm */}
      <circle cx="84" cy="96" r="12" fill={g.gold} stroke="#FFFFFF" strokeWidth="1.6" />
      <Star4 cx={84} cy={96} r={7.5} fill="#FFFFFF" stroke={p.deep} strokeWidth={0.8} />

      {/* Ascending Healing Sparks */}
      <Star4 cx={124} cy={62} r={6} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={52} cy={62} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
