import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 05 · Chicchan — Crowned Feathered Kundalini Serpent of Living Fire */
export function RedSerpent({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Radiant Flame Energy Ribbon */}
      <TzolkinAuroraRibbon
        d="M 52 128 C 36 98, 144 82, 128 52"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.8}
        opacity={0.76}
      />

      {/* Feathered Plume Tail */}
      <path
        d="M 60 132 L 42 138 L 52 124 L 40 116 L 58 118 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />

      {/* Sinuous Double-Curve Serpent Body */}
      <path
        d="M 60 128 C 84 134, 126 122, 124 102 C 122 84, 58 92, 58 72 C 58 54, 92 48, 114 56"
        fill="none"
        stroke={p.deep}
        strokeWidth="18"
      />
      <path
        d="M 60 128 C 84 134, 126 122, 124 102 C 122 84, 58 92, 58 72 C 58 54, 92 48, 114 56"
        fill="none"
        stroke={g.main}
        strokeWidth="13.5"
      />
      {/* Golden Scale Chevron Markings */}
      <path
        d="M 78 128 L 82 121 L 88 128 M 104 118 L 108 111 L 114 117 M 76 80 L 82 74 L 86 81"
        fill="none"
        stroke={g.gold}
        strokeWidth="2.4"
      />

      {/* Solar Plumed Crown */}
      <path
        d="M 102 48 L 108 32 L 116 44 L 126 32 L 128 48 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />

      {/* Majestic Sculpted Serpent Head */}
      <path
        d="M 100 54 C 102 42, 124 42, 134 52 C 140 58, 136 68, 122 70 C 110 72, 98 64, 100 54 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="1.8"
      />
      {/* Luminous Eye & Whisker */}
      <circle cx="118" cy="54" r="3.4" fill="#FFFFFF" />
      <circle cx="119" cy="54" r="1.8" fill={p.deep} />
      <path d="M 136 58 Q 144 55 146 61" stroke={p.spark} strokeWidth="2.2" fill="none" />

      {/* Twin Energy Chakras */}
      <TzolkinJewel x={91} y={90} r={8.5} fill={g.gold} stroke={p.deep} />
      <TzolkinJewel x={68} y={108} r={5} fill={g.pearl} stroke={p.primary} />

      <Star4 cx={48} cy={58} r={6} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={136} cy={126} r={5.5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
