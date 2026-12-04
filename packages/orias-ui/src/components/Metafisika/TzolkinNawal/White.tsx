import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';

export function renderWhiteNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette
) {
  switch (nawal.id) {
    case 'white-wind': // 02 · Ik — Spiraling Silver-White Breath Gusts & Crystal Wind Chime
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 74 H114 C126 74 132 66 130 58 C128 50 118 48 112 54" fill="none" />
          <path
            d="M44 96 H134 C144 96 150 104 146 112 C142 120 132 120 128 113"
            fill="none"
            stroke={p.spark}
            strokeWidth="2.6"
          />
          <path d="M52 118 H106 C116 118 122 126 118 134 C114 140 104 140 100 134" fill="none" />
          <path d="M70 68 H110 V84 H98 V112 H82 V84 H70 Z" fill="#FFFFFF" stroke={p.primary} strokeWidth="2" />
          <Star4 cx={90} cy={90} r={6} fill={p.spark} />
          <Star4 cx={52} cy={56} r={5} fill="#93D2FF" />
        </g>
      );

    case 'white-worldbridger': // 06 · Cimi — Luminous Crystal Bridge Linking Twin Realms
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="48" cy="116" r="18" fill="#FFFFFF" stroke={p.primary} />
          <circle cx="132" cy="116" r="18" fill="#FFFFFF" stroke={p.primary} />
          <path d="M46 110 C62 60 118 60 134 110" fill="none" stroke={p.spark} strokeWidth="7" />
          <path d="M46 110 C62 60 118 60 134 110" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="5 5" />
          <circle cx="90" cy="76" r="14" fill="#FFFFFF" stroke={p.primary} />
          <Star4 cx={90} cy={76} r={7.5} fill="#FFD426" stroke={p.deep} />
          <Star4 cx={48} cy={116} r={5} fill={p.spark} />
          <Star4 cx={132} cy={116} r={5} fill={p.spark} />
        </g>
      );

    case 'white-dog': // 10 · Oc — Cute Crystal Guardian Dog Silhouette & Glowing Heart
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 70 L50 44 L76 58 Z" fill="#FFFFFF" />
          <path d="M118 70 L130 44 L104 58 Z" fill="#FFFFFF" />
          <path d="M58 68 C58 54 122 54 122 68 L116 106 C114 120 102 126 90 126 C78 126 66 120 64 106 Z" fill="#FFFFFF" />
          <circle cx="76" cy="84" r="3.2" fill={p.deep} stroke="none" />
          <circle cx="104" cy="84" r="3.2" fill={p.deep} stroke="none" />
          <path d="M84 96 H96 L90 103 Z" fill={p.spark} stroke={p.deep} strokeWidth="1.4" />
          <path
            d="M90 146 C78 138 74 130 80 125 C84 122 88 125 90 128 C92 125 96 122 100 125 C106 130 102 138 90 146 Z"
            fill="#FB7185"
            stroke="#9F1239"
            strokeWidth="1.5"
          />
          <Star4 cx={90} cy={46} r={5.5} fill={p.spark} />
        </g>
      );

    case 'white-wizard': // 14 · Ix — Enchanted Crystal Wizard Hat & Timeless Astral Eye
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M90 38 L122 104 H58 Z" fill="#FFFFFF" />
          <ellipse cx="90" cy="106" rx="46" ry="12" fill={p.midTint} />
          <path d="M66 90 H114" stroke={p.spark} strokeWidth="4" />
          <Star4 cx={90} cy={70} r={8.5} fill="#FFD426" stroke={p.deep} />
          <circle cx="64" cy="134" r="6" fill="#FFFFFF" stroke={p.spark} />
          <circle cx="90" cy="138" r="8" fill={p.spark} fillOpacity="0.35" stroke={p.deep} />
          <circle cx="116" cy="134" r="6" fill="#FFFFFF" stroke={p.spark} />
        </g>
      );

    case 'white-mirror': // 18 · Etznab — Faceted Silver Prism Diamond Reflecting Twin Stars
    default:
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M90 38 L134 90 L90 142 L46 90 Z" fill="#FFFFFF" />
          <path d="M90 54 L120 90 L90 126 L60 90 Z" fill={p.midTint} stroke={p.spark} strokeWidth="1.6" />
          <line x1="90" y1="38" x2="90" y2="142" stroke={p.primary} strokeWidth="1.5" />
          <line x1="46" y1="90" x2="134" y2="90" stroke={p.primary} strokeWidth="1.5" />
          <Star4 cx={90} cy={90} r={9} fill={p.spark} stroke={p.deep} />
          <Star4 cx={46} cy={52} r={5} fill="#93D2FF" />
          <Star4 cx={134} cy={128} r={5} fill="#93D2FF" />
        </g>
      );
  }
}
