import { useId } from 'react';
import {
  TZOLKIN_COLOR_META,
  type OriasTzolkinCastleData,
  type OriasTzolkinNawalData,
  type OriasTzolkinPalette,
} from '../../tokens/tzolkinCatalog';

export interface OriasTzolkinNawalArtworkProps {
  nawal: OriasTzolkinNawalData;
  className?: string;
}

export interface OriasTzolkinCastleArtworkProps {
  castle: OriasTzolkinCastleData;
  className?: string;
}

function Star4({
  cx,
  cy,
  r = 6,
  fill = '#FFD426',
  stroke = 'none',
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const ir = r * 0.34;
  return (
    <path
      d={`M ${cx} ${cy - r} L ${cx + ir} ${cy - ir} L ${cx + r} ${cy} L ${cx + ir} ${cy + ir} L ${cx} ${cy + r} L ${cx - ir} ${cy + ir} L ${cx - r} ${cy} L ${cx - ir} ${cy - ir} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke === 'none' ? 0 : 0.8}
      strokeLinejoin="round"
    />
  );
}

// ============================================================================
// 20 BESPOKE TZOLK'IN NAWAL VECTOR ARTWORKS (Color-Matched Magical Playful)
// ============================================================================

function renderNawalMotif(nawal: OriasTzolkinNawalData, p: OriasTzolkinPalette) {
  switch (nawal.id) {
    case 'red-dragon': // 01 · Imix — Playful Coiled Crimson Celestial Dragon & Flame Pearl
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M44 128 C38 96 58 64 92 64 C118 64 134 80 132 102 C130 120 112 132 94 126 C80 121 76 106 86 96 C94 88 106 92 108 100"
            fill={p.midTint}
          />
          {/* Playful Dragon Crest & Horns */}
          <path d="M56 76 L46 58 L68 68" fill={p.primary} />
          <path d="M74 65 L72 48 L86 63" fill={p.spark} />
          {/* Dragon Snout & Cute Eye */}
          <circle cx="66" cy="86" r="3" fill={p.deep} stroke="none" />
          <circle cx="96" cy="102" r="9" fill={p.spark} stroke={p.primary} strokeWidth="1.8" />
          <Star4 cx={138} cy={62} r={7} fill={p.spark} stroke={p.primary} />
          <Star4 cx={48} cy={136} r={5} fill={p.primary} />
        </g>
      );

    case 'white-wind': // 02 · Ik — Spiraling Silver-White Breath Gusts & Crystal Wind Chime
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 74 H114 C126 74 132 66 130 58 C128 50 118 48 112 54" fill="none" />
          <path d="M44 96 H134 C144 96 150 104 146 112 C142 120 132 120 128 113" fill="none" stroke={p.spark} strokeWidth="2.6" />
          <path d="M52 118 H106 C116 118 122 126 118 134 C114 140 104 140 100 134" fill="none" />
          {/* Mayan Ik T-Window Crystal Emblem */}
          <path d="M70 68 H110 V84 H98 V112 H82 V84 H70 Z" fill="#FFFFFF" stroke={p.primary} strokeWidth="2" />
          <Star4 cx={90} cy={90} r={6} fill={p.spark} />
          <Star4 cx={52} cy={56} r={5} fill="#93D2FF" />
        </g>
      );

    case 'blue-night': // 03 · Akbal — Starry Sapphire Temple Portal & Dream Crescent
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M46 142 V84 C46 56 66 42 90 42 C114 42 134 56 134 84 V142 Z" fill={p.deep} />
          <path d="M58 142 V88 C58 66 72 54 90 54 C108 54 122 66 122 88 V142 Z" fill={p.primary} />
          {/* Glowing Dream Crescent Inside Portal */}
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

    case 'yellow-seed': // 04 · Kan — Sprouting Golden Crystal Seed & Radiant Aura
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="96" r="44" fill={p.midTint} fillOpacity="0.6" stroke="none" />
          {/* Faceted Golden Seed */}
          <path d="M90 56 C112 72 118 106 90 134 C62 106 68 72 90 56 Z" fill="#FFD426" />
          <path d="M90 56 V134" stroke={p.deep} strokeWidth="1.6" />
          {/* Sprouting Twin Crystal Leaves */}
          <path d="M90 58 C84 44 70 38 62 46 C66 56 78 60 90 58 Z" fill="#FFFFFF" stroke={p.primary} />
          <path d="M90 58 C96 44 110 38 118 46 C114 56 102 60 90 58 Z" fill="#FFFFFF" stroke={p.primary} />
          <Star4 cx={90} cy={96} r={8} fill="#FFFFFF" stroke={p.primary} />
          <Star4 cx={48} cy={78} r={5.5} fill={p.spark} />
          <Star4 cx={132} cy={78} r={5.5} fill={p.spark} />
        </g>
      );

    case 'red-serpent': // 05 · Chicchan — Undulating Feathered Crimson Serpent
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Graceful S-Curve Serpent Body */}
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
          {/* Cute Feathered Serpent Head & Plume */}
          <circle cx="76" cy="56" r="11" fill={p.primary} />
          <path d="M76 45 L84 34 L88 46" fill={p.spark} stroke={p.deep} strokeWidth="1.5" />
          <circle cx="73" cy="55" r="2.2" fill="#FFFFFF" stroke="none" />
          <path d="M65 58 L56 60" stroke={p.spark} strokeWidth="2" />
          {/* Tail Rattle Star */}
          <Star4 cx={52} cy={138} r={7} fill={p.spark} stroke={p.deep} />
          <Star4 cx={134} cy={112} r={5.5} fill={p.primary} />
        </g>
      );

    case 'white-worldbridger': // 06 · Cimi — Luminous Crystal Bridge Linking Twin Realms
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Twin Floating Cloud Realms */}
          <circle cx="48" cy="116" r="18" fill="#FFFFFF" stroke={p.primary} />
          <circle cx="132" cy="116" r="18" fill="#FFFFFF" stroke={p.primary} />
          {/* Grand Arched Crystal Rainbow Bridge */}
          <path d="M46 110 C62 60 118 60 134 110" fill="none" stroke={p.spark} strokeWidth="7" />
          <path d="M46 110 C62 60 118 60 134 110" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="5 5" />
          {/* Central Portal Halo */}
          <circle cx="90" cy="76" r="14" fill="#FFFFFF" stroke={p.primary} />
          <Star4 cx={90} cy={76} r={7.5} fill="#FFD426" stroke={p.deep} />
          <Star4 cx={48} cy={116} r={5} fill={p.spark} />
          <Star4 cx={132} cy={116} r={5} fill={p.spark} />
        </g>
      );

    case 'blue-hand': // 07 · Manik — Open Healing Sapphire Palm Radiating Crystal Star
      return (
        <g stroke={p.deep} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          {/* Open Playful Stylized Hand */}
          <path
            d="M66 142 V102 C66 96 58 92 56 82 C54 74 62 72 66 80 V58 C66 52 75 52 75 58 V80 V50 C75 44 85 44 85 50 V78 V52 C85 46 95 46 95 52 V80 V60 C95 54 105 54 105 60 V94 C105 94 116 86 122 92 C128 98 118 112 110 122 L106 142 Z"
            fill={p.midTint}
          />
          {/* Glowing Healing Star in Palm */}
          <circle cx="88" cy="108" r="15" fill="#FFFFFF" stroke={p.primary} strokeWidth="1.8" />
          <Star4 cx={88} cy={108} r={9} fill={p.spark} stroke={p.deep} />
          <Star4 cx={132} cy={58} r={6} fill={p.primary} />
        </g>
      );

    case 'yellow-star': // 08 · Lamat — Grand 8-Point Golden Harmonic Crystal Star
      return (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="90" r="46" fill={p.midTint} fillOpacity="0.65" stroke={p.primary} strokeDasharray="4 6" />
          {/* 4 Diagonal Rays */}
          <g transform="translate(90 90) rotate(45)">
            <Star4 cx={0} cy={0} r={34} fill="#FFFFFF" stroke={p.primary} />
          </g>
          {/* Main 4-Point Citrine Star */}
          <Star4 cx={90} cy={90} r={44} fill="#FFD426" stroke={p.deep} />
          <circle cx="90" cy="90" r="10" fill="#FFFFFF" stroke={p.spark} strokeWidth="2" />
          {/* 4 Corner Harmonic Dots */}
          <circle cx="52" cy="52" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="128" cy="52" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="52" cy="128" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="128" cy="128" r="5" fill={p.spark} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      );

    case 'red-moon': // 09 · Muluc — Crimson Lunar Orb Above Shimmering Water Ripples
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Glowing Crimson Full & Crescent Moon */}
          <circle cx="90" cy="74" r="28" fill={p.primary} />
          <path
            d="M96 50 C82 54 74 66 76 80 C78 92 90 100 104 96 C94 104 78 102 70 92 C60 80 62 62 74 52 C80 48 89 47 96 50 Z"
            fill={p.midTint}
            stroke="none"
          />
          {/* Water Droplet Jewel */}
          <path d="M90 106 C96 116 96 122 90 124 C84 122 84 116 90 106 Z" fill={p.spark} stroke={p.deep} strokeWidth="1.5" />
          {/* Flowing Purification Waves */}
          <path d="M40 132 Q65 122 90 132 T140 132" fill="none" stroke={p.primary} strokeWidth="3" />
          <path d="M52 144 Q90 136 128 144" fill="none" stroke={p.deep} strokeWidth="2" />
          <Star4 cx={132} cy={54} r={6} fill={p.spark} stroke={p.deep} />
        </g>
      );

    case 'white-dog': // 10 · Oc — Cute Crystal Guardian Dog Silhouette & Glowing Heart
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Playful Geometric White Guardian Dog Head */}
          <path d="M62 70 L50 44 L76 58 Z" fill="#FFFFFF" />
          <path d="M118 70 L130 44 L104 58 Z" fill="#FFFFFF" />
          <path d="M58 68 C58 54 122 54 122 68 L116 106 C114 120 102 126 90 126 C78 126 66 120 64 106 Z" fill="#FFFFFF" />
          {/* Friendly Eyes & Nose */}
          <circle cx="76" cy="84" r="3.2" fill={p.deep} stroke="none" />
          <circle cx="104" cy="84" r="3.2" fill={p.deep} stroke="none" />
          <path d="M84 96 H96 L90 103 Z" fill={p.spark} stroke={p.deep} strokeWidth="1.4" />
          {/* Heart Collar Medallion */}
          <path
            d="M90 146 C78 138 74 130 80 125 C84 122 88 125 90 128 C92 125 96 122 100 125 C106 130 102 138 90 146 Z"
            fill="#FB7185"
            stroke="#9F1239"
            strokeWidth="1.5"
          />
          <Star4 cx={90} cy={46} r={5.5} fill={p.spark} />
        </g>
      );

    case 'blue-monkey': // 11 · Chuen — Playful Mischievous Blue Monkey & Magic Jester Stars
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Playful Curly Tail Swirl */}
          <path d="M126 126 C144 124 148 104 136 96 C128 91 122 98 126 104" fill="none" stroke={p.primary} strokeWidth="3.2" />
          {/* Monkey Ears & Round Face */}
          <circle cx="54" cy="88" r="12" fill={p.midTint} />
          <circle cx="126" cy="88" r="12" fill={p.midTint} />
          <circle cx="90" cy="92" r="32" fill={p.primary} />
          <ellipse cx="90" cy="100" rx="22" ry="18" fill="#FFFFFF" stroke="none" />
          {/* Sparkling Playful Eyes & Grin */}
          <circle cx="78" cy="84" r="3.5" fill="#FFFFFF" stroke="none" />
          <circle cx="102" cy="84" r="3.5" fill="#FFFFFF" stroke="none" />
          <path d="M78 102 Q90 112 102 102" fill="none" stroke={p.deep} strokeWidth="2.4" />
          {/* Magic Jester Star Crown */}
          <path d="M68 62 L78 44 L90 58 L102 44 L112 62" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
          <Star4 cx={90} cy={42} r={6} fill="#FFFFFF" stroke={p.primary} />
        </g>
      );

    case 'yellow-human': // 12 · Eb — Radiant Golden Chalice-Crown of Free Will & Wisdom
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Radiating Wisdom Halo */}
          <circle cx="90" cy="76" r="30" fill="#FFD426" fillOpacity="0.45" stroke={p.primary} strokeDasharray="4 4" />
          {/* Stylized Golden Vessel / Human Silhouette */}
          <circle cx="90" cy="68" r="16" fill="#FFD426" />
          <path d="M58 140 C58 112 72 98 90 98 C108 98 122 112 122 140 Z" fill="#FFFFFF" />
          <path d="M72 98 L90 120 L108 98" fill={p.midTint} />
          {/* Floating Star of Free Will */}
          <Star4 cx={90} cy={68} r={7.5} fill="#FFFFFF" stroke={p.spark} />
          <Star4 cx={48} cy={66} r={5.5} fill={p.spark} />
          <Star4 cx={132} cy={66} r={5.5} fill={p.spark} />
        </g>
      );

    case 'red-skywalker': // 13 · Ben — Celestial Crimson Pillar Ladder Climbing to Stars
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Twin Celestial Pillars */}
          <rect x="64" y="54" width="12" height="86" rx="6" fill={p.primary} />
          <rect x="104" y="54" width="12" height="86" rx="6" fill={p.primary} />
          {/* Glowing Ladder Rungs */}
          <line x1="76" y1="74" x2="104" y2="74" stroke={p.spark} strokeWidth="3.5" />
          <line x1="76" y1="96" x2="104" y2="96" stroke={p.spark} strokeWidth="3.5" />
          <line x1="76" y1="118" x2="104" y2="118" stroke={p.spark} strokeWidth="3.5" />
          {/* Sky Cloud & Star Crown */}
          <path d="M46 58 Q90 36 134 58" fill="none" stroke={p.primary} strokeWidth="2.6" />
          <Star4 cx={90} cy={44} r={9} fill={p.spark} stroke={p.deep} />
          <Star4 cx={46} cy={92} r={5} fill={p.primary} />
          <Star4 cx={134} cy={92} r={5} fill={p.primary} />
        </g>
      );

    case 'white-wizard': // 14 · Ix — Enchanted Crystal Wizard Hat & Timeless Astral Eye
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Pointed Crystal Wizard Hat */}
          <path d="M90 38 L122 104 H58 Z" fill="#FFFFFF" />
          <ellipse cx="90" cy="106" rx="46" ry="12" fill={p.midTint} />
          {/* Hat Band & Timeless Star */}
          <path d="M66 90 H114" stroke={p.spark} strokeWidth="4" />
          <Star4 cx={90} cy={70} r={8.5} fill="#FFD426" stroke={p.deep} />
          {/* Three Floating Enchantment Orbs */}
          <circle cx="64" cy="134" r="6" fill="#FFFFFF" stroke={p.spark} />
          <circle cx="90" cy="138" r="8" fill={p.spark} fillOpacity="0.35" stroke={p.deep} />
          <circle cx="116" cy="134" r="6" fill="#FFFFFF" stroke={p.spark} />
        </g>
      );

    case 'blue-eagle': // 15 · Men — Soaring Sapphire Eagle Wings & Visionary Eye
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Grand Geometric Blue Eagle Wings */}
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
          {/* Eagle Crown & Visionary Citrine Eye */}
          <circle cx="90" cy="70" r="14" fill="#FFFFFF" />
          <circle cx="90" cy="70" r="6" fill={p.spark} stroke={p.deep} strokeWidth="1.4" />
          <Star4 cx={90} cy={44} r={6.5} fill={p.spark} stroke={p.deep} />
        </g>
      );

    case 'yellow-warrior': // 16 · Cib — Golden Solar Shield & Radiant Courage Staff
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Diagonal Golden Staff */}
          <line x1="48" y1="138" x2="132" y2="52" stroke={p.deep} strokeWidth="3.5" />
          <Star4 cx={134} cy={50} r={8} fill="#FFD426" stroke={p.deep} />
          {/* Playful Ornate Golden Shield */}
          <path d="M58 64 H122 V102 C122 122 106 136 90 144 C74 136 58 122 58 102 Z" fill="#FFD426" />
          <path d="M68 74 H112 V100 C112 114 101 124 90 130 C79 124 68 114 68 100 Z" fill="#FFFFFF" stroke={p.primary} strokeWidth="1.6" />
          {/* Questioning Intelligence Emblem */}
          <Star4 cx={90} cy={98} r={10} fill={p.spark} stroke={p.deep} />
        </g>
      );

    case 'red-earth': // 17 · Caban — Spinning Crimson Compass Globe & Synchronicity Rings
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Tilted Synchronicity Orbit Ring */}
          <ellipse cx="90" cy="92" rx="52" ry="18" transform="rotate(-22 90 92)" fill="none" stroke={p.spark} strokeWidth="2.8" />
          {/* Crimson Earth Medallion */}
          <circle cx="90" cy="92" r="34" fill={p.primary} />
          <path d="M64 80 Q90 68 116 80 M62 104 Q90 116 118 104" fill="none" stroke={p.midTint} strokeWidth="2" />
          <ellipse cx="90" cy="92" rx="14" ry="34" fill="none" stroke={p.midTint} strokeWidth="2" />
          {/* Compass Center Star */}
          <Star4 cx={90} cy={92} r={10} fill="#FFFFFF" stroke={p.deep} />
          <circle cx="136" cy="72" r="5" fill={p.spark} stroke={p.deep} strokeWidth="1.4" />
        </g>
      );

    case 'white-mirror': // 18 · Etznab — Faceted Silver Prism Diamond Reflecting Twin Stars
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Faceted Crystal Mirror Diamond */}
          <path d="M90 38 L134 90 L90 142 L46 90 Z" fill="#FFFFFF" />
          <path d="M90 54 L120 90 L90 126 L60 90 Z" fill={p.midTint} stroke={p.spark} strokeWidth="1.6" />
          <line x1="90" y1="38" x2="90" y2="142" stroke={p.primary} strokeWidth="1.5" />
          <line x1="46" y1="90" x2="134" y2="90" stroke={p.primary} strokeWidth="1.5" />
          <Star4 cx={90} cy={90} r={9} fill={p.spark} stroke={p.deep} />
          <Star4 cx={46} cy={52} r={5} fill="#93D2FF" />
          <Star4 cx={134} cy={128} r={5} fill="#93D2FF" />
        </g>
      );

    case 'blue-storm': // 19 · Cauac — Swirling Sapphire Vortex & Citrine Lightning
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Swirling Storm Cloud Crown */}
          <path
            d="M48 86 H132 C142 86 148 78 146 70 C144 62 136 58 128 58 C124 46 112 40 98 42 C88 43 80 48 76 56 C64 54 52 62 50 74 C44 76 42 86 48 86 Z"
            fill={p.primary}
          />
          {/* Playful Citrine Lightning Bolt */}
          <path d="M96 72 L76 106 H94 L82 142 L116 98 H96 Z" fill={p.spark} stroke={p.deep} strokeWidth="1.8" />
          {/* Crystal Raindrops */}
          <path d="M56 104 L50 118 M126 104 L120 118 M136 116 L130 130" stroke={p.primary} strokeWidth="2.6" />
          <Star4 cx={56} cy={132} r={5.5} fill="#93D2FF" />
        </g>
      );

    case 'yellow-sun': // 20 · Ahau — Jubilant Golden Solar Face & Radiant Crystal Rays
    default:
      return (
        <g stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* 12 Golden Sunburst Rays */}
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={90 + Math.cos(rad) * 34}
                y1={90 + Math.sin(rad) * 34}
                x2={90 + Math.cos(rad) * (i % 2 === 0 ? 52 : 44)}
                y2={90 + Math.sin(rad) * (i % 2 === 0 ? 52 : 44)}
                stroke={i % 2 === 0 ? '#E5B800' : p.spark}
                strokeWidth={i % 2 === 0 ? 3 : 2}
              />
            );
          })}
          {/* Radiant Ahau Sun Disk */}
          <circle cx="90" cy="90" r="30" fill="#FFD426" />
          <circle cx="90" cy="90" r="22" fill="#FFFBE3" stroke={p.primary} strokeWidth="1.4" />
          {/* Playful Smiling Solar Face */}
          <circle cx="81" cy="86" r="2.8" fill={p.deep} stroke="none" />
          <circle cx="99" cy="86" r="2.8" fill={p.deep} stroke="none" />
          <path d="M81 97 Q90 105 99 97" fill="none" stroke={p.deep} strokeWidth="2.2" />
        </g>
      );
  }
}

/**
 * OriasTzolkinNawalArtwork — Bespoke Magical-Playful Vector Asset for All 20 Tzolk'in Nawals
 */
export function OriasTzolkinNawalArtwork({
  nawal,
  className = '',
}: OriasTzolkinNawalArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `orias-tz-nawal-${uid}`;
  const palette = TZOLKIN_COLOR_META[nawal.color].palette;

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      role="img"
      aria-label={`Aset Tzolkin Nawal ${nawal.name} (${nawal.nameId})`}
      className={`w-full h-full ${className}`}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor={palette.softBg} />
          <stop offset="100%" stopColor={palette.midTint} stopOpacity="0.65" />
        </radialGradient>
      </defs>

      {/* Color-Matched Medallion Canvas */}
      <rect x="6" y="6" width="168" height="168" rx="22" fill={`url(#${bgId})`} />

      {/* Mesoamerican-Orias Stepped Crystal Inner Frame */}
      <rect
        x="14"
        y="14"
        width="152"
        height="152"
        rx="16"
        stroke={palette.border}
        strokeWidth="1.4"
        strokeDasharray="6 4"
      />

      {/* Corner Accent Dots */}
      <circle cx="24" cy="24" r="2.5" fill={palette.primary} />
      <circle cx="156" cy="24" r="2.5" fill={palette.spark} />
      <circle cx="24" cy="156" r="2.5" fill={palette.spark} />
      <circle cx="156" cy="156" r="2.5" fill={palette.primary} />

      {renderNawalMotif(nawal, palette)}
    </svg>
  );
}

// ============================================================================
// 5 BESPOKE TZOLK'IN CASTLE VECTOR ARTWORKS (Red · White · Blue · Yellow · Green)
// ============================================================================

/**
 * OriasTzolkinCastleArtwork — Whimsical Color-Matched Fantasy Citadel for Each of the 5 Tzolk'in Castles
 */
export function OriasTzolkinCastleArtwork({
  castle,
  className = '',
}: OriasTzolkinCastleArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const skyId = `orias-tz-castle-${uid}`;
  const p = TZOLKIN_COLOR_META[castle.color].palette;

  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      role="img"
      aria-label={`Aset Tzolkin Castle ${castle.name} (${castle.nameId})`}
      className={`w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id={skyId} x1="110" y1="0" x2="110" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.midTint} stopOpacity="0.72" />
          <stop offset="58%" stopColor={p.softBg} />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect x="4" y="4" width="212" height="172" rx="18" fill={`url(#${skyId})`} />

      {/* Ambient Celestial Halo Behind Citadel */}
      <circle cx="110" cy="86" r="54" fill="#FFFFFF" fillOpacity="0.68" />
      <circle
        cx="110"
        cy="86"
        r="64"
        stroke={p.border}
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />

      {/* Floating Miniature Ground Island / Pedestal */}
      <ellipse cx="110" cy="148" rx="76" ry="12" fill={p.midTint} stroke={p.primary} strokeWidth="1.5" />
      <path d="M52 150 L92 168 L110 160 L128 168 L168 150" fill={p.softBg} stroke={p.border} strokeWidth="1.3" />

      {/* Unique Architectural Silhouette per Castle Color */}
      {castle.color === 'red' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Rising Eastern Sun Behind Red Citadel */}
          <path d="M74 96 A36 36 0 0 1 146 96" fill="#FFD426" stroke={p.primary} strokeWidth="1.6" />
          {/* Twin Flame Towers & Central Keep */}
          <rect x="58" y="88" width="24" height="58" rx="4" fill="#FFFFFF" />
          <path d="M54 88 L70 58 L86 88 Z" fill={p.primary} />
          <rect x="138" y="88" width="24" height="58" rx="4" fill="#FFFFFF" />
          <path d="M134 88 L150 58 L166 88 Z" fill={p.primary} />
          <rect x="82" y="76" width="56" height="70" rx="5" fill={p.softBg} />
          <path d="M78 76 L110 42 L142 76 Z" fill={p.primary} />
          {/* Turning Astrolabe Gate */}
          <path d="M96 146 V116 C96 106 124 106 124 116 V146 Z" fill={p.deep} />
          <circle cx="110" cy="122" r="7" fill={p.spark} stroke="none" />
          <Star4 cx={110} cy={32} r={7.5} fill="#FFD426" stroke={p.deep} />
        </g>
      )}

      {castle.color === 'white' && (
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
      )}

      {castle.color === 'blue' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Arcane Sapphire Observatory Domes */}
          <rect x="56" y="96" width="26" height="50" rx="5" fill={p.midTint} />
          <path d="M56 96 A13 13 0 0 1 82 96 Z" fill={p.primary} />
          <rect x="138" y="96" width="26" height="50" rx="5" fill={p.midTint} />
          <path d="M138 96 A13 13 0 0 1 164 96 Z" fill={p.primary} />
          {/* Central Magic Keep & Celestial Dome */}
          <rect x="82" y="76" width="56" height="70" rx="6" fill="#FFFFFF" />
          <path d="M82 76 A28 28 0 0 1 138 76 Z" fill={p.primary} />
          <line x1="110" y1="48" x2="110" y2="34" stroke={p.deep} strokeWidth="2.2" />
          <Star4 cx={110} cy={30} r={8} fill={p.spark} stroke={p.deep} />
          {/* Glowing Portal Window & Arch */}
          <circle cx="110" cy="96" r="10" fill={p.midTint} stroke={p.primary} />
          <path d="M96 146 V120 C96 112 124 112 124 120 V146 Z" fill={p.deep} />
          <Star4 cx={110} cy={96} r={5} fill={p.spark} />
        </g>
      )}

      {castle.color === 'yellow' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Mayan-Orias Golden Stepped Sun Pyramid Palace */}
          <rect x="46" y="124" width="128" height="22" rx="5" fill="#FFD426" />
          <rect x="62" y="102" width="96" height="22" rx="5" fill="#FFE678" />
          <rect x="78" y="80" width="64" height="22" rx="5" fill="#FFFFFF" />
          {/* Crown Temple Top */}
          <rect x="90" y="54" width="40" height="26" rx="5" fill="#FFD426" />
          <path d="M86 54 L94 40 L102 48 L110 34 L118 48 L126 40 L134 54 Z" fill="#FFFFFF" stroke={p.deep} />
          {/* Central Grand Staircase */}
          <path d="M98 146 L102 80 H118 L122 146 Z" fill="#FFFCE6" />
          <line x1="101" y1="96" x2="119" y2="96" stroke={p.primary} />
          <line x1="100" y1="112" x2="120" y2="112" stroke={p.primary} />
          <line x1="99" y1="128" x2="121" y2="128" stroke={p.primary} />
          <Star4 cx={110} cy={24} r={7.5} fill={p.spark} stroke="#FFFFFF" />
        </g>
      )}

      {castle.color === 'green' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Enchanted Matrix Ring Around Central Citadel */}
          <ellipse cx="110" cy="100" rx="72" ry="22" fill="none" stroke={p.primary} strokeWidth="2" strokeDasharray="6 4" />
          {/* Emerald Garden Spires */}
          <rect x="60" y="94" width="22" height="52" rx="6" fill={p.midTint} />
          <path d="M58 94 L71 64 L84 94 Z" fill={p.primary} />
          <rect x="138" y="94" width="22" height="52" rx="6" fill={p.midTint} />
          <path d="M136 94 L149 64 L162 94 Z" fill={p.primary} />
          <rect x="82" y="72" width="56" height="74" rx="8" fill="#FFFFFF" />
          <path d="M80 72 L110 36 L140 72 Z" fill={p.primary} />
          {/* 4-Color Directional Matrix Gems Floating Around Green Castle */}
          <circle cx="42" cy="84" r="5.5" fill="#D93829" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="62" cy="48" r="5.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
          <circle cx="158" cy="48" r="5.5" fill="#1D63D8" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="178" cy="84" r="5.5" fill="#FFD426" stroke="#854D0E" strokeWidth="1.4" />
          {/* Glowing Heart Gate */}
          <path d="M96 146 V112 C96 102 124 102 124 112 V146 Z" fill={p.midTint} stroke={p.primary} />
          <Star4 cx={110} cy={120} r={7} fill={p.spark} stroke={p.deep} />
          <Star4 cx={110} cy={26} r={8} fill={p.spark} stroke={p.deep} />
        </g>
      )}

      {/* Ambient Twinkles */}
      <Star4 cx={34} cy={38} r={5} fill={p.spark} />
      <Star4 cx={186} cy={42} r={5} fill={p.primary} />
    </svg>
  );
}
