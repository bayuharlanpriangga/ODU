import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';

/**
 * 5 Precision-Crafted White Nawals (Utara · Refinement)
 * Wind (Ik Window & Swirls) · Worldbridger (Arch Bridge) · Dog (Guardian Crest) · Wizard (Star Hat) · Mirror (Faceted Diamond)
 */
export function renderWhiteNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs,
) {
  switch (nawal.id) {
    // 6. WHITE WIND (Ik) — Classic Mayan T-Shaped Ik Temple Window + 3 Sculpted Wind Swirls
    case 'white-wind':
      return (
        <g>
          {/* Sculpted T-Shaped Ik Breath Frame */}
          <path
            d="M 64 60 H 136 V 84 H 114 V 142 H 86 V 84 H 64 Z"
            transform="translate(0 5)"
            fill={p.ink}
            opacity="0.2"
          />
          <path
            d="M 64 60 H 136 V 84 H 114 V 142 H 86 V 84 H 64 Z"
            fill={g.pearl}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Inner Ik Recess */}
          <path
            d="M 74 68 H 126 V 76 H 106 V 134 H 94 V 76 H 74 Z"
            fill={g.main}
            opacity="0.32"
          />
          {/* 3 Plump Sweeping Wind Ribbon Curls */}
          <path
            d="M 48 104 H 96 C 110 104 110 88 98 88 C 90 88 87 94 91 98"
            fill="none"
            stroke={p.ink}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 48 104 H 96 C 110 104 110 88 98 88 C 90 88 87 94 91 98"
            fill="none"
            stroke={g.gold}
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          <path
            d="M 152 114 H 112 C 98 114 98 130 110 130 C 118 130 120 124 117 120"
            fill="none"
            stroke={p.ink}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 152 114 H 112 C 98 114 98 130 110 130 C 118 130 120 124 117 120"
            fill="none"
            stroke={g.main}
            strokeWidth="5.4"
            strokeLinecap="round"
          />
        </g>
      );

    // 7. WHITE WORLDBRIDGER (Cimi) — Precision 3D Stone-Rainbow Bridge Spanning Twin Peaks
    case 'white-worldbridger':
      return (
        <g>
          {/* Twin Crystalline Cliff Pillars */}
          <rect x="46" y="106" width="24" height="36" rx="8" fill={g.main} stroke={p.ink} strokeWidth="3" />
          <rect x="130" y="106" width="24" height="36" rx="8" fill={g.main} stroke={p.ink} strokeWidth="3" />
          {/* Grand 3D Bridge Arch */}
          <path
            d="M 52 114 A 52 52 0 0 1 148 114"
            transform="translate(0 5)"
            fill="none"
            stroke={p.ink}
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.22"
          />
          <path
            d="M 54 112 A 50 50 0 0 1 146 112"
            fill="none"
            stroke={p.ink}
            strokeWidth="20"
            strokeLinecap="round"
          />
          <path
            d="M 54 112 A 50 50 0 0 1 146 112"
            fill="none"
            stroke={g.pearl}
            strokeWidth="13.5"
            strokeLinecap="round"
          />
          <path
            d="M 64 96 A 46 46 0 0 1 136 96"
            fill="none"
            stroke={g.gold}
            strokeWidth="4.5"
            strokeDasharray="10 8"
            strokeLinecap="round"
          />
          {/* Floating Golden Keystone Star at Apex */}
          <circle cx="100" cy="64" r="13" fill={g.gold} stroke={p.ink} strokeWidth="3" />
          <circle cx="100" cy="64" r="4.5" fill="#FFFFFF" />
          {/* Portal Reflection Line Below */}
          <path d="M 74 134 H 126" stroke={p.primary} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6" />
        </g>
      );

    // 8. WHITE DOG (Oc) — Cute Precision 3D Guardian Wolf/Dog Crest with Heart Medallion
    case 'white-dog':
      return (
        <g>
          {/* Drop Shadow */}
          <circle cx="100" cy="100" r="36" fill={p.ink} opacity="0.2" />
          {/* Symmetrical Perked Guardian Ears */}
          <path
            d="M 66 86 L 58 46 L 90 66 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 134 86 L 142 46 L 110 66 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M 67 76 L 64 58 L 80 68 Z" fill={g.gold} opacity="0.85" />
          <path d="M 133 76 L 136 58 L 120 68 Z" fill={g.gold} opacity="0.85" />
          {/* Sculpted Cute Head */}
          <path
            d="M 64 88 C 64 64 136 64 136 88 C 136 112 118 128 100 128 C 82 128 64 112 64 88 Z"
            fill={g.pearl}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Friendly Sparkling Eyes */}
          <circle cx="85" cy="92" r="5" fill={p.ink} />
          <circle cx="83.5" cy="90.5" r="1.8" fill="#FFFFFF" />
          <circle cx="115" cy="92" r="5" fill={p.ink} />
          <circle cx="113.5" cy="90.5" r="1.8" fill="#FFFFFF" />
          {/* Cute Snout & Nose */}
          <ellipse cx="100" cy="106" rx="9" ry="6.5" fill={p.ink} />
          <ellipse cx="98" cy="104" rx="3" ry="1.8" fill="#FFFFFF" opacity="0.7" />
          {/* Loyal Heart-Charm Medallion Below Chin */}
          <path
            d="M 100 152 C 100 152 80 139 80 128 A 10 10 0 0 1 100 124 A 10 10 0 0 1 120 128 C 120 139 100 152 100 152 Z"
            fill="#F43F5E"
            stroke={p.ink}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="91" cy="128" r="2.6" fill="#FFFFFF" opacity="0.8" />
        </g>
      );

    // 9. WHITE WIZARD (Ix) — Sculpted 3D Enchanted Wizard Hat & Floating Crystal Rune
    case 'white-wizard':
      return (
        <g>
          {/* Drop Shadow */}
          <ellipse cx="100" cy="128" rx="48" ry="14" fill={p.ink} opacity="0.22" />
          {/* Wide Curved Wizard Hat Brim */}
          <ellipse cx="100" cy="122" rx="48" ry="14" fill={g.main} stroke={p.ink} strokeWidth="3.2" />
          {/* Tall Playful Curved Pointed Cone */}
          <path
            d="M 68 118 L 94 48 C 98 38 114 42 118 54 L 132 118 Z"
            fill={g.pearl}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Specular Gloss along Hat Cone */}
          <path d="M 80 106 L 96 60" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
          {/* Golden Hatband + Buckle */}
          <path d="M 70 112 Q 100 122 130 112" fill="none" stroke={g.gold} strokeWidth="10" strokeLinecap="round" />
          <path d="M 70 112 Q 100 122 130 112" fill="none" stroke={p.ink} strokeWidth="2.2" />
          <rect x="91" y="106" width="18" height="16" rx="4" fill={g.gold} stroke={p.ink} strokeWidth="2.6" />
          <rect x="96" y="111" width="8" height="6" rx="1.5" fill={g.pearl} />
          {/* Floating Magic Starlight Gem Beneath Brim */}
          <path
            d="M 100 132 L 106 144 L 118 148 L 106 152 L 100 164 L 94 152 L 82 148 L 94 144 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </g>
      );

    // 10. WHITE MIRROR (Etznab) — Precision 3D Faceted Diamond Mirror in Carved Mayan Frame
    case 'white-mirror':
    default:
      return (
        <g>
          {/* Drop Shadow */}
          <path d="M 100 44 L 152 100 L 100 156 L 48 100 Z" transform="translate(0 5)" fill={p.ink} opacity="0.22" />
          {/* Outer Carved Golden-Pearl Diamond Frame */}
          <path
            d="M 100 44 L 152 100 L 100 156 L 48 100 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Inner Faceted Crystal Mirror Glass */}
          <path
            d="M 100 58 L 138 100 L 100 142 L 62 100 Z"
            fill={g.pearl}
            stroke={p.ink}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Mirror Half-Facet Depth Shading */}
          <path d="M 100 58 L 138 100 L 100 142 Z" fill={g.main} opacity="0.28" />
          {/* Crisp Diagonal Specular Mirror Reflection Glints */}
          <line x1="78" y1="98" x2="104" y2="72" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.92" />
          <line x1="88" y1="114" x2="116" y2="86" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.8" />
          {/* Precision Center Star-Cross Reflection */}
          <circle cx="100" cy="100" r="6" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />
        </g>
      );
  }
}
