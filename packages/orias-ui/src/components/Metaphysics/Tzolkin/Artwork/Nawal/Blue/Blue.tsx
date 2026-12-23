import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';

/**
 * 5 Precision-Crafted Blue Nawals (Barat · Transformation)
 * Night (Starry Dream Dome) · Hand (Healing Palm) · Monkey (Playful Trickster) · Eagle (Spread Wings) · Storm (Cloud & Bolt)
 */
export function renderBlueNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs,
) {
  switch (nawal.id) {
    // 11. BLUE NIGHT (Akbal) — Cozy 3D Starry Sanctuary Arch & Hanging Dream Moon
    case 'blue-night':
      return (
        <g>
          {/* Drop Shadow */}
          <path d="M 56 144 V 96 A 44 44 0 0 1 144 96 V 144 Z" transform="translate(0 5)" fill={p.ink} opacity="0.24" />
          {/* Deep Sapphire Night Sanctuary Arch */}
          <path
            d="M 56 142 V 96 A 44 44 0 0 1 144 96 V 142 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Inner Arch Frame */}
          <path
            d="M 66 136 V 98 A 34 34 0 0 1 134 98 V 136 Z"
            fill={g.deep}
            opacity="0.55"
          />
          {/* Hanging Golden Thread & Plump Dream Crescent */}
          <line x1="100" y1="54" x2="100" y2="78" stroke={g.gold} strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M 108 76 A 20 20 0 1 0 116 112 A 15 15 0 1 1 108 76 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Dream Stars inside Arch */}
          <circle cx="80" cy="88" r="3.2" fill="#FFFFFF" />
          <circle cx="122" cy="90" r="4" fill="#FFF3BF" />
          <circle cx="116" cy="122" r="2.6" fill="#FFFFFF" opacity="0.85" />
          {/* Threshold Base */}
          <rect x="48" y="136" width="104" height="12" rx="6" fill={g.gold} stroke={p.ink} strokeWidth="2.8" />
        </g>
      );

    // 12. BLUE HAND (Manik) — Clean Sculpted 3D Open Healing Palm & Golden Lotus Star
    case 'blue-hand':
      return (
        <g>
          {/* Drop Shadow */}
          <rect x="68" y="92" width="64" height="54" rx="24" fill={p.ink} opacity="0.24" />
          {/* 4 Plump Rounded Fingers + Thumb */}
          <rect x="64" y="64" width="14" height="40" rx="7" fill={g.main} stroke={p.ink} strokeWidth="2.8" />
          <rect x="81" y="52" width="15" height="48" rx="7.5" fill={g.main} stroke={p.ink} strokeWidth="2.8" />
          <rect x="99" y="50" width="15" height="50" rx="7.5" fill={g.main} stroke={p.ink} strokeWidth="2.8" />
          <rect x="117" y="58" width="14" height="44" rx="7" fill={g.main} stroke={p.ink} strokeWidth="2.8" />
          <rect
            x="52"
            y="96"
            width="15"
            height="32"
            rx="7.5"
            transform="rotate(-32 59 112)"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="2.8"
          />
          {/* Rounded Sculpted Palm */}
          <rect x="66" y="88" width="66" height="54" rx="24" fill={g.main} stroke={p.ink} strokeWidth="3.2" />
          {/* Luminous Golden Healing Star in Center of Palm */}
          <path
            d="M 99 98 L 105 110 L 117 115 L 105 120 L 99 132 L 93 120 L 81 115 L 93 110 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="99" cy="115" r="3.6" fill="#FFFFFF" />
        </g>
      );

    // 13. BLUE MONKEY (Chuen) — Playful Precision 3D Trickster Monkey Emblem & Spiral Tail
    case 'blue-monkey':
      return (
        <g>
          {/* Playful Curled Spiral Tail Below */}
          <path
            d="M 100 132 C 100 152 138 156 144 136 C 148 122 132 116 126 126"
            fill="none"
            stroke={p.ink}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 100 132 C 100 152 138 156 144 136 C 148 122 132 116 126 126"
            fill="none"
            stroke={g.gold}
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Symmetrical Round Cute Ears */}
          <circle cx="60" cy="90" r="15" fill={g.main} stroke={p.ink} strokeWidth="3" />
          <circle cx="60" cy="90" r="7.5" fill={g.gold} />
          <circle cx="140" cy="90" r="15" fill={g.main} stroke={p.ink} strokeWidth="3" />
          <circle cx="140" cy="90" r="7.5" fill={g.gold} />
          {/* Sculpted Round Head */}
          <circle cx="100" cy="94" r="36" fill={g.main} stroke={p.ink} strokeWidth="3.2" />
          {/* Heart-Shaped Cute Face Mask */}
          <path
            d="M 74 96 C 74 78 96 76 100 86 C 104 76 126 78 126 96 C 126 114 114 126 100 126 C 86 126 74 114 74 96 Z"
            fill={g.pearl}
            stroke={p.ink}
            strokeWidth="2.4"
          />
          {/* Joyful Cheeky Eyes & Big Smile */}
          <circle cx="88" cy="94" r="4.8" fill={p.ink} />
          <circle cx="86.5" cy="92.5" r="1.7" fill="#FFFFFF" />
          <circle cx="112" cy="94" r="4.8" fill={p.ink} />
          <circle cx="110.5" cy="92.5" r="1.7" fill="#FFFFFF" />
          <path d="M 88 109 Q 100 119 112 109" fill="none" stroke={p.ink} strokeWidth="3" strokeLinecap="round" />
          {/* Little Crown Star Tuft */}
          <circle cx="100" cy="54" r="7" fill={g.gold} stroke={p.ink} strokeWidth="2.4" />
        </g>
      );

    // 14. BLUE EAGLE (Men) — Majestic Symmetrical Spread-Winged Mayan Sky Eagle
    case 'blue-eagle':
      return (
        <g>
          {/* Drop Shadow */}
          <path d="M 46 84 L 100 72 L 154 84 L 136 124 L 100 146 L 64 124 Z" transform="translate(0 5)" fill={p.ink} opacity="0.22" />
          {/* Layered Symmetrical Spread Wings */}
          <path
            d="M 96 96 L 44 74 C 46 94 58 112 78 118 L 96 114 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 104 96 L 156 74 C 154 94 142 112 122 118 L 104 114 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Golden Inner Wing Feathers */}
          <path d="M 56 88 L 84 98 M 62 102 L 86 107" stroke={g.gold} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 144 88 L 116 98 M 138 102 L 114 107" stroke={g.gold} strokeWidth="3.2" strokeLinecap="round" />
          {/* Tail Feathers Fan */}
          <path
            d="M 88 124 L 100 152 L 112 124 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Eagle Body & Proud Head Crest */}
          <path
            d="M 84 82 C 84 62 116 62 116 82 L 114 126 C 114 134 86 134 86 126 Z"
            fill={g.pearl}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Third-Eye Vision Gem */}
          <path d="M 100 54 L 108 66 L 100 76 L 92 66 Z" fill={g.gold} stroke={p.ink} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Crisp Golden Beak & Keen Eyes */}
          <path d="M 94 86 L 106 86 L 100 98 Z" fill={g.gold} stroke={p.ink} strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="91" cy="80" r="3" fill={p.ink} />
          <circle cx="109" cy="80" r="3" fill={p.ink} />
        </g>
      );

    // 15. BLUE STORM (Cauac) — Plump 3D Storm-Cloud Crown & Chunky Golden Lightning Bolt
    case 'blue-storm':
    default:
      return (
        <g>
          {/* Cloud Drop Shadow */}
          <path
            d="M 66 100 H 134 C 144 100 150 93 150 84 C 150 75 143 68 134 68 C 131 55 119 48 106 50 C 96 42 78 46 74 60 C 60 62 50 72 52 86 C 53 94 59 100 66 100 Z"
            transform="translate(0 5)"
            fill={p.ink}
            opacity="0.22"
          />
          {/* Plump 3D Storm Cloud */}
          <path
            d="M 66 100 H 134 C 144 100 150 93 150 84 C 150 75 143 68 134 68 C 131 55 119 48 106 50 C 96 42 78 46 74 60 C 60 62 50 72 52 86 C 53 94 59 100 66 100 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M 78 62 C 86 54 100 53 108 58" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          {/* Chunky 3D Golden Lightning Bolt */}
          <path
            d="M 106 86 L 82 120 H 100 L 92 154 L 122 114 H 104 Z"
            transform="translate(0 4)"
            fill={p.ink}
            opacity="0.26"
          />
          <path
            d="M 106 86 L 82 120 H 100 L 92 154 L 122 114 H 104 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Twin Rain-Energy Droplets */}
          <circle cx="68" cy="118" r="5" fill={g.pearl} stroke={p.ink} strokeWidth="2.2" />
          <circle cx="132" cy="124" r="5" fill={g.pearl} stroke={p.ink} strokeWidth="2.2" />
        </g>
      );
  }
}
