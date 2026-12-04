import { useId } from 'react';
import type { OriasTarotCardData } from '../../tokens/tarotDeck';
import { renderMajorArtwork } from './TarotMayor';
import { renderMinorArtwork } from './TarotMinor/TarotMinor';
import { Star4 } from './shared';

export interface OriasTarotArtworkProps {
  card: OriasTarotCardData;
  className?: string;
}

export interface OriasTarotCardBackProps {
  className?: string;
}

/**
 * Ornate Orias Celestial Grimoire Card Back
 */
export function OriasTarotCardBack({ className = '' }: OriasTarotCardBackProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `orias-tb-bg-${uid}`;
  const ringId = `orias-tb-ring-${uid}`;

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
          <stop offset="48%" stopColor="#4620B3" />
          <stop offset="100%" stopColor="#1B1040" />
        </linearGradient>
        <linearGradient id={ringId} x1="20" y1="20" x2="160" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="50%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      <rect width="180" height="260" rx="14" fill={`url(#${bgId})`} />

      {/* Subtle Ambient Aura Glow */}
      <circle cx="90" cy="130" r="68" fill="#49A6F2" fillOpacity="0.16" />
      <circle cx="90" cy="130" r="36" fill="#FFD426" fillOpacity="0.14" />

      {/* Outer & Inner Celestial Borders */}
      <rect
        x="10"
        y="10"
        width="160"
        height="240"
        rx="10"
        stroke={`url(#${ringId})`}
        strokeWidth="1.6"
        strokeOpacity="0.88"
      />
      <rect
        x="17"
        y="17"
        width="146"
        height="226"
        rx="7"
        stroke="#93D2FF"
        strokeWidth="0.9"
        strokeDasharray="4 4"
        strokeOpacity="0.6"
      />

      {/* Corner 4-Point Stars */}
      <Star4 cx={24} cy={24} r={5.5} fill="#FFD426" stroke="none" />
      <Star4 cx={156} cy={24} r={5.5} fill="#FFD426" stroke="none" />
      <Star4 cx={24} cy={236} r={5.5} fill="#FFD426" stroke="none" />
      <Star4 cx={156} cy={236} r={5.5} fill="#FFD426" stroke="none" />

      {/* Symmetric Top & Bottom Crescent Moons */}
      <path
        d="M90 38C82 40 77 47 77 55C77 64 85 71 94 71C99 71 103 69 106 66C101 73 93 76 85 74C75 72 69 63 71 53C72 45 80 38 90 38Z"
        fill="#FFE678"
        fillOpacity="0.9"
      />
      <path
        d="M90 222C98 220 103 213 103 205C103 196 95 189 86 189C81 189 77 191 74 194C79 187 87 184 95 186C105 188 111 197 109 207C108 215 100 222 90 222Z"
        fill="#FFE678"
        fillOpacity="0.9"
      />

      {/* Central Orias Astrolabe Compass */}
      <circle cx="90" cy="130" r="50" stroke="#93D2FF" strokeWidth="1.2" strokeOpacity="0.7" />
      <circle
        cx="90"
        cy="130"
        r="40"
        stroke="#FFD426"
        strokeWidth="1.1"
        strokeDasharray="3 5"
        strokeOpacity="0.85"
      />
      <path
        d="M90 74L104 116L146 130L104 144L90 186L76 144L34 130L76 116L90 74Z"
        fill="#5227CC"
        fillOpacity="0.7"
        stroke="#93D2FF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <Star4 cx={90} cy={130} r={22} fill="#FFD426" stroke="#FFFFFF" strokeWidth={1.1} />
      <circle cx="90" cy="130" r="5" fill="#FFFFFF" />

      {/* Tiny Constellation Dust */}
      <circle cx="44" cy="84" r="1.8" fill="#93D2FF" />
      <circle cx="136" cy="84" r="1.8" fill="#93D2FF" />
      <circle cx="44" cy="176" r="1.8" fill="#93D2FF" />
      <circle cx="136" cy="176" r="1.8" fill="#93D2FF" />
      <circle cx="90" cy="54" r="2.2" fill="#FFFFFF" />
      <circle cx="90" cy="206" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * OriasTarotArtwork — Bespoke Magical-Playful Orias Vector Illustration for Any of the 78 Tarot Cards
 */
export function OriasTarotArtwork({ card, className = '' }: OriasTarotArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const skyId = `orias-ta-sky-${uid}`;

  const skyTop =
    card.suit === 'major'
      ? '#EFEAFE'
      : card.suit === 'pentacles'
      ? '#FFF9DB'
      : card.suit === 'swords'
      ? '#E5F4FF'
      : card.suit === 'cups'
      ? '#F2EEFF'
      : '#FFF4DC';

  const skyMid =
    card.suit === 'major'
      ? '#F5FAFF'
      : card.suit === 'swords'
      ? '#F7FBFF'
      : '#FFFFFF';

  const frameStroke =
    card.suit === 'major'
      ? '#7C5AF0'
      : card.suit === 'pentacles'
      ? '#E5B800'
      : card.suit === 'swords'
      ? '#49A6F2'
      : card.suit === 'cups'
      ? '#7C5AF0'
      : '#D97706';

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
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="60%" stopColor={skyMid} />
          <stop offset="100%" stopColor="#F4F6FB" />
        </linearGradient>
      </defs>

      {/* Celestial Arched Canvas */}
      <rect x="6" y="6" width="168" height="206" rx="12" fill={`url(#${skyId})`} />

      {/* Ornate Orias Celestial Arch Frame */}
      <path
        d="M16 202 V68 C16 34 48 16 90 16 C132 16 164 34 164 68 V202 Z"
        stroke={frameStroke}
        strokeOpacity="0.45"
        strokeWidth="1.25"
        fill="none"
      />

      {/* Corner Accent Twinkles */}
      <circle cx="24" cy="24" r="2" fill="#FFD426" />
      <circle cx="156" cy="24" r="2" fill="#49A6F2" />
      <circle cx="24" cy="194" r="1.8" fill="#7C5AF0" />
      <circle cx="156" cy="194" r="1.8" fill="#FFD426" />

      {/* Card-Specific Symbolic Vector Illustration */}
      {card.arcana === 'major' ? renderMajorArtwork(card.number) : renderMinorArtwork(card)}
    </svg>
  );
}
