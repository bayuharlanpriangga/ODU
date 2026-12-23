import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';

/**
 * 5 Precision-Crafted Red Nawals (Timur · Initiation)
 * 100% distinct silhouettes: Dragon Crest vs Coiled Serpent vs Crescent Droplet vs Twin Sky Portal vs Compass Globe
 */
export function renderRedNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs,
) {
  switch (nawal.id) {
    // 1. RED DRAGON (Imix) — Symmetrical Majestic Mayan Plumed Dragon Crest & Primordial Pearl
    case 'red-dragon':
      return (
        <g>
          {/* 3D Drop Shadow */}
          <g transform="translate(0 4)" opacity="0.26">
            <path d="M100 54 L144 74 L132 106 L100 120 L68 106 L56 74 Z" fill={p.ink} />
            <circle cx="100" cy="134" r="14" fill={p.ink} />
          </g>
          {/* Symmetrical Spread Plumed Dragon Wings / Collar Feathers */}
          <path
            d="M 66 96 C 46 88 42 66 56 58 C 60 72 70 76 80 78 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 134 96 C 154 88 158 66 144 58 C 140 72 130 76 120 78 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Twin Curved Golden Dragon Horns */}
          <path
            d="M 84 68 C 76 48 64 44 62 52 C 68 58 74 64 78 74 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M 116 68 C 124 48 136 44 138 52 C 132 58 126 64 122 74 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Sculpted Royal Dragon Head Shield (Front-Facing Symmetrical Crest) */}
          <path
            d="M 76 74 C 76 58 124 58 124 74 L 130 98 C 130 112 116 122 100 122 C 84 122 70 112 70 98 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Forehead Crown Crest Gem */}
          <path
            d="M 100 50 L 109 64 L 100 76 L 91 64 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Playful Fierce-Cute Golden Eyes */}
          <path d="M 80 86 L 93 90 L 82 95 Z" fill="#FFFBEB" stroke={p.ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 120 86 L 107 90 L 118 95 Z" fill="#FFFBEB" stroke={p.ink} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Sculpted Dragon Snout & Cute Nostrils */}
          <rect x="85" y="99" width="30" height="17" rx="8.5" fill={g.pearl} stroke={p.ink} strokeWidth="2.6" />
          <circle cx="94" cy="107.5" r="2.6" fill={p.ink} />
          <circle cx="106" cy="107.5" r="2.6" fill={p.ink} />
          {/* Glowing Primordial Pearl Held Beneath Dragon Chin */}
          <circle cx="100" cy="136" r="13.5" fill={g.gold} stroke={p.ink} strokeWidth="3" />
          <path d="M 94 131 A 8 8 0 0 1 103 128" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    // 2. RED SERPENT (Chicchan) — Sleek Geometric S-Curve Kukulkan Cobra with Diamond Scales & Rattle
    case 'red-serpent':
      return (
        <g>
          {/* 3D Shadow under S-Coil */}
          <path
            d="M 128 58 C 128 46 80 44 74 64 C 68 84 128 84 128 106 C 128 128 74 124 74 142 C 74 152 88 156 102 154"
            transform="translate(0 5)"
            fill="none"
            stroke={p.ink}
            strokeWidth="20"
            strokeLinecap="round"
            opacity="0.24"
          />
          {/* Outer Dark Enamel Outline of S-Coil */}
          <path
            d="M 122 58 C 118 48 80 46 74 66 C 68 86 126 84 126 106 C 126 128 74 124 74 142 C 74 152 88 156 104 152"
            fill="none"
            stroke={p.ink}
            strokeWidth="22"
            strokeLinecap="round"
          />
          {/* Plump Crimson-Coral Enamel Serpent Body */}
          <path
            d="M 122 58 C 118 48 80 46 74 66 C 68 86 126 84 126 106 C 126 128 74 124 74 142 C 74 152 88 156 104 152"
            fill="none"
            stroke={g.main}
            strokeWidth="15.5"
            strokeLinecap="round"
          />
          {/* Specular Gloss Spine along S-Coil */}
          <path
            d="M 116 54 C 102 48 80 51 77 65 M 112 92 C 124 96 126 108 119 116"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* 4 Golden Mayan Diamond Scales along Body */}
          <path d="M 86 78 L 93 82 L 86 86 L 79 82 Z" fill={g.gold} stroke={p.ink} strokeWidth="1.4" />
          <path d="M 114 96 L 121 100 L 114 104 L 107 100 Z" fill={g.gold} stroke={p.ink} strokeWidth="1.4" />
          <path d="M 94 125 L 101 129 L 94 133 L 87 129 Z" fill={g.gold} stroke={p.ink} strokeWidth="1.4" />
          {/* Golden Segmented Rattle Tail */}
          <circle cx="111" cy="150" r="6" fill={g.gold} stroke={p.ink} strokeWidth="2.4" />
          <circle cx="122" cy="147" r="4.8" fill={g.gold} stroke={p.ink} strokeWidth="2.2" />
          <circle cx="131" cy="144" r="3.6" fill={g.gold} stroke={p.ink} strokeWidth="2" />
          {/* Sculpted Raised Serpent Head + Forked Tongue */}
          <path
            d="M 136 62 L 146 58 M 142 60 L 148 64"
            stroke="#F43F5E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 110 54 C 110 44 128 44 137 56 C 141 61 138 69 128 70 C 118 71 110 64 110 54 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="126" cy="56" r="3.4" fill="#FFFFFF" stroke={p.ink} strokeWidth="1.8" />
          <circle cx="127" cy="56" r="1.4" fill={p.ink} />
        </g>
      );

    // 3. RED MOON (Muluc) — Plump 3D Ruby Crescent Cradling a Crystal Water Droplet & Ripples
    case 'red-moon':
      return (
        <g>
          {/* Concentric Water Ripples below */}
          <ellipse cx="104" cy="146" rx="34" ry="8" fill={p.midTint} stroke={p.primary} strokeWidth="2.2" opacity="0.7" />
          <ellipse cx="104" cy="146" rx="18" ry="4" fill="#FFFFFF" opacity="0.7" />
          {/* Plump 3D Ruby Crescent */}
          <path
            d="M 114 48 A 48 48 0 1 0 132 134 A 36 36 0 1 1 114 48 Z"
            transform="translate(0 5)"
            fill={p.ink}
            opacity="0.25"
          />
          <path
            d="M 114 48 A 48 48 0 1 0 132 134 A 36 36 0 1 1 114 48 Z"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M 76 74 A 36 36 0 0 0 80 124"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.82"
          />
          {/* Crystal Golden-Pearl Purification Droplet */}
          <path
            d="M 116 74 C 116 74 134 96 134 108 A 18 18 0 1 1 98 108 C 98 96 116 74 116 74 Z"
            transform="translate(0 4)"
            fill={p.ink}
            opacity="0.22"
          />
          <path
            d="M 116 74 C 116 74 134 96 134 108 A 18 18 0 1 1 98 108 C 98 96 116 74 116 74 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M 107 104 A 9 9 0 0 0 115 117" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    // 4. RED SKYWALKER (Ben) — Precision 3D Mayan Twin-Column Sky Portal & Golden Steps
    case 'red-skywalker':
      return (
        <g>
          {/* Portal Base Plinth Shadow */}
          <rect x="52" y="138" width="96" height="14" rx="7" fill={p.ink} opacity="0.24" />
          {/* Sky Arch Lintel */}
          <rect x="56" y="54" width="88" height="18" rx="9" fill={g.gold} stroke={p.ink} strokeWidth="3" />
          <path d="M 68 60 H 132" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.82" />
          {/* Left & Right Carved Enamel Pillars */}
          <rect x="64" y="72" width="18" height="62" rx="6" fill={g.main} stroke={p.ink} strokeWidth="3" />
          <rect x="118" y="72" width="18" height="62" rx="6" fill={g.main} stroke={p.ink} strokeWidth="3" />
          <line x1="70" y1="80" x2="70" y2="124" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />
          <line x1="124" y1="80" x2="124" y2="124" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />
          {/* Portal Base Steps */}
          <rect x="52" y="132" width="96" height="14" rx="7" fill={g.gold} stroke={p.ink} strokeWidth="3" />
          {/* Ascending Starry Ladder Inside Portal */}
          <path d="M 90 132 V 86 M 110 132 V 86 M 90 120 H 110 M 90 106 H 110 M 90 92 H 110" stroke={p.primary} strokeWidth="3" strokeLinecap="round" />
          {/* Floating Sky Star above Steps */}
          <path
            d="M 100 72 L 104 82 L 114 86 L 104 90 L 100 100 L 96 90 L 86 86 L 96 82 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      );

    // 5. RED EARTH (Caban) — Sculpted 3D Compass Rose Planet & Equatorial Ring
    case 'red-earth':
    default:
      return (
        <g>
          {/* Drop Shadow */}
          <circle cx="100" cy="105" r="34" fill={p.ink} opacity="0.24" />
          {/* Back Half of Equatorial Compass Ring */}
          <ellipse
            cx="100"
            cy="100"
            rx="56"
            ry="18"
            transform="rotate(-20 100 100)"
            fill="none"
            stroke={p.ink}
            strokeWidth="8"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="56"
            ry="18"
            transform="rotate(-20 100 100)"
            fill="none"
            stroke={g.gold}
            strokeWidth="4.2"
          />
          {/* Plump 3D Planet Sphere */}
          <circle cx="100" cy="100" r="34" fill={g.main} stroke={p.ink} strokeWidth="3.2" />
          <path d="M 78 82 A 26 26 0 0 1 112 72" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.82" />
          {/* 4-Point Precision Compass Rose Emblem */}
          <path
            d="M 100 50 L 109 91 L 150 100 L 109 109 L 100 150 L 91 109 L 50 100 L 91 91 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="100" r="8" fill={g.pearl} stroke={p.ink} strokeWidth="2.6" />
          <circle cx="100" cy="100" r="3" fill={p.primary} />
        </g>
      );
  }
}
