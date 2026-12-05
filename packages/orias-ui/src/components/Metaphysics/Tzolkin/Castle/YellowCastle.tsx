import type { OriasTzolkinPalette } from '../../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../../shared';
import { TzolkinJewel, type TzolkinGradRefs } from '../sharedTzolkinArt';

export function YellowCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g stroke={p.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Flanking Golden Torch Obelisks */}
      <path d="M 40 146 L 44 102 L 52 102 L 56 146 Z" fill={g.pearl} />
      <Star4 cx={48} cy={94} r={6} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
      <path d="M 164 146 L 168 102 L 176 102 L 180 146 Z" fill={g.pearl} />
      <Star4 cx={172} cy={94} r={6} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />

      {/* Four-Tiered Mayan-Orias Golden Sun Pyramid */}
      <rect x="46" y="124" width="128" height="22" rx="4" fill={g.gold} />
      <rect x="60" y="102" width="100" height="22" rx="4" fill="#FFE678" />
      <rect x="74" y="80" width="72" height="22" rx="4" fill={g.pearl} />

      {/* Golden Sun Temple Pavilion */}
      <rect x="88" y="52" width="44" height="28" rx="4" fill={g.gold} />
      <path d="M 84 52 L 94 36 L 102 46 L 110 28 L 118 46 L 126 36 L 136 52 Z" fill={g.pearl} stroke={p.deep} />
      <path d="M 102 80 V 64 C 102 58, 118 58, 118 64 V 80 Z" fill={p.deep} />

      {/* Monumental Grand Staircase with Balustrades */}
      <path d="M 94 146 L 100 80 H 120 L 126 146 Z" fill="#FFFCE6" stroke={p.deep} strokeWidth="1.8" />
      <line x1="99" y1="92" x2="121" y2="92" stroke={p.primary} />
      <line x1="98" y1="104" x2="122" y2="104" stroke={p.primary} />
      <line x1="97" y1="116" x2="123" y2="116" stroke={p.primary} />
      <line x1="96" y1="128" x2="124" y2="128" stroke={p.primary} />
      <line x1="95" y1="138" x2="125" y2="138" stroke={p.primary} />

      {/* Amethyst & Gold Jewels */}
      <TzolkinJewel x={110} y={66} r={5} fill={p.spark} stroke="#FFFFFF" />
      <TzolkinJewel x={66} y={135} r={4.5} fill={p.spark} stroke="#FFFFFF" />
      <TzolkinJewel x={154} y={135} r={4.5} fill={p.spark} stroke="#FFFFFF" />
      <Star4 cx={110} cy={18} r={8.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.9} />
    </g>
  );
}
