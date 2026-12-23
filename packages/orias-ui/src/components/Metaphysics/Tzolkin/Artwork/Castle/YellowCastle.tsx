import type { OriasTzolkinPalette } from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../sharedTzolkinArt';

/**
 * Yellow Castle of Giving (Selatan · Ripening)
 * Golden Solar Harvest Temple with Blossoming Lotus Pillars & Sunburst Rotunda
 */
export function YellowCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g>
      {/* Radiant Golden Sunburst Halo Behind Rotunda */}
      <circle cx="130" cy="64" r="34" fill={g.gold} opacity="0.32" />

      {/* Broad Golden Stepped Plinth */}
      <rect x="58" y="130" width="144" height="24" rx="6" fill={g.gold} stroke={p.ink} strokeWidth="3" />
      <rect x="74" y="106" width="112" height="24" rx="6" fill={g.pearl} stroke={p.ink} strokeWidth="3" />

      {/* 4 Sculpted Golden Lotus Columns */}
      <rect x="82" y="72" width="14" height="36" rx="5" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />
      <rect x="108" y="72" width="14" height="36" rx="5" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />
      <rect x="138" y="72" width="14" height="36" rx="5" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />
      <rect x="164" y="72" width="14" height="36" rx="5" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />

      {/* Curved Harvest Roof & Solar Crown */}
      <rect x="74" y="64" width="112" height="12" rx="6" fill={g.main} stroke={p.ink} strokeWidth="3" />
      <path d="M 94 64 C 98 38 162 38 166 64 Z" fill={g.gold} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="130" cy="34" r="11" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />
      <circle cx="127" cy="31" r="3.2" fill="#FFFFFF" />

      {/* Central Golden Harvest Arch & Steps */}
      <path d="M 118 154 V 124 A 12 12 0 0 1 142 124 V 154 Z" fill={p.ink} stroke={g.gold} strokeWidth="2.6" />
      <path d="M 130 130 L 134 139 L 130 148 L 126 139 Z" fill={g.gold} />
    </g>
  );
}
