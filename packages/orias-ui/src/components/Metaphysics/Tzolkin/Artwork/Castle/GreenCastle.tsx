import type { OriasTzolkinPalette } from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../sharedTzolkinArt';

/**
 * Green Castle of Enchantment (Tengah · Synchronization)
 * Central Emerald-Jade Tree-of-Life Citadel with Crystal Sanctuary Dome & Twin Guardian Wings
 */
export function GreenCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g>
      {/* Twin Enchanted Jade Wing Pavilions */}
      <rect x="54" y="114" width="38" height="40" rx="7" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <path d="M 50 114 L 73 92 L 96 114 Z" fill={g.main} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />

      <rect x="168" y="114" width="38" height="40" rx="7" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <path d="M 164 114 L 187 92 L 210 114 Z" fill={g.main} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />

      {/* Central Emerald Stepped Citadel */}
      <rect x="84" y="102" width="92" height="52" rx="8" fill={g.main} stroke={p.ink} strokeWidth="3" />
      <rect x="96" y="72" width="68" height="32" rx="7" fill={g.pearl} stroke={p.ink} strokeWidth="3" />

      {/* Enchanted Crystal Sanctuary Dome */}
      <path d="M 102 72 A 28 28 0 0 1 158 72 Z" fill={g.main} stroke={p.ink} strokeWidth="3" />
      <path d="M 114 60 A 18 18 0 0 1 134 50" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" opacity="0.82" />
      {/* Crown Lotus Finial */}
      <path d="M 130 22 L 139 36 L 130 48 L 121 36 Z" fill={g.gold} stroke={p.ink} strokeWidth="2.6" strokeLinejoin="round" />

      {/* Central Jade Portal Arch & Tree-of-Life Gem */}
      <path d="M 114 154 V 122 A 16 16 0 0 1 146 122 V 154 Z" fill={p.ink} stroke={g.gold} strokeWidth="3" />
      <circle cx="130" cy="126" r="6" fill={g.gold} />
      <path d="M 130 132 V 150 M 122 140 L 130 134 L 138 140" stroke={g.gold} strokeWidth="2.4" strokeLinecap="round" />

      {/* Golden Windows on Wing Pavilions */}
      <circle cx="73" cy="132" r="5.5" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />
      <circle cx="187" cy="132" r="5.5" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />
      <circle cx="130" cy="88" r="6.5" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />
    </g>
  );
}
