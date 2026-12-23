import type { OriasTzolkinPalette } from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../sharedTzolkinArt';

/**
 * White Castle of Crossing (Utara · Refinement)
 * Alabaster-Pearl Wind Observatory Temple with Twin Sky Spires & Ik Breath Portal
 */
export function WhiteCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g>
      {/* Left & Right Slender Sky Observatory Spires */}
      <rect x="64" y="88" width="24" height="66" rx="6" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <path d="M 60 88 L 76 58 L 92 88 Z" fill={g.main} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="76" cy="54" r="5" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />

      <rect x="172" y="88" width="24" height="66" rx="6" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <path d="M 168 88 L 184 58 L 200 88 Z" fill={g.main} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="184" cy="54" r="5" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />

      {/* Central Stepped Alabaster Sanctuary */}
      <rect x="86" y="108" width="88" height="46" rx="7" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <rect x="98" y="76" width="64" height="34" rx="6" fill={g.main} stroke={p.ink} strokeWidth="3" />
      {/* Crowned Wind Observatory Dome */}
      <path d="M 104 76 A 26 26 0 0 1 156 76 Z" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <path d="M 130 50 V 32" stroke={p.ink} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 130 24 L 136 34 L 130 44 L 124 34 Z" fill={g.gold} stroke={p.ink} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Carved Mayan T-Shaped Ik Wind Portal */}
      <path
        d="M 114 118 H 146 V 130 H 138 V 154 H 122 V 130 H 114 Z"
        fill={p.ink}
        stroke={g.gold}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Glowing Crystal Windows */}
      <circle cx="130" cy="92" r="7.5" fill={g.gold} stroke={p.ink} strokeWidth="2.4" />
      <circle cx="76" cy="112" r="4.5" fill={g.gold} stroke={p.ink} strokeWidth="2" />
      <circle cx="184" cy="112" r="4.5" fill={g.gold} stroke={p.ink} strokeWidth="2" />
    </g>
  );
}
