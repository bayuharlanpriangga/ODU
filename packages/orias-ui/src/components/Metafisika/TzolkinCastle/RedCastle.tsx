import type { OriasTzolkinPalette } from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function RedCastleArt({ p }: { p: OriasTzolkinPalette }) {
  return (
    <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Rising Eastern Sun Behind Red Citadel */}
      <path d="M74 96 A36 36 0 0 1 146 96" fill="#FFD426" stroke={p.primary} strokeWidth="1.6" />
      {/* Twin Flame Towers & Central Keep */}
      <rect x="58" y="88" width="24" height="58" rx="4" fill="#FFFFFF" />
      <path d="M54 88 L70 58 L86 88 Z" fill={p.primary} />
      <rect x="138" y="88" width="24" height="58" rx="4" fill="#FFFFFF" />
      <path d="M134 88 L150 58 L166 88 Z" fill={p.primary} />
      <rect x="82" y="76" width="56" height="70" rx="5" fill={p.softBg} />
      <path d="M78 76 L110 42 L142 76 Z" fill={p.primary} />
      {/* Turning Astrolabe Gate */}
      <path d="M96 146 V116 C96 106 124 106 124 116 V146 Z" fill={p.deep} />
      <circle cx="110" cy="122" r="7" fill={p.spark} stroke="none" />
      <Star4 cx={110} cy={32} r={7.5} fill="#FFD426" stroke={p.deep} />
    </g>
  );
}
