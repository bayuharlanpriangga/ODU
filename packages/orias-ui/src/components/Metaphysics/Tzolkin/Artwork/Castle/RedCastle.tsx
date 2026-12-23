import type { OriasTzolkinPalette } from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../sharedTzolkinArt';

/**
 * Red Castle of Turning (Timur · Initiation)
 * 3-Tier Crimson Mayan Sun-Step Pyramid with Twin Flame Braziers & Central Golden Stairway
 */
export function RedCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g>
      {/* Tier 1 Wide Base Terrace */}
      <rect x="60" y="128" width="140" height="26" rx="6" fill={g.main} stroke={p.ink} strokeWidth="3" />
      <rect x="66" y="132" width="128" height="4" rx="2" fill="#FFFFFF" opacity="0.38" />
      {/* Tier 2 Mid Step Terrace */}
      <rect x="76" y="102" width="108" height="26" rx="6" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <rect x="82" y="106" width="96" height="4" rx="2" fill="#FFFFFF" opacity="0.72" />
      {/* Tier 3 Upper Sanctuary Platform */}
      <rect x="92" y="76" width="76" height="26" rx="6" fill={g.main} stroke={p.ink} strokeWidth="3" />
      {/* Crown Sun Temple Chamber */}
      <rect x="104" y="48" width="52" height="28" rx="6" fill={g.pearl} stroke={p.ink} strokeWidth="3" />
      <rect x="98" y="42" width="64" height="10" rx="5" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />
      {/* Radiant Solar Disc Crest on Roof */}
      <circle cx="130" cy="32" r="12" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />
      <circle cx="130" cy="32" r="4.2" fill="#FFFFFF" />
      {/* Sanctuary Arched Sun Door */}
      <path d="M 121 76 V 61 A 9 9 0 0 1 139 61 V 76 Z" fill={p.ink} />
      <circle cx="130" cy="63" r="3" fill={g.gold} />
      {/* Central Grand Golden Stairway */}
      <path
        d="M 116 76 H 144 L 152 154 H 108 Z"
        fill={g.gold}
        stroke={p.ink}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M 115 92 H 145 M 113 108 H 147 M 111 124 H 149 M 110 140 H 150" stroke={p.ink} strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      {/* Twin Flame Braziers on Tier 2 Wings */}
      <path d="M 84 102 C 80 94 84 86 88 82 C 92 86 96 94 92 102 Z" fill={g.gold} stroke={p.ink} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 168 102 C 164 94 168 86 172 82 C 176 86 180 94 176 102 Z" fill={g.gold} stroke={p.ink} strokeWidth="2.4" strokeLinejoin="round" />
    </g>
  );
}
