import type { OriasTzolkinPalette } from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function BlueCastleArt({ p }: { p: OriasTzolkinPalette }) {
  return (
    <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Arcane Sapphire Observatory Domes */}
      <rect x="56" y="96" width="26" height="50" rx="5" fill={p.midTint} />
      <path d="M56 96 A13 13 0 0 1 82 96 Z" fill={p.primary} />
      <rect x="138" y="96" width="26" height="50" rx="5" fill={p.midTint} />
      <path d="M138 96 A13 13 0 0 1 164 96 Z" fill={p.primary} />
      {/* Central Magic Keep & Celestial Dome */}
      <rect x="82" y="76" width="56" height="70" rx="6" fill="#FFFFFF" />
      <path d="M82 76 A28 28 0 0 1 138 76 Z" fill={p.primary} />
      <line x1="110" y1="48" x2="110" y2="34" stroke={p.deep} strokeWidth="2.2" />
      <Star4 cx={110} cy={30} r={8} fill={p.spark} stroke={p.deep} />
      {/* Glowing Portal Window & Arch */}
      <circle cx="110" cy="96" r="10" fill={p.midTint} stroke={p.primary} />
      <path d="M96 146 V120 C96 112 124 112 124 120 V146 Z" fill={p.deep} />
      <Star4 cx={110} cy={96} r={5} fill={p.spark} />
    </g>
  );
}
