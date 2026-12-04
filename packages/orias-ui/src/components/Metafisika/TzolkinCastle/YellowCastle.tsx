import type { OriasTzolkinPalette } from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function YellowCastleArt({ p }: { p: OriasTzolkinPalette }) {
  return (
    <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Mayan-Orias Golden Stepped Sun Pyramid Palace */}
      <rect x="46" y="124" width="128" height="22" rx="5" fill="#FFD426" />
      <rect x="62" y="102" width="96" height="22" rx="5" fill="#FFE678" />
      <rect x="78" y="80" width="64" height="22" rx="5" fill="#FFFFFF" />
      {/* Crown Temple Top */}
      <rect x="90" y="54" width="40" height="26" rx="5" fill="#FFD426" />
      <path
        d="M86 54 L94 40 L102 48 L110 34 L118 48 L126 40 L134 54 Z"
        fill="#FFFFFF"
        stroke={p.deep}
      />
      {/* Central Grand Staircase */}
      <path d="M98 146 L102 80 H118 L122 146 Z" fill="#FFFCE6" />
      <line x1="101" y1="96" x2="119" y2="96" stroke={p.primary} />
      <line x1="100" y1="112" x2="120" y2="112" stroke={p.primary} />
      <line x1="99" y1="128" x2="121" y2="128" stroke={p.primary} />
      <Star4 cx={110} cy={24} r={7.5} fill={p.spark} stroke="#FFFFFF" />
    </g>
  );
}
