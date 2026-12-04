import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function renderRedNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette
) {
  switch (nawal.id) {
    case 'red-dragon': // 01 · Imix — Playful Coiled Crimson Celestial Dragon & Flame Pearl
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M44 128 C38 96 58 64 92 64 C118 64 134 80 132 102 C130 120 112 132 94 126 C80 121 76 106 86 96 C94 88 106 92 108 100"
            fill={p.midTint}
          />
          <path d="M56 76 L46 58 L68 68" fill={p.primary} />
          <path d="M74 65 L72 48 L86 63" fill={p.spark} />
          <circle cx="66" cy="86" r="3" fill={p.deep} stroke="none" />
          <circle cx="96" cy="102" r="9" fill={p.spark} stroke={p.primary} strokeWidth="1.8" />
          <Star4 cx={138} cy={62} r={7} fill={p.spark} stroke={p.primary} />
          <Star4 cx={48} cy={136} r={5} fill={p.primary} />
        </g>
      );

    case 'red-serpent': // 05 · Chicchan — Undulating Feathered Crimson Serpent
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M54 136 C44 122 54 106 78 102 C104 98 122 86 118 68 C114 52 94 46 80 54"
            fill="none"
            stroke={p.primary}
            strokeWidth="13"
          />
          <path
            d="M54 136 C44 122 54 106 78 102 C104 98 122 86 118 68 C114 52 94 46 80 54"
            fill="none"
            stroke="#FFD6D2"
            strokeWidth="3.5"
            strokeDasharray="4 7"
          />
          <circle cx="76" cy="56" r="11" fill={p.primary} />
          <path d="M76 45 L84 34 L88 46" fill={p.spark} stroke={p.deep} strokeWidth="1.5" />
          <circle cx="73" cy="55" r="2.2" fill="#FFFFFF" stroke="none" />
          <path d="M65 58 L56 60" stroke={p.spark} strokeWidth="2" />
          <Star4 cx={52} cy={138} r={7} fill={p.spark} stroke={p.deep} />
          <Star4 cx={134} cy={112} r={5.5} fill={p.primary} />
        </g>
      );

    case 'red-moon': // 09 · Muluc — Crimson Lunar Orb Above Shimmering Water Ripples
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="74" r="28" fill={p.primary} />
          <path
            d="M96 50 C82 54 74 66 76 80 C78 92 90 100 104 96 C94 104 78 102 70 92 C60 80 62 62 74 52 C80 48 89 47 96 50 Z"
            fill={p.midTint}
            stroke="none"
          />
          <path
            d="M90 106 C96 116 96 122 90 124 C84 122 84 116 90 106 Z"
            fill={p.spark}
            stroke={p.deep}
            strokeWidth="1.5"
          />
          <path d="M40 132 Q65 122 90 132 T140 132" fill="none" stroke={p.primary} strokeWidth="3" />
          <path d="M52 144 Q90 136 128 144" fill="none" stroke={p.deep} strokeWidth="2" />
          <Star4 cx={132} cy={54} r={6} fill={p.spark} stroke={p.deep} />
        </g>
      );

    case 'red-skywalker': // 13 · Ben — Celestial Crimson Pillar Ladder Climbing to Stars
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="64" y="54" width="12" height="86" rx="6" fill={p.primary} />
          <rect x="104" y="54" width="12" height="86" rx="6" fill={p.primary} />
          <line x1="76" y1="74" x2="104" y2="74" stroke={p.spark} strokeWidth="3.5" />
          <line x1="76" y1="96" x2="104" y2="96" stroke={p.spark} strokeWidth="3.5" />
          <line x1="76" y1="118" x2="104" y2="118" stroke={p.spark} strokeWidth="3.5" />
          <path d="M46 58 Q90 36 134 58" fill="none" stroke={p.primary} strokeWidth="2.6" />
          <Star4 cx={90} cy={44} r={9} fill={p.spark} stroke={p.deep} />
          <Star4 cx={46} cy={92} r={5} fill={p.primary} />
          <Star4 cx={134} cy={92} r={5} fill={p.primary} />
        </g>
      );

    case 'red-earth': // 17 · Caban — Spinning Crimson Compass Globe & Synchronicity Rings
    default:
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse
            cx="90"
            cy="92"
            rx="52"
            ry="18"
            transform="rotate(-22 90 92)"
            fill="none"
            stroke={p.spark}
            strokeWidth="2.8"
          />
          <circle cx="90" cy="92" r="34" fill={p.primary} />
          <path d="M64 80 Q90 68 116 80 M62 104 Q90 116 118 104" fill="none" stroke={p.midTint} strokeWidth="2" />
          <ellipse cx="90" cy="92" rx="14" ry="34" fill="none" stroke={p.midTint} strokeWidth="2" />
          <Star4 cx={90} cy={92} r={10} fill="#FFFFFF" stroke={p.deep} />
          <circle cx="136" cy="72" r="5" fill={p.spark} stroke={p.deep} strokeWidth="1.4" />
        </g>
      );
  }
}
