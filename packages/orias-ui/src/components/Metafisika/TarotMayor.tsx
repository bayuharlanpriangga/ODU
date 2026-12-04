import { SuitEmblem } from './TarotMinor/TarotMinor';
import { Star4 } from './shared';

// ============================================================================
// MAJOR ARCANA BESPOKE SYMBOLIC ILLUSTRATIONS (All 22 Unique Cards!)
// ============================================================================

export function renderMajorArtwork(num: number) {
  switch (num) {
    case 0: // The Fool — Crystal Cliff, Rising Citrine Sun, Floating Star-Bundle
      return (
        <g>
          <circle cx="128" cy="64" r="22" fill="#FFD426" stroke="#E5B800" strokeWidth="1.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={128 + Math.cos(r) * 25}
                y1={64 + Math.sin(r) * 25}
                x2={128 + Math.cos(r) * 32}
                y2={64 + Math.sin(r) * 32}
                stroke="#FFD426"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            );
          })}
          {/* Crystal Cliff */}
          <path d="M24 190 L86 140 L118 190 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.5" />
          <path d="M86 140 L94 190" stroke="#93D2FF" strokeWidth="1.2" />
          {/* Playful Wanderer Wand & Star Satchel */}
          <line x1="56" y1="126" x2="112" y2="96" stroke="#5227CC" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="58" cy="134" r="11" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.4" />
          <Star4 cx={116} cy={94} r={8} />
          {/* Blooming White Rose */}
          <circle cx="126" cy="144" r="9" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.4" />
          <circle cx="126" cy="144" r="3.5" fill="#FFD426" />
          <path d="M126 153 V172" stroke="#49A6F2" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 1: // The Magician — Infinity Halo & 4 Floating Elemental Tools
      return (
        <g>
          {/* Infinity Lemniscate Halo */}
          <path
            d="M66 64 C66 54 80 54 90 64 C100 74 114 74 114 64 C114 54 100 54 90 64 C80 74 66 74 66 64 Z"
            stroke="#FFD426"
            strokeWidth="3.2"
            fill="none"
          />
          {/* Central Luminous Magic Wand */}
          <line x1="90" y1="84" x2="90" y2="148" stroke="#5227CC" strokeWidth="4.5" strokeLinecap="round" />
          <Star4 cx={90} cy={82} r={10} />
          {/* 4 Orbiting Elemental Tools */}
          <SuitEmblem suit="wands" x={48} y={108} scale={0.72} />
          <SuitEmblem suit="cups" x={132} y={108} scale={0.72} />
          <SuitEmblem suit="swords" x={54} y={150} scale={0.72} />
          <SuitEmblem suit="pentacles" x={126} y={150} scale={0.72} />
          {/* Altar Pedestal */}
          <rect x="44" y="172" width="92" height="12" rx="6" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
        </g>
      );

    case 2: // The High Priestess — Twin Pillars B & J, Crescent Crown, Astral Scroll
      return (
        <g>
          {/* Twin Pillars */}
          <rect x="34" y="64" width="22" height="118" rx="6" fill="#3B1899" stroke="#5227CC" strokeWidth="1.4" />
          <rect x="124" y="64" width="22" height="118" rx="6" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          <text x="45" y="128" textAnchor="middle" fill="#FFD426" fontSize="13" fontWeight="700" fontFamily="monospace">B</text>
          <text x="135" y="128" textAnchor="middle" fill="#5227CC" fontSize="13" fontWeight="700" fontFamily="monospace">J</text>
          {/* Triple Moon Crown */}
          <circle cx="90" cy="78" r="14" fill="#FFD426" stroke="#A67C00" strokeWidth="1.2" />
          <path d="M68 68 C62 72 62 84 68 88 C66 82 66 74 68 68 Z" fill="#93D2FF" stroke="#0A549E" strokeWidth="1" />
          <path d="M112 68 C118 72 118 84 112 88 C114 82 114 74 112 68 Z" fill="#93D2FF" stroke="#0A549E" strokeWidth="1" />
          {/* Astral Scroll */}
          <rect x="68" y="114" width="44" height="52" rx="8" fill="#FFFFFF" stroke="#7C5AF0" strokeWidth="1.5" />
          <line x1="76" y1="130" x2="104" y2="130" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />
          <line x1="76" y1="142" x2="104" y2="142" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />
          <Star4 cx={90} cy={156} r={5} />
        </g>
      );

    case 3: // The Empress — 12-Star Crown, Venus Heart Shield & Blooming Lotus
      return (
        <g>
          {/* Halo of Stars */}
          {[-50, -30, -10, 10, 30, 50].map((deg) => {
            const r = ((deg - 90) * Math.PI) / 180;
            return (
              <Star4
                key={deg}
                cx={90 + Math.cos(r) * 44}
                cy={94 + Math.sin(r) * 44}
                r={5.5}
              />
            );
          })}
          {/* Venus Prism Emblem */}
          <circle cx="90" cy="96" r="24" fill="#FFF8D4" stroke="#E5B800" strokeWidth="2" />
          <circle cx="90" cy="92" r="10" fill="none" stroke="#5227CC" strokeWidth="2.4" />
          <line x1="90" y1="102" x2="90" y2="118" stroke="#5227CC" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="82" y1="111" x2="98" y2="111" stroke="#5227CC" strokeWidth="2.4" strokeLinecap="round" />
          {/* Crystal Lotus Blossom */}
          <path d="M90 132 C74 146 66 164 90 176 C114 164 106 146 90 132 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.5" />
          <path d="M90 176 C62 174 44 156 54 140 C68 148 78 160 90 176 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          <path d="M90 176 C118 174 136 156 126 140 C112 148 102 160 90 176 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
        </g>
      );

    case 4: // The Emperor — Geometric Prism Throne, Crown & Ankh Scepter
      return (
        <g>
          {/* Architectural Prism Throne */}
          <rect x="46" y="72" width="88" height="108" rx="10" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.8" />
          <rect x="58" y="84" width="64" height="84" rx="6" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.3" />
          {/* Sovereign Crown */}
          <path
            d="M62 72 L66 50 L78 62 L90 44 L102 62 L114 50 L118 72 Z"
            fill="#FFD426"
            stroke="#3B1899"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Crystal Ankh Scepter & Orb */}
          <circle cx="90" cy="108" r="12" fill="none" stroke="#5227CC" strokeWidth="3.2" />
          <line x1="90" y1="120" x2="90" y2="156" stroke="#5227CC" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="74" y1="134" x2="106" y2="134" stroke="#5227CC" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="90" cy="108" r="4" fill="#FFD426" />
        </g>
      );

    case 5: // The Hierophant — Crossed Crystal Keys & Triple Crown
      return (
        <g>
          {/* Sacred Arch */}
          <path d="M44 182 V96 C44 64 64 46 90 46 C116 46 136 64 136 96 V182" stroke="#93D2FF" strokeWidth="2" fill="#F6FAFF" />
          {/* Triple Tier Crown */}
          <rect x="74" y="64" width="32" height="10" rx="4" fill="#FFD426" stroke="#5227CC" strokeWidth="1.2" />
          <rect x="78" y="54" width="24" height="10" rx="4" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.2" />
          <Star4 cx={90} cy={46} r={7} />
          {/* Crossed Keys */}
          <g transform="translate(90 132) rotate(-36)">
            <circle cx="0" cy="-26" r="10" fill="#FFD426" stroke="#5227CC" strokeWidth="1.5" />
            <rect x="-2.4" y="-16" width="4.8" height="44" rx="2" fill="#5227CC" />
            <rect x="2.4" y="14" width="8" height="4" rx="1.5" fill="#5227CC" />
            <rect x="2.4" y="21" width="6" height="4" rx="1.5" fill="#5227CC" />
          </g>
          <g transform="translate(90 132) rotate(36)">
            <circle cx="0" cy="-26" r="10" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.5" />
            <rect x="-2.4" y="-16" width="4.8" height="44" rx="2" fill="#49A6F2" />
            <rect x="-10.4" y="14" width="8" height="4" rx="1.5" fill="#49A6F2" />
            <rect x="-8.4" y="21" width="6" height="4" rx="1.5" fill="#49A6F2" />
          </g>
        </g>
      );

    case 6: // The Lovers — Twin Intertwined Crystal Hearts Beneath Radiant Sun
      return (
        <g>
          {/* Radiant Blessing Sun Above */}
          <circle cx="90" cy="68" r="20" fill="#FFD426" stroke="#E5B800" strokeWidth="1.5" />
          <path d="M46 84 Q90 66 134 84" stroke="#93D2FF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Twin Hearts / Orbs United */}
          <path
            d="M72 162 C52 146 42 132 42 118 C42 106 52 98 62 98 C69 98 74 102 78 108 C82 102 87 98 94 98 C104 98 114 106 114 118 C114 132 104 146 84 162 Z"
            fill="#7C5AF0"
            fillOpacity="0.28"
            stroke="#5227CC"
            strokeWidth="1.8"
          />
          <path
            d="M108 166 C88 150 78 136 78 122 C78 110 88 102 98 102 C105 102 110 106 114 112 C118 106 123 102 130 102 C140 102 150 110 150 122 C150 136 140 150 120 166 Z"
            fill="#93D2FF"
            fillOpacity="0.45"
            stroke="#0A549E"
            strokeWidth="1.8"
          />
          <Star4 cx={96} cy={130} r={9} />
        </g>
      );

    case 7: // The Chariot — Star Canopy, Winged Shield & Twin Spheres
      return (
        <g>
          {/* Starry Canopy */}
          <path d="M42 74 Q90 48 138 74" fill="#3B1899" stroke="#5227CC" strokeWidth="1.5" />
          <Star4 cx={66} cy={62} r={4.5} />
          <Star4 cx={90} cy={56} r={6} />
          <Star4 cx={114} cy={62} r={4.5} />
          {/* Chariot Shield */}
          <path d="M56 84 H124 V134 C124 152 106 164 90 170 C74 164 56 152 56 134 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.8" />
          <path d="M68 114 L90 104 L112 114 L90 124 Z" fill="#FFD426" stroke="#A67C00" strokeWidth="1.2" />
          {/* Twin Dual Spheres (Amethyst & Ice) */}
          <circle cx="52" cy="166" r="14" fill="#5227CC" stroke="#3B1899" strokeWidth="1.4" />
          <circle cx="128" cy="166" r="14" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.4" />
          <circle cx="90" cy="144" r="7" fill="#49A6F2" />
        </g>
      );

    case 8: // Strength — Infinity Halo & Gentle Crystal Lion Crest
      return (
        <g>
          <path
            d="M66 60 C66 50 80 50 90 60 C100 70 114 70 114 60 C114 50 100 50 90 60 C80 70 66 70 66 60 Z"
            stroke="#FFD426"
            strokeWidth="3.2"
            fill="none"
          />
          {/* Stylized Playful Crystal Sun-Mane */}
          <circle cx="90" cy="126" r="40" fill="#FFE678" stroke="#E5B800" strokeWidth="1.8" strokeDasharray="8 4" />
          <circle cx="90" cy="126" r="28" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" />
          {/* Cute Geometric Lion Face */}
          <circle cx="79" cy="120" r="3" fill="#1A1429" />
          <circle cx="101" cy="120" r="3" fill="#1A1429" />
          <path d="M84 128 L96 128 L90 135 Z" fill="#7C5AF0" />
          <path d="M82 140 Q90 146 98 140" stroke="#5227CC" strokeWidth="2" fill="none" strokeLinecap="round" />
          <Star4 cx={46} cy={92} r={5.5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={134} cy={92} r={5.5} fill="#49A6F2" stroke="#0A549E" />
        </g>
      );

    case 9: // The Hermit — Glowing 6-Point Star Lantern over Snowy Crystal Peak
      return (
        <g>
          {/* Star Lantern Glow */}
          <circle cx="90" cy="88" r="34" fill="#FFD426" fillOpacity="0.22" />
          <path d="M74 68 H106 L112 108 H68 Z" fill="#FFFDF0" stroke="#5227CC" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M82 68 C82 58 98 58 98 68" stroke="#5227CC" strokeWidth="2" fill="none" />
          <Star4 cx={90} cy={88} r={13} />
          {/* Snowy Crystal Mountain Peak */}
          <path d="M26 186 L90 124 L154 186 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M72 142 L90 124 L108 142 L98 138 L90 146 L82 138 Z" fill="#FFFFFF" />
        </g>
      );

    case 10: // Wheel of Fortune — Ornate 8-Spoke Orias Celestial Wheel
      return (
        <g>
          <circle cx="90" cy="116" r="52" fill="#EFEAFE" stroke="#5227CC" strokeWidth="2.4" />
          <circle cx="90" cy="116" r="38" fill="#FFFFFF" stroke="#49A6F2" strokeWidth="1.4" />
          {[0, 45, 90, 135].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={90 - Math.cos(rad) * 52}
                y1={116 - Math.sin(rad) * 52}
                x2={90 + Math.cos(rad) * 52}
                y2={116 + Math.sin(rad) * 52}
                stroke="#7C5AF0"
                strokeWidth="1.5"
              />
            );
          })}
          <circle cx="90" cy="116" r="14" fill="#FFD426" stroke="#5227CC" strokeWidth="1.6" />
          <Star4 cx={90} cy={116} r={7} fill="#FFFFFF" stroke="#5227CC" />
          <Star4 cx={42} cy={62} r={5.5} />
          <Star4 cx={138} cy={62} r={5.5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={42} cy={172} r={5.5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={138} cy={172} r={5.5} />
        </g>
      );

    case 11: // Justice — Balanced Citrine Scales & Upright Crystal Sword
      return (
        <g>
          {/* Upright Double-Edged Sword */}
          <path d="M90 48 L96 64 L94 148 H86 L84 64 Z" fill="#E5F4FF" stroke="#0A549E" strokeWidth="1.5" />
          <line x1="90" y1="48" x2="90" y2="148" stroke="#49A6F2" strokeWidth="1.2" />
          <rect x="74" y="148" width="32" height="6" rx="3" fill="#5227CC" />
          <rect x="87" y="154" width="6" height="16" rx="2" fill="#7C5AF0" />
          <circle cx="90" cy="174" r="5" fill="#FFD426" stroke="#5227CC" strokeWidth="1.2" />
          {/* Balanced Beam & Scales */}
          <line x1="44" y1="92" x2="136" y2="92" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="50" y1="92" x2="40" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <line x1="50" y1="92" x2="60" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <path d="M36 124 H64 C62 134 38 134 36 124 Z" fill="#FFD426" stroke="#A67C00" strokeWidth="1.3" />
          <line x1="130" y1="92" x2="120" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <line x1="130" y1="92" x2="140" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <path d="M116 124 H144 C142 134 118 134 116 124 Z" fill="#FFD426" stroke="#A67C00" strokeWidth="1.3" />
        </g>
      );

    case 12: // The Hanged Man — Inverted Crystal Tree & Glowing Perspective Halo
      return (
        <g>
          {/* Living T-Arch */}
          <line x1="40" y1="62" x2="140" y2="62" stroke="#5227CC" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="62" x2="90" y2="136" stroke="#49A6F2" strokeWidth="2.4" strokeDasharray="4 3" />
          {/* Sprouting Leaves on Crossbar */}
          <circle cx="48" cy="54" r="6" fill="#93D2FF" />
          <circle cx="132" cy="54" r="6" fill="#FFD426" />
          {/* Inverted Radiant Halo & Pendulum */}
          <circle cx="90" cy="148" r="24" fill="#FFD426" fillOpacity="0.28" stroke="#E5B800" strokeWidth="1.6" />
          <path d="M74 106 L106 106 L90 138 Z" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
          <Star4 cx={90} cy={148} r={11} />
        </g>
      );

    case 13: // Death (Transformation) — Mystic White Crystal Rose & Dawn Sun
      return (
        <g>
          {/* Rising Rebirth Dawn Sun */}
          <path d="M40 166 H140" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />
          <path d="M62 166 A28 28 0 0 1 118 166 Z" fill="#FFD426" stroke="#E5B800" strokeWidth="1.5" />
          {/* Twin Horizon Pillars */}
          <rect x="38" y="132" width="14" height="34" rx="3" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.3" />
          <rect x="128" y="132" width="14" height="34" rx="3" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.3" />
          {/* Mystic 5-Petal White Rose Banner */}
          <circle cx="90" cy="92" r="28" fill="#3B1899" stroke="#7C5AF0" strokeWidth="1.6" />
          {[0, 72, 144, 216, 288].map((a) => {
            const rad = ((a - 90) * Math.PI) / 180;
            return (
              <circle
                key={a}
                cx={90 + Math.cos(rad) * 10}
                cy={92 + Math.sin(rad) * 10}
                r="8"
                fill="#FFFFFF"
                stroke="#93D2FF"
                strokeWidth="1"
              />
            );
          })}
          <circle cx="90" cy="92" r="6" fill="#FFD426" />
        </g>
      );

    case 14: // Temperance — Twin Chalices Pouring Luminous Prism Stream
      return (
        <g>
          {/* Flowing Prism Stream */}
          <path
            d="M64 90 C90 96 90 136 116 142"
            stroke="#49A6F2"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M64 90 C90 96 90 136 116 142"
            stroke="#FFD426"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
          <SuitEmblem suit="cups" x={58} y={84} scale={1.3} />
          <SuitEmblem suit="cups" x={122} y={148} scale={1.3} />
          {/* Alchemy Triangle Emblem */}
          <path d="M90 54 L102 74 H78 Z" fill="#FFF8D4" stroke="#5227CC" strokeWidth="1.4" />
          <Star4 cx={90} cy={116} r={7} />
        </g>
      );

    case 15: // The Devil — Whimsical Star Pentagram, Crystal Flame & Loose Chains
      return (
        <g>
          {/* Playful Mystic Medallion */}
          <circle cx="90" cy="98" r="36" fill="#2A1366" stroke="#7C5AF0" strokeWidth="2" />
          {/* Inverted Star */}
          <path
            d="M90 124 L74 78 L114 106 H66 L106 78 Z"
            fill="none"
            stroke="#FFD426"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="98" r="5" fill="#49A6F2" />
          {/* Loose Sparkling Chains (Easy to Slip Free!) */}
          <ellipse cx="64" cy="156" rx="14" ry="8" fill="none" stroke="#93D2FF" strokeWidth="2.4" />
          <ellipse cx="90" cy="156" rx="14" ry="8" fill="none" stroke="#FFD426" strokeWidth="2.4" />
          <ellipse cx="116" cy="156" rx="14" ry="8" fill="none" stroke="#93D2FF" strokeWidth="2.4" />
        </g>
      );

    case 16: // The Tower — Crystal Spire Struck by Playful Citrine Lightning & Popping Crown
      return (
        <g>
          {/* Crystal Tower */}
          <path d="M68 182 L74 88 H106 L112 182 Z" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.8" />
          <rect x="84" y="106" width="12" height="16" rx="6" fill="#49A6F2" />
          <rect x="84" y="136" width="12" height="16" rx="6" fill="#7C5AF0" />
          {/* Popping Golden Crown */}
          <g transform="translate(106 64) rotate(18)">
            <path d="M-16 8 L-14 -6 L-4 2 L0 -8 L4 2 L14 -6 L16 8 Z" fill="#FFD426" stroke="#3B1899" strokeWidth="1.3" />
          </g>
          {/* Playful Citrine Lightning Bolt */}
          <path
            d="M42 54 L76 80 L64 84 L96 106"
            stroke="#FFD426"
            strokeWidth="4.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Star4 cx={46} cy={126} r={6} />
          <Star4 cx={136} cy={104} r={7} fill="#49A6F2" stroke="#0A549E" />
        </g>
      );

    case 17: // The Star — Giant 8-Point Citrine Star + 7 Guiding Ice Stars & Pool
      return (
        <g>
          {/* Giant Central Hope Star */}
          <circle cx="90" cy="96" r="34" fill="#FFD426" fillOpacity="0.18" />
          <Star4 cx={90} cy={96} r={24} fill="#FFD426" stroke="#5227CC" strokeWidth={1.3} />
          <g transform="translate(90 96) rotate(45)">
            <Star4 cx={0} cy={0} r={16} fill="#FFF3A8" stroke="#E5B800" strokeWidth={1} />
          </g>
          {/* 7 Surrounding Guiding Stars */}
          <Star4 cx={44} cy={68} r={6} fill="#93D2FF" stroke="#0A549E" />
          <Star4 cx={136} cy={68} r={6} fill="#93D2FF" stroke="#0A549E" />
          <Star4 cx={38} cy={108} r={5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={142} cy={108} r={5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={56} cy={136} r={5.5} fill="#7C5AF0" stroke="#3B1899" />
          <Star4 cx={124} cy={136} r={5.5} fill="#7C5AF0" stroke="#3B1899" />
          <Star4 cx={90} cy={52} r={5} fill="#FFFFFF" stroke="#5227CC" />
          {/* Shimmering Starlight Pool */}
          <path d="M36 164 Q64 156 90 164 T144 164" stroke="#49A6F2" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M52 175 Q90 168 128 175" stroke="#93D2FF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      );

    case 18: // The Moon — Smiling Crescent Moon, Twin Towers & Winding Path
      return (
        <g>
          {/* Full Aura + Smiling Crescent Moon */}
          <circle cx="90" cy="82" r="28" fill="#EFEAFE" stroke="#93D2FF" strokeWidth="1.2" />
          <path
            d="M98 58 C84 62 76 74 78 88 C80 102 94 110 108 106 C98 114 82 114 72 104 C60 92 60 72 72 60 C80 54 90 54 98 58 Z"
            fill="#FFD426"
            stroke="#A67C00"
            strokeWidth="1.4"
          />
          {/* Twin Crystal Towers */}
          <rect x="34" y="118" width="22" height="62" rx="4" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          <rect x="124" y="118" width="22" height="62" rx="4" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          {/* Winding Astral Path */}
          <path d="M74 182 C78 158 102 152 90 128" stroke="#7C5AF0" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <Star4 cx={112} cy={78} r={5.5} fill="#49A6F2" stroke="#0A549E" />
        </g>
      );

    case 19: // The Sun — Jubilant Orias Sunburst & Blooming Sunflower
      return (
        <g>
          {/* Sunburst Rays */}
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = ((i * 30) * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={90 + Math.cos(rad) * 32}
                y1={96 + Math.sin(rad) * 32}
                x2={90 + Math.cos(rad) * (i % 2 === 0 ? 50 : 42)}
                y2={96 + Math.sin(rad) * (i % 2 === 0 ? 50 : 42)}
                stroke={i % 2 === 0 ? '#FFD426' : '#49A6F2'}
                strokeWidth={i % 2 === 0 ? 2.6 : 1.6}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="90" cy="96" r="28" fill="#FFD426" stroke="#E5B800" strokeWidth="1.8" />
          <circle cx="81" cy="92" r="2.6" fill="#3B1899" />
          <circle cx="99" cy="92" r="2.6" fill="#3B1899" />
          <path d="M82 103 Q90 110 98 103" stroke="#3B1899" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Playful Garden Wall */}
          <rect x="38" y="158" width="104" height="22" rx="6" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.5" />
          <Star4 cx={62} cy={169} r={5} />
          <Star4 cx={90} cy={169} r={5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={118} cy={169} r={5} />
        </g>
      );

    case 20: // Judgement — Winged Celestial Trumpet & Rising Stars
      return (
        <g>
          {/* Celestial Trumpet */}
          <path d="M90 54 L76 116 H104 Z" fill="#FFD426" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M52 72 Q70 58 84 74" stroke="#93D2FF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M128 72 Q110 58 96 74" stroke="#93D2FF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Sound Wave Arcs */}
          <path d="M62 128 Q90 140 118 128" stroke="#49A6F2" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M48 142 Q90 158 132 142" stroke="#7C5AF0" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Rising Awakened Stars */}
          <Star4 cx={56} cy={168} r={7} fill="#93D2FF" stroke="#0A549E" />
          <Star4 cx={90} cy={162} r={9} />
          <Star4 cx={124} cy={168} r={7} fill="#93D2FF" stroke="#0A549E" />
        </g>
      );

    case 21: // The World — Crystal Laurel Wreath & 4 Corner Elemental Gems
    default:
      return (
        <g>
          {/* Glowing Laurel Wreath Oval */}
          <ellipse
            cx="90"
            cy="116"
            rx="38"
            ry="52"
            fill="#F6F3FF"
            stroke="#5227CC"
            strokeWidth="3.5"
            strokeDasharray="10 5"
          />
          <ellipse cx="90" cy="116" rx="28" ry="42" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.3" />
          {/* Dancing Central Star */}
          <Star4 cx={90} cy={116} r={18} fill="#FFD426" stroke="#5227CC" strokeWidth={1.3} />
          <circle cx="90" cy="116" r="4.5" fill="#FFFFFF" />
          {/* 4 Corner Elemental Gems */}
          <circle cx="42" cy="64" r="9" fill="#FFD426" stroke="#A67C00" strokeWidth="1.3" />
          <circle cx="138" cy="64" r="9" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.3" />
          <circle cx="42" cy="168" r="9" fill="#7C5AF0" stroke="#3B1899" strokeWidth="1.3" />
          <circle cx="138" cy="168" r="9" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.3" />
        </g>
      );
  }
}
