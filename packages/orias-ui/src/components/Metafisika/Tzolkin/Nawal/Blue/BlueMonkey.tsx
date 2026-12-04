import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 11 · Chuen — Royal Cosmic Trickster Jester Crown & Magic Wand Swirl */
export function BlueMonkey({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Playful Spiral Illusion Ribbons */}
      <TzolkinAuroraRibbon
        d="M 44 106 C 58 134, 122 134, 136 104"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={4}
        opacity={0.86}
      />

      {/* Royal 3-Plume Jester-Magician Crown */}
      <path
        d="M 66 86 C 54 68, 44 62, 46 52 C 56 50, 68 62, 76 78 L 90 44 L 104 78 C 112 62, 124 50, 134 52 C 136 62, 126 68, 114 86 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="1.9"
      />
      <rect x="62" y="84" width="56" height="14" rx="6" fill={g.gold} stroke={p.deep} strokeWidth="1.7" />

      {/* Joyful Spirit Bells on Crown Tips */}
      <TzolkinJewel x={46} y={50} r={6} fill={g.gold} stroke={p.deep} />
      <TzolkinJewel x={90} y={42} r={6.8} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={134} y={50} r={6} fill={g.gold} stroke={p.deep} />

      {/* Diagonal Starlight Magic Baton & Prism Spark */}
      <line x1="58" y1="128" x2="122" y2="80" stroke={g.gold} strokeWidth="4.5" />
      <line x1="58" y1="128" x2="122" y2="80" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.6" />
      <Star4 cx={124} cy={78} r={10} fill={p.spark} stroke={p.deep} strokeWidth={1} />
      <TzolkinJewel x={90} y={91} r={5} fill={g.pearl} stroke={p.primary} />
      <Star4 cx={56} cy={126} r={5.5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
