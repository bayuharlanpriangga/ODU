import type { OriasTzolkinPalette } from '../../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../../shared';
import { TzolkinJewel, type TzolkinGradRefs } from '../sharedTzolkinArt';

export function RedCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g stroke={p.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Rising Golden Eastern Sun Halo Behind Citadel */}
      <path d="M 68 96 A 42 42 0 0 1 152 96 Z" fill={g.gold} stroke={p.primary} strokeWidth="1.6" />
      <path d="M 78 96 A 32 32 0 0 1 142 96" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.6" fill="none" />

      {/* Outer Stepped Terrace Wings & Fluttering Flame Pennants */}
      <path d="M 42 146 L 46 116 H 62 V 146 Z" fill={g.pearl} />
      <path d="M 158 146 V 116 H 174 L 178 146 Z" fill={g.pearl} />
      <path d="M 52 116 L 42 104 L 54 100 Z" fill={g.gold} stroke={p.deep} strokeWidth="1.3" />
      <path d="M 168 116 L 178 104 L 166 100 Z" fill={g.gold} stroke={p.deep} strokeWidth="1.3" />

      {/* Twin Crimson Flanking Turrets */}
      <rect x="58" y="84" width="24" height="62" rx="4" fill={g.pearl} />
      <rect x="58" y="84" width="24" height="8" rx="2" fill={g.gold} />
      <path d="M 54 84 L 70 50 L 86 84 Z" fill={g.main} />
      <rect x="138" y="84" width="24" height="62" rx="4" fill={g.pearl} />
      <rect x="138" y="84" width="24" height="8" rx="2" fill={g.gold} />
      <path d="M 134 84 L 150 50 L 166 84 Z" fill={g.main} />
      {/* Turret Lancet Windows */}
      <path d="M 67 108 V 99 C 67 96, 73 96, 73 99 V 108 Z" fill={g.main} />
      <path d="M 147 108 V 99 C 147 96, 153 96, 153 99 V 108 Z" fill={g.main} />

      {/* Grand Central Scarlet Keep */}
      <rect x="82" y="68" width="56" height="78" rx="5" fill={g.pearl} />
      <rect x="80" y="68" width="60" height="9" rx="3" fill={g.gold} />
      <path d="M 76 68 L 110 30 L 144 68 Z" fill={g.main} />
      <path d="M 88 66 L 110 38 L 132 66" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />

      {/* Rose Astrolabe Window & Turning Arch Gate */}
      <circle cx="110" cy="90" r="10.5" fill={g.gold} stroke={p.deep} strokeWidth="1.5" />
      <Star4 cx={110} cy={90} r={6} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
      <path d="M 94 146 V 116 C 94 104, 126 104, 126 116 V 146 Z" fill={g.deep} stroke={g.gold} strokeWidth="2.2" />
      <TzolkinJewel x={110} y={124} r={6.5} fill={p.spark} stroke="#FFFFFF" />

      {/* Spire Finials */}
      <TzolkinJewel x={70} y={46} r={4.5} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={150} y={46} r={4.5} fill={p.spark} stroke={p.deep} />
      <Star4 cx={110} cy={22} r={8.5} fill={p.spark} stroke={p.deep} strokeWidth={0.9} />
    </g>
  );
}
