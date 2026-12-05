import type { OriasTzolkinPalette } from '../../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../../shared';
import { TzolkinAuroraRibbon, TzolkinJewel, type TzolkinGradRefs } from '../sharedTzolkinArt';

export function WhiteCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g stroke={p.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Ethereal Crystal Aurora Bridges */}
      <TzolkinAuroraRibbon
        d="M 38 110 Q 110 74 182 110"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.6}
        opacity={0.86}
      />

      {/* Outer Alabaster Pavilion Galleries */}
      <rect x="44" y="114" width="20" height="32" rx="4" fill={g.pearl} />
      <path d="M 42 114 L 54 92 L 66 114 Z" fill={g.gold} />
      <rect x="156" y="114" width="20" height="32" rx="4" fill={g.pearl} />
      <path d="M 154 114 L 166 92 L 178 114 Z" fill={g.gold} />

      {/* Twin Crystal Needle Spires */}
      <rect x="64" y="84" width="22" height="62" rx="4" fill="#FFFFFF" />
      <rect x="62" y="84" width="26" height="7" rx="2.5" fill={g.gold} />
      <path d="M 62 84 L 75 46 L 88 84 Z" fill={p.midTint} />
      <rect x="134" y="84" width="22" height="62" rx="4" fill="#FFFFFF" />
      <rect x="132" y="84" width="26" height="7" rx="2.5" fill={g.gold} />
      <path d="M 132 84 L 145 46 L 158 84 Z" fill={p.midTint} />

      {/* Grand Central Alabaster Cathedral Sanctuary */}
      <rect x="86" y="64" width="48" height="82" rx="6" fill="#FFFFFF" />
      <rect x="84" y="64" width="52" height="8" rx="3" fill={g.gold} />
      <path d="M 82 64 L 110 26 L 138 64 Z" fill="#E5F4FF" />
      <path d="M 94 62 L 110 36 L 126 62" stroke={p.spark} strokeWidth="1.5" fill="none" />

      {/* Rose Prism Window & Arched Crossing Bridge Portal */}
      <circle cx="110" cy="86" r="10" fill="#E5F4FF" stroke={g.gold} strokeWidth="1.8" />
      <Star4 cx={110} cy={86} r={5.8} fill={p.spark} stroke={p.deep} strokeWidth={0.75} />
      <path d="M 94 146 V 114 C 94 102, 126 102, 126 114 V 146 Z" fill="#E5F4FF" stroke={p.spark} strokeWidth="2.2" />
      <path d="M 74 124 Q 110 98 146 124" stroke={g.gold} strokeWidth="2.4" fill="none" />

      {/* Finials */}
      <TzolkinJewel x={75} y={43} r={4.2} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={145} y={43} r={4.2} fill={p.spark} stroke={p.deep} />
      <Star4 cx={110} cy={18} r={8.5} fill={p.spark} stroke={p.deep} strokeWidth={0.9} />
    </g>
  );
}
