import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function renderBlueNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette
) {
  switch (nawal.id) {
    case 'blue-night': // 03 · Akbal — Starry Sapphire Temple Portal & Dream Crescent
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M46 142 V84 C46 56 66 42 90 42 C114 42 134 56 134 84 V142 Z" fill={p.deep} />
          <path d="M58 142 V88 C58 66 72 54 90 54 C108 54 122 66 122 88 V142 Z" fill={p.primary} />
          <path
            d="M96 72 C84 74 78 84 80 96 C82 106 94 114 104 110 C96 118 82 118 74 108 C64 98 66 80 78 72 C84 68 91 68 96 72 Z"
            fill={p.spark}
            stroke="none"
          />
          <Star4 cx={106} cy={82} r={6} fill="#FFFFFF" />
          <Star4 cx={90} cy={126} r={5} fill="#93D2FF" />
          <circle cx="72" cy="126" r="2.5" fill="#FFFFFF" stroke="none" />
          <circle cx="108" cy="126" r="2.5" fill="#FFFFFF" stroke="none" />
        </g>
      );

    case 'blue-hand': // 07 · Manik — Open Healing Sapphire Palm Radiating Crystal Star
      return (
        <g stroke={p.deep} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M66 142 V102 C66 96 58 92 56 82 C54 74 62 72 66 80 V58 C66 52 75 52 75 58 V80 V50 C75 44 85 44 85 50 V78 V52 C85 46 95 46 95 52 V80 V60 C95 54 105 54 105 60 V94 C105 94 116 86 122 92 C128 98 118 112 110 122 L106 142 Z"
            fill={p.midTint}
          />
          <circle cx="88" cy="108" r="15" fill="#FFFFFF" stroke={p.primary} strokeWidth="1.8" />
          <Star4 cx={88} cy={108} r={9} fill={p.spark} stroke={p.deep} />
          <Star4 cx={132} cy={58} r={6} fill={p.primary} />
        </g>
      );

    case 'blue-monkey': // 11 · Chuen — Playful Mischievous Blue Monkey & Magic Jester Stars
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M126 126 C144 124 148 104 136 96 C128 91 122 98 126 104" fill="none" stroke={p.primary} strokeWidth="3.2" />
          <circle cx="54" cy="88" r="12" fill={p.midTint} />
          <circle cx="126" cy="88" r="12" fill={p.midTint} />
          <circle cx="90" cy="92" r="32" fill={p.primary} />
          <ellipse cx="90" cy="100" rx="22" ry="18" fill="#FFFFFF" stroke="none" />
          <circle cx="78" cy="84" r="3.5" fill="#FFFFFF" stroke="none" />
          <circle cx="102" cy="84" r="3.5" fill="#FFFFFF" stroke="none" />
          <path d="M78 102 Q90 112 102 102" fill="none" stroke={p.deep} strokeWidth="2.4" />
          <path d="M68 62 L78 44 L90 58 L102 44 L112 62" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
          <Star4 cx={90} cy={42} r={6} fill="#FFFFFF" stroke={p.primary} />
        </g>
      );

    case 'blue-eagle': // 15 · Men — Soaring Sapphire Eagle Wings & Visionary Eye
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M90 88 L36 58 L46 82 L38 96 L58 104 L74 114 L90 138 L106 114 L122 104 L142 96 L134 82 L144 58 Z"
            fill={p.primary}
          />
          <path
            d="M90 92 L54 72 L62 96 L90 124 L118 96 L126 72 Z"
            fill={p.midTint}
            stroke={p.deep}
            strokeWidth="1.6"
          />
          <circle cx="90" cy="70" r="14" fill="#FFFFFF" />
          <circle cx="90" cy="70" r="6" fill={p.spark} stroke={p.deep} strokeWidth="1.4" />
          <Star4 cx={90} cy={44} r={6.5} fill={p.spark} stroke={p.deep} />
        </g>
      );

    case 'blue-storm': // 19 · Cauac — Swirling Sapphire Vortex & Citrine Lightning
    default:
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M48 86 H132 C142 86 148 78 146 70 C144 62 136 58 128 58 C124 46 112 40 98 42 C88 43 80 48 76 56 C64 54 52 62 50 74 C44 76 42 86 48 86 Z"
            fill={p.primary}
          />
          <path d="M96 72 L76 106 H94 L82 142 L116 98 H96 Z" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
          <path d="M56 104 L50 118 M126 104 L120 118 M136 116 L130 130" stroke={p.primary} strokeWidth="2.6" />
          <Star4 cx={56} cy={132} r={5.5} fill="#93D2FF" />
        </g>
      );
  }
}
