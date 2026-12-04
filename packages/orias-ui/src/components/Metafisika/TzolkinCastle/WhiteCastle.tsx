import type { OriasTzolkinPalette } from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function WhiteCastleArt({ p }: { p: OriasTzolkinPalette }) {
  return (
    <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Floating Cloud Ribbons */}
      <path d="M32 64 Q48 54 64 64 M156 64 Q172 54 188 64" stroke="#93D2FF" strokeWidth="2.4" />
      {/* Tall Alabaster Crystal Spire Fortress */}
      <rect x="64" y="92" width="22" height="54" rx="4" fill="#FFFFFF" />
      <path d="M62 92 L75 64 L88 92 Z" fill={p.midTint} />
      <rect x="134" y="92" width="22" height="54" rx="4" fill="#FFFFFF" />
      <path d="M132 92 L145 64 L158 92 Z" fill={p.midTint} />
      <rect x="86" y="68" width="48" height="78" rx="6" fill="#FFFFFF" />
      <path d="M84 68 L110 34 L136 68 Z" fill="#E5F4FF" />
      {/* Arched Crossing Crystal Bridge Gate */}
      <path d="M94 146 V114 C94 102 126 102 126 114 V146 Z" fill="#E5F4FF" stroke={p.spark} />
      <path d="M74 122 Q110 98 146 122" stroke={p.spark} strokeWidth="2.4" fill="none" />
      <Star4 cx={110} cy={26} r={7.5} fill={p.spark} stroke={p.deep} />
    </g>
  );
}
