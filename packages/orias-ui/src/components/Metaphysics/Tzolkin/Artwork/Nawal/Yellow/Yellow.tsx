import type {
  OriasTzolkinNawalData,
  OriasTzolkinPalette,
} from '../../../../../../lib/catalogs/Metaphysics/tzolkin';
import type { TzolkinGradRefs } from '../../sharedTzolkinArt';

/**
 * 5 Precision-Crafted Yellow Nawals (Selatan · Ripening)
 * Seed (Sprouting Pod) · Star (8-Point Venus Gem) · Human (Wisdom Chalice) · Warrior (Golden Shield) · Sun (Mayan Ahau)
 */
export function renderYellowNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs,
) {
  switch (nawal.id) {
    // 16. YELLOW SEED (Kan) — Plump 3D Golden Seed Pod with Twin Emerald Sprouting Leaves
    case 'yellow-seed':
      return (
        <g>
          {/* Twin Glossy Sprouting Leaves */}
          <path
            d="M 100 84 C 94 58 72 48 60 58 C 66 76 82 86 100 84 Z"
            fill="#34D399"
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 100 84 C 106 58 128 48 140 58 C 134 76 118 86 100 84 Z"
            fill="#10B981"
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Seed Pod Drop Shadow */}
          <path
            d="M 100 78 C 128 84 134 114 124 136 C 116 150 84 150 76 136 C 66 114 72 84 100 78 Z"
            transform="translate(0 5)"
            fill={p.ink}
            opacity="0.22"
          />
          {/* Plump Golden Acorn/Kernel Seed */}
          <path
            d="M 100 78 C 128 84 134 114 124 136 C 116 150 84 150 76 136 C 66 114 72 84 100 78 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Glossy Specular Highlight & Inner Kernel Mark */}
          <path d="M 84 100 C 82 112 85 124 91 132" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
          <circle cx="100" cy="116" r="9" fill={g.pearl} stroke={p.ink} strokeWidth="2.4" />
          <circle cx="100" cy="116" r="3.5" fill={p.primary} />
        </g>
      );

    // 17. YELLOW STAR (Lamat) — Precision 8-Pointed Sculpted 3D Venus Star-Gem
    case 'yellow-star':
      return (
        <g>
          {/* 4 Diagonal Secondary Rays */}
          <path
            d="M 100 58 L 114 86 L 142 100 L 114 114 L 100 142 L 86 114 L 58 100 L 86 86 Z"
            transform="rotate(45 100 100)"
            fill={g.main}
            stroke={p.ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* 4 Grand Cardinal Golden Star Rays */}
          <path
            d="M 100 44 L 113 87 L 156 100 L 113 113 L 100 156 L 87 113 L 44 100 L 87 87 Z"
            transform="translate(0 4)"
            fill={p.ink}
            opacity="0.22"
          />
          <path
            d="M 100 44 L 113 87 L 156 100 L 113 113 L 100 156 L 87 113 L 44 100 L 87 87 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Luminous White-Gold Pearl Center */}
          <circle cx="100" cy="100" r="14" fill={g.pearl} stroke={p.ink} strokeWidth="2.8" />
          <circle cx="96" cy="96" r="4.5" fill="#FFFFFF" />
        </g>
      );

    // 18. YELLOW HUMAN (Eb) — Sculpted 3D Golden Chalice of Wisdom & 3 Floating Sparks
    case 'yellow-human':
      return (
        <g>
          {/* Chalice Drop Shadow */}
          <ellipse cx="100" cy="150" rx="28" ry="8" fill={p.ink} opacity="0.22" />
          {/* 3 Floating Golden Wisdom Orbs above Goblet */}
          <circle cx="100" cy="54" r="7.5" fill={g.gold} stroke={p.ink} strokeWidth="2.6" />
          <circle cx="76" cy="64" r="5.5" fill={g.pearl} stroke={p.ink} strokeWidth="2.4" />
          <circle cx="124" cy="64" r="5.5" fill={g.pearl} stroke={p.ink} strokeWidth="2.4" />
          {/* Sculpted Chalice Cup */}
          <path
            d="M 64 78 H 136 C 136 112 120 124 100 124 C 80 124 64 112 64 78 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M 75 90 C 76 104 82 112 90 116" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
          {/* Stem & Pedestal */}
          <rect x="93" y="122" width="14" height="20" rx="4" fill={g.main} stroke={p.ink} strokeWidth="2.8" />
          <rect x="74" y="138" width="52" height="12" rx="6" fill={g.gold} stroke={p.ink} strokeWidth="3" />
          {/* Center Jewel on Cup */}
          <path d="M 100 90 L 108 100 L 100 110 L 92 100 Z" fill={g.pearl} stroke={p.ink} strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      );

    // 19. YELLOW WARRIOR (Cib) — Precision 3D Golden Shield & Crossed Feather-Spears
    case 'yellow-warrior':
      return (
        <g>
          {/* Crossed Spears behind Shield */}
          <path d="M 56 54 L 144 142 M 144 54 L 56 142" stroke={p.ink} strokeWidth="9" strokeLinecap="round" />
          <path d="M 56 54 L 144 142 M 144 54 L 56 142" stroke={g.main} strokeWidth="4.4" strokeLinecap="round" />
          {/* Drop Shadow */}
          <path
            d="M 100 54 L 138 68 V 104 C 138 128 120 144 100 152 C 80 144 62 128 62 104 V 68 Z"
            transform="translate(0 5)"
            fill={p.ink}
            opacity="0.24"
          />
          {/* Beveled 3D Kite Shield */}
          <path
            d="M 100 54 L 138 68 V 104 C 138 128 120 144 100 152 C 80 144 62 128 62 104 V 68 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Inner Shield Crest */}
          <path
            d="M 100 65 L 128 76 V 104 C 128 121 114 134 100 140 C 86 134 72 121 72 104 V 76 Z"
            fill={g.pearl}
            stroke={p.primary}
            strokeWidth="2.2"
          />
          {/* Radiant Star-Emblem on Shield */}
          <path
            d="M 100 80 L 106 95 L 121 101 L 106 107 L 100 122 L 94 107 L 79 101 L 94 95 Z"
            fill={g.gold}
            stroke={p.ink}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      );

    // 20. YELLOW SUN (Ahau) — Sculpted 3D Mayan Solar Crown Disc & Serene Ahau Face Glyph
    case 'yellow-sun':
    default: {
      const rays = Array.from({ length: 12 }, (_, idx) => idx * 30);
      return (
        <g>
          {/* 12 Precision Sculpted Solar Crown Triangles */}
          {rays.map((deg) => (
            <path
              key={deg}
              d="M 100 42 L 108 58 H 92 Z"
              transform={`rotate(${deg} 100 100)`}
              fill={deg % 60 === 0 ? g.gold : g.main}
              stroke={p.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          ))}
          {/* Sun Disc Drop Shadow */}
          <circle cx="100" cy="105" r="38" fill={p.ink} opacity="0.22" />
          {/* Plump Golden Solar Disc */}
          <circle cx="100" cy="100" r="38" fill={g.gold} stroke={p.ink} strokeWidth="3.4" />
          <path d="M 76 78 A 30 30 0 0 1 116 70" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.86" />
          {/* Classic Geometric Mayan Ahau Emblem (Twin Dot-Eyes + Serene Cheek Arc) */}
          <circle cx="87" cy="94" r="6" fill={g.pearl} stroke={p.ink} strokeWidth="2.6" />
          <circle cx="87" cy="94" r="2.2" fill={p.ink} />
          <circle cx="113" cy="94" r="6" fill={g.pearl} stroke={p.ink} strokeWidth="2.6" />
          <circle cx="113" cy="94" r="2.2" fill={p.ink} />
          <path d="M 88 112 Q 100 122 112 112" fill="none" stroke={p.ink} strokeWidth="3.4" strokeLinecap="round" />
        </g>
      );
    }
  }
}
