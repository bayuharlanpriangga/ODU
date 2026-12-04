import type { OriasTzolkinPalette } from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function GreenCastleArt({ p }: { p: OriasTzolkinPalette }) {
  return (
    <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Enchanted Matrix Ring Around Central Citadel */}
      <ellipse
        cx="110"
        cy="100"
        rx="72"
        ry="22"
        fill="none"
        stroke={p.primary}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      {/* Emerald Garden Spires */}
      <rect x="60" y="94" width="22" height="52" rx="6" fill={p.midTint} />
      <path d="M58 94 L71 64 L84 94 Z" fill={p.primary} />
      <rect x="138" y="94" width="22" height="52" rx="6" fill={p.midTint} />
      <path d="M136 94 L149 64 L162 94 Z" fill={p.primary} />
      <rect x="82" y="72" width="56" height="74" rx="8" fill="#FFFFFF" />
      <path d="M80 72 L110 36 L140 72 Z" fill={p.primary} />
      {/* 4-Color Directional Matrix Gems Floating Around Green Castle */}
      <circle cx="42" cy="84" r="5.5" fill="#D93829" stroke="#FFFFFF" strokeWidth="1.4" />
      <circle cx="62" cy="48" r="5.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
      <circle cx="158" cy="48" r="5.5" fill="#1D63D8" stroke="#FFFFFF" strokeWidth="1.4" />
      <circle cx="178" cy="84" r="5.5" fill="#FFD426" stroke="#854D0E" strokeWidth="1.4" />
      {/* Glowing Heart Gate */}
      <path d="M96 146 V112 C96 102 124 102 124 112 V146 Z" fill={p.midTint} stroke={p.primary} />
      <Star4 cx={110} cy={120} r={7} fill={p.spark} stroke={p.deep} />
      <Star4 cx={110} cy={26} r={8} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
