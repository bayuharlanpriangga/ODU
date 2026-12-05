import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 01 · Imix — Imperial Coiled Crimson Dragon Cradling the Pearl of Birth */
export function RedDragon({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Swirling Primordial Fire Ribbon */}
      <TzolkinAuroraRibbon
        d="M 44 114 C 38 72, 74 44, 110 50 C 142 56, 146 98, 126 122"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.78}
      />

      {/* Feathered Tail Fin & Dorsal Spines */}
      <path
        d="M 118 118 L 138 128 L 132 108 L 146 106 L 126 98 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />
      <path
        d="M 74 52 L 72 38 L 86 48 L 96 36 L 102 52 L 116 42 L 114 58"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />

      {/* Sculpted Coiled Dragon Body */}
      <path
        d="M 48 118 C 38 88, 56 54, 92 52 C 122 50, 140 72, 134 98 C 128 122, 102 132, 82 122 C 66 114, 66 92, 82 84 C 94 78, 110 86, 108 100"
        fill="none"
        stroke={p.deep}
        strokeWidth="19"
      />
      <path
        d="M 48 118 C 38 88, 56 54, 92 52 C 122 50, 140 72, 134 98 C 128 122, 102 132, 82 122 C 66 114, 66 92, 82 84 C 94 78, 110 86, 108 100"
        fill="none"
        stroke={g.main}
        strokeWidth="14"
      />
      {/* Pearlescent Underbelly Highlight */}
      <path
        d="M 50 112 C 44 88, 60 58, 92 56 C 118 54, 134 74, 128 96"
        fill="none"
        stroke={g.pearl}
        strokeWidth="4.2"
        strokeOpacity="0.72"
      />

      {/* Royal Dragon Head & Horns */}
      <path
        d="M 52 74 L 38 56 L 62 64 L 64 46 L 76 62 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />
      <path
        d="M 46 82 C 42 70, 56 60, 72 64 C 82 67, 84 78, 76 86 C 68 92, 52 92, 46 82 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="1.8"
      />
      {/* Friendly Luminous Eye & Cheek Bling */}
      <circle cx="62" cy="74" r="3.4" fill="#FFFFFF" />
      <circle cx="63" cy="74" r="1.8" fill={p.deep} />
      <circle cx="52" cy="80" r="2.2" fill={p.spark} fillOpacity="0.85" />

      {/* Central Luminous Pearl of Creation */}
      <circle cx="94" cy="100" r="13.5" fill={g.gold} stroke={p.deep} strokeWidth="1.6" />
      <TzolkinJewel x={94} y={100} r={9.5} fill={g.pearl} stroke={p.primary} />
      <Star4 cx={94} cy={100} r={5.2} fill={p.spark} stroke={p.deep} strokeWidth={0.7} />

      {/* Accent Starlight */}
      <Star4 cx={136} cy={58} r={6.5} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={48} cy={132} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
    </g>
  );
}
