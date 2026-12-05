import type { OriasTzolkinPalette } from '../../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../../shared';
import { TzolkinJewel, type TzolkinGradRefs } from '../sharedTzolkinArt';

export function BlueCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g stroke={p.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Tilted Celestial Brass Astrolabe Ring Around Main Observatory Dome */}
      <ellipse
        cx="110"
        cy="60"
        rx="44"
        ry="12"
        transform="rotate(-14 110 60)"
        fill="none"
        stroke={g.gold}
        strokeWidth="2.4"
      />

      {/* Side Mystic Wings */}
      <rect x="40" y="114" width="18" height="32" rx="4" fill={g.main} />
      <path d="M 40 114 A 9 9 0 0 1 58 114 Z" fill={g.gold} />
      <rect x="162" y="114" width="18" height="32" rx="4" fill={g.main} />
      <path d="M 162 114 A 9 9 0 0 1 180 114 Z" fill={g.gold} />

      {/* Twin Sapphire Observatory Towers */}
      <rect x="56" y="90" width="26" height="56" rx="5" fill={g.pearl} />
      <rect x="54" y="88" width="30" height="7" rx="2.5" fill={g.gold} />
      <path d="M 56 88 A 13 13 0 0 1 82 88 Z" fill={g.main} />
      <rect x="138" y="90" width="26" height="56" rx="5" fill={g.pearl} />
      <rect x="136" y="88" width="30" height="7" rx="2.5" fill={g.gold} />
      <path d="M 138 88 A 13 13 0 0 1 164 88 Z" fill={g.main} />

      {/* Central Grand Magic Observatory Keep */}
      <rect x="82" y="70" width="56" height="76" rx="6" fill="#FFFFFF" />
      <rect x="80" y="68" width="60" height="8" rx="3" fill={g.gold} />
      <path d="M 82 68 A 28 28 0 0 1 138 68 Z" fill={g.main} />
      <path d="M 96 68 A 14 28 0 0 1 124 68" stroke={g.gold} strokeOpacity="0.8" strokeWidth="1.5" fill="none" />
      <line x1="110" y1="40" x2="110" y2="26" stroke={g.gold} strokeWidth="2.4" />

      {/* Arcane Starlight Portal & Rose Window */}
      <circle cx="110" cy="94" r="11" fill={g.deep} stroke={g.gold} strokeWidth="1.8" />
      <Star4 cx={110} cy={94} r={6.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.75} />
      <path d="M 94 146 V 118 C 94 108, 126 108, 126 118 V 146 Z" fill={g.deep} stroke={g.gold} strokeWidth="2.2" />
      <TzolkinJewel x={110} y={128} r={5.5} fill={p.spark} stroke="#FFFFFF" />

      {/* Dome Starlight Finials */}
      <TzolkinJewel x={69} y={71} r={4.2} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={151} y={71} r={4.2} fill={p.spark} stroke={p.deep} />
      <Star4 cx={110} cy={22} r={8.5} fill={p.spark} stroke={p.deep} strokeWidth={0.9} />
    </g>
  );
}
