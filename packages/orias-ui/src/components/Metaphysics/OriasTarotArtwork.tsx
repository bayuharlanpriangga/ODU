import { useId } from 'react';
import type { OriasTarotCardData } from '../../lib/catalogs/Metaphysics/tarot';
import { renderMajorArtwork } from './Tarot/TarotMajor/TarotMajor';
import { renderMinorArtwork } from './Tarot/TarotMinor/TarotMinor';
import { Star4 } from './shared';

export interface OriasTarotArtworkProps {
  card: OriasTarotCardData;
  className?: string;
}

export interface OriasTarotCardBackProps {
  className?: string;
}

/**
 * Ornate Orias Celestial Grimoire Card Back — Jewel-Toned Astrolabe & Blazing Star Mandala
 */
export function OriasTarotCardBack({ className = '' }: OriasTarotCardBackProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `orias-tb-bg-${uid}`;
  const ringId = `orias-tb-ring-${uid}`;
  const coreId = `orias-tb-core-${uid}`;

  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      aria-hidden="true"
      className={`w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="180" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26105F" />
          <stop offset="48%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={ringId} x1="16" y1="16" x2="164" y2="244" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="35%" stopColor="#FF7A2F" />
          <stop offset="68%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <radialGradient id={coreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD426" stopOpacity="0.65" />
          <stop offset="48%" stopColor="#49A6F2" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="180" height="260" rx="14" fill={`url(#${bgId})`} />

      {/* Luminous Astral Core Glow */}
      <circle cx="90" cy="130" r="88" fill={`url(#${coreId})`} />

      {/* Outer & Inner Celestial Borders */}
      <rect
        x="8"
        y="8"
        width="164"
        height="244"
        rx="11"
        stroke={`url(#${ringId})`}
        strokeWidth="2.1"
        strokeOpacity="0.96"
      />
      <rect
        x="15"
        y="15"
        width="150"
        height="230"
        rx="8"
        stroke="#93D2FF"
        strokeWidth="1"
        strokeDasharray="4 4"
        strokeOpacity="0.72"
      />

      {/* Ornate Corner Filigree Brackets & Jewel Cabochons */}
      <path d="M15 36 C15 20 20 15 36 15" stroke="#FFD426" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M144 15 C160 15 165 20 165 36" stroke="#FFD426" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M15 224 C15 240 20 245 36 245" stroke="#FFD426" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M144 245 C160 245 165 240 165 224" stroke="#FFD426" strokeWidth="1.9" strokeLinecap="round" />

      <Star4 cx={24} cy={24} r={6.5} fill="#FFD426" stroke="#FFFFFF" strokeWidth={0.75} />
      <Star4 cx={156} cy={24} r={6.5} fill="#FFD426" stroke="#FFFFFF" strokeWidth={0.75} />
      <Star4 cx={24} cy={236} r={6.5} fill="#FFD426" stroke="#FFFFFF" strokeWidth={0.75} />
      <Star4 cx={156} cy={236} r={6.5} fill="#FFD426" stroke="#FFFFFF" strokeWidth={0.75} />

      {/* Symmetric Top & Bottom Crescent Moons */}
      <path
        d="M90 32C80 34 74 42 74 52C74 63 83 70 94 70C99 70 104 68 107 64C102 72 93 75 83 73C73 71 66 61 68 50C70 40 79 32 90 32Z"
        fill="#FFE678"
      />
      <path
        d="M90 228C100 226 106 218 106 208C106 197 97 190 86 190C81 190 76 192 73 196C78 188 87 185 97 187C107 189 114 199 112 210C110 220 101 228 90 228Z"
        fill="#FFE678"
      />

      {/* Central Orias Blazing Solar Astrolabe Compass */}
      <circle cx="90" cy="130" r="58" stroke="#93D2FF" strokeWidth="1.3" strokeOpacity="0.82" />
      <circle
        cx="90"
        cy="130"
        r="48"
        stroke="#FFD426"
        strokeWidth="1.4"
        strokeDasharray="3 5"
        strokeOpacity="0.94"
      />
      <circle cx="90" cy="130" r="34" stroke="#FF9E2C" strokeWidth="1.1" strokeOpacity="0.75" />
      <path
        d="M90 66L106 114L154 130L106 146L90 194L74 146L26 130L74 114L90 66Z"
        fill="#5227CC"
        fillOpacity="0.82"
        stroke={`url(#${ringId})`}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M52 92L90 115L128 92L105 130L128 168L90 145L52 168L75 130L52 92Z"
        fill="#49A6F2"
        fillOpacity="0.34"
        stroke="#93D2FF"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <Star4 cx={90} cy={130} r={24} fill="#FFD426" stroke="#FFFFFF" strokeWidth={1.2} />
      <circle cx="90" cy="130" r="6" fill="#FFFFFF" />

      {/* Constellation Sparks */}
      <Star4 cx={40} cy={82} r={4} fill="#93D2FF" stroke="#FFFFFF" strokeWidth={0.5} />
      <Star4 cx={140} cy={82} r={4} fill="#93D2FF" stroke="#FFFFFF" strokeWidth={0.5} />
      <Star4 cx={40} cy={178} r={4} fill="#93D2FF" stroke="#FFFFFF" strokeWidth={0.5} />
      <Star4 cx={140} cy={178} r={4} fill="#93D2FF" stroke="#FFFFFF" strokeWidth={0.5} />
      <circle cx="90" cy="52" r="2.6" fill="#FFFFFF" />
      <circle cx="90" cy="208" r="2.6" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * OriasTarotArtwork — Luminous, Majestic, Blazing Celestial Stage for All 78 Orias Tarot Cards
 */
export function OriasTarotArtwork({ card, className = '' }: OriasTarotArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const skyId = `orias-ta-sky-${uid}`;
  const auraId = `orias-ta-aura-${uid}`;
  const archId = `orias-ta-arch-${uid}`;
  const flareId = `orias-ta-flare-${uid}`;

  const skyPalette =
    card.suit === 'major'
      ? {
          top: '#C7B4FF',
          mid: '#ECE6FF',
          bottom: '#FFEBB3',
          aura: '#FFD426',
          flare: '#FF7A2F',
          ring: '#5227CC',
          gem: '#FFD426',
        }
      : card.suit === 'pentacles'
      ? {
          top: '#FFE28A',
          mid: '#FFF9DE',
          bottom: '#C9F5D8',
          aura: '#FFD426',
          flare: '#10B981',
          ring: '#B45309',
          gem: '#34D399',
        }
      : card.suit === 'swords'
      ? {
          top: '#9DD7FF',
          mid: '#E8F6FF',
          bottom: '#D7DFFF',
          aura: '#49A6F2',
          flare: '#7C5AF0',
          ring: '#0A549E',
          gem: '#93D2FF',
        }
      : card.suit === 'cups'
      ? {
          top: '#C3BCFF',
          mid: '#E6F4FF',
          bottom: '#FFD7EA',
          aura: '#49A6F2',
          flare: '#FB7185',
          ring: '#5227CC',
          gem: '#93D2FF',
        }
      : {
          top: '#FFC37A',
          mid: '#FFF0CB',
          bottom: '#FFD0BD',
          aura: '#FF7A2F',
          flare: '#FFD426',
          ring: '#C2410C',
          gem: '#FFD426',
        };

  return (
    <svg
      viewBox="0 0 180 218"
      fill="none"
      role="img"
      aria-label={`Ilustrasi kartu tarot ${card.name} (${card.nameId})`}
      className={`w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id={skyId} x1="90" y1="0" x2="90" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={skyPalette.top} />
          <stop offset="52%" stopColor={skyPalette.mid} />
          <stop offset="100%" stopColor={skyPalette.bottom} />
        </linearGradient>
        <radialGradient id={auraId} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="48%" stopColor={skyPalette.aura} stopOpacity="0.38" />
          <stop offset="100%" stopColor={skyPalette.aura} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={flareId} cx="50%" cy="22%" r="60%">
          <stop offset="0%" stopColor={skyPalette.flare} stopOpacity="0.28" />
          <stop offset="100%" stopColor={skyPalette.flare} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={archId} x1="12" y1="12" x2="168" y2="206" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={skyPalette.ring} />
          <stop offset="32%" stopColor="#FFD426" />
          <stop offset="68%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor={skyPalette.ring} />
        </linearGradient>
      </defs>

      {/* Vivid Multi-Layered Celestial Sky */}
      <rect x="4" y="4" width="172" height="210" rx="12" fill={`url(#${skyId})`} />
      <rect x="4" y="4" width="172" height="210" rx="12" fill={`url(#${flareId})`} />
      <circle cx="90" cy="102" r="82" fill={`url(#${auraId})`} />

      {/* Subtle Blazing Sunburst Corona & Sacred Astrolabe Geometry Behind Art */}
      <g opacity="0.24">
        {Array.from({ length: 16 }).map((_, idx) => {
          const deg = idx * 22.5;
          const rad = (deg * Math.PI) / 180;
          const x1 = 90 + Math.cos(rad) * 28;
          const y1 = 102 + Math.sin(rad) * 28;
          const x2 = 90 + Math.cos(rad) * (idx % 2 === 0 ? 78 : 58);
          const y2 = 102 + Math.sin(rad) * (idx % 2 === 0 ? 78 : 58);
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={idx % 2 === 0 ? '#FFFFFF' : skyPalette.aura}
              strokeWidth={idx % 2 === 0 ? 1.8 : 1.1}
              strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle
        cx="90"
        cy="102"
        r="68"
        stroke={skyPalette.ring}
        strokeOpacity="0.18"
        strokeWidth="1.2"
        strokeDasharray="3 5"
      />
      <circle cx="90" cy="102" r="54" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />

      {/* Card-Specific Symbolic Vector Illustration */}
      {card.arcana === 'major' ? renderMajorArtwork(card.number) : renderMinorArtwork(card)}

      {/* Ornate Double-Bevel Gilded Celestial Arch Frame */}
      <path
        d="M11 205 V66 C11 29 44 10 90 10 C136 10 169 29 169 66 V205 Z"
        stroke={`url(#${archId})`}
        strokeOpacity="0.9"
        strokeWidth="2.1"
        fill="none"
      />
      <path
        d="M16 201 V68 C16 35 46 16 90 16 C134 16 164 35 164 68 V201"
        stroke="#FFFFFF"
        strokeOpacity="0.82"
        strokeWidth="1"
        strokeDasharray="4 4"
        fill="none"
      />

      {/* Corner Celestial Filigree Brackets */}
      <path d="M11 38 Q22 14 44 12" stroke="#FFD426" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />
      <path d="M169 38 Q158 14 136 12" stroke="#FFD426" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />
      <path d="M11 190 L24 205 M169 190 L156 205" stroke={skyPalette.ring} strokeOpacity="0.45" strokeWidth="1.2" />

      {/* Keystone Star & Corner Jewel Rosettes */}
      <Star4 cx={90} cy={12} r={6.8} fill="#FFD426" stroke={skyPalette.ring} strokeWidth={1} />
      <circle cx="90" cy="12" r="1.8" fill="#FFFFFF" />
      <Star4 cx={20} cy={21} r={4.6} fill={skyPalette.gem} stroke={skyPalette.ring} strokeWidth={0.8} />
      <Star4 cx={160} cy={21} r={4.6} fill={skyPalette.gem} stroke={skyPalette.ring} strokeWidth={0.8} />
      <Star4 cx={20} cy={197} r={3.6} fill="#FFD426" stroke={skyPalette.ring} strokeWidth={0.7} />
      <Star4 cx={160} cy={197} r={3.6} fill="#FFD426" stroke={skyPalette.ring} strokeWidth={0.7} />
    </svg>
  );
}
