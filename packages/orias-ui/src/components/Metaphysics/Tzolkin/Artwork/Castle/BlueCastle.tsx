import type { OriasTzolkinPalette } from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../sharedTzolkinArt';

/**
 * Blue Castle of Burning (Barat · Transformation)
 * Sapphire-Cobalt Waterfall & Storm-Crystal Ziggurat
 */
export function BlueCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g>
      {/* Tier 1 Wide Ziggurat Base */}
      <path d="M 56 154 L 66 122 H 194 L 204 154 Z" fill={g.main} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
      {/* Tier 2 Mid Ziggurat */}
      <path d="M 74 122 L 84 92 H 176 L 186 122 Z" fill={g.pearl} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
      {/* Tier 3 Upper Ziggurat */}
      <path d="M 92 92 L 102 64 H 158 L 168 92 Z" fill={g.main} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />

      {/* Twin Luminous Ice-Energy Waterfalls Cascading Down Steps */}
      <rect x="88" y="92" width="12" height="62" rx="6" fill="#93D2FF" stroke={p.ink} strokeWidth="2.4" />
      <rect x="160" y="92" width="12" height="62" rx="6" fill="#93D2FF" stroke={p.ink} strokeWidth="2.4" />
      <line x1="92" y1="100" x2="92" y2="144" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <line x1="164" y1="100" x2="164" y2="144" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />

      {/* Floating Storm-Crystal Finial Crown */}
      <path
        d="M 130 22 L 146 44 L 130 66 L 114 44 Z"
        fill={g.gold}
        stroke={p.ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M 130 30 L 138 44 L 130 56 L 122 44 Z" fill="#FFFFFF" opacity="0.65" />

      {/* Central Portal Archway & Steps */}
      <path d="M 116 154 V 128 A 14 14 0 0 1 144 128 V 154 Z" fill={p.ink} stroke={g.gold} strokeWidth="2.8" />
      <path d="M 130 132 L 123 144 H 131 L 128 152 L 138 141 H 130 Z" fill={g.gold} />
      <circle cx="130" cy="78" r="6" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />
    </g>
  );
}
