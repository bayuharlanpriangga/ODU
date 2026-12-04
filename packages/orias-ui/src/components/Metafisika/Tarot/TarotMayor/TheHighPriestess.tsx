import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../sharedTarotArt';

/** II · The High Priestess — Luminous Moon Sanctuary Between Twin Pillars */
export function TheHighPriestess() {
  const uid = useTarotUid('priestess');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-veil`} x1="40" y1="52" x2="140" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="55%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
        <linearGradient id={`${uid}-cloak`} x1="60" y1="88" x2="120" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E5F4FF" />
          <stop offset="55%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Luminous Veil of Cosmic Pomegranates & Stars */}
      <rect x="44" y="52" width="92" height="124" rx="8" fill={`url(#${uid}-veil)`} stroke="#FFD426" strokeWidth="1.5" />
      <ArcaneHaloRing cx={90} cy={88} r={34} color="#93D2FF" accent="#FFD426" opacity={0.7} />
      <CelestialRays cx={90} cy={56} inner={14} outer={36} count={12} colorA="#FFD426" colorB="#FFFFFF" width={1.6} opacity={0.7} />
      <circle cx="58" cy="76" r="3.8" fill="#FB7185" stroke="#FFFFFF" strokeWidth="0.7" />
      <circle cx="122" cy="76" r="3.8" fill="#FB7185" stroke="#FFFFFF" strokeWidth="0.7" />
      <circle cx="58" cy="116" r="3.8" fill="#FFD426" stroke="#FFFFFF" strokeWidth="0.7" />
      <circle cx="122" cy="116" r="3.8" fill="#FFD426" stroke="#FFFFFF" strokeWidth="0.7" />

      {/* Pillar B (Royal Sapphire) & Pillar J (Luminous Pearl) */}
      <rect x="26" y="48" width="22" height="138" rx="5" fill="#4620B3" stroke="#93D2FF" strokeWidth="1.6" />
      <rect x="23" y="42" width="28" height="9" rx="3" fill="#7C5AF0" stroke="#FFD426" strokeWidth="1.2" />
      <text x="37" y="122" textAnchor="middle" fill="#FFD426" fontSize="13" fontWeight="bold" fontFamily="monospace">B</text>

      <rect x="132" y="48" width="22" height="138" rx="5" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" />
      <rect x="129" y="42" width="28" height="9" rx="3" fill="#EFEAFE" stroke="#FFD426" strokeWidth="1.2" />
      <text x="143" y="122" textAnchor="middle" fill="#5227CC" fontSize="13" fontWeight="bold" fontFamily="monospace">J</text>

      {/* Triple Moon Crown */}
      <path d="M62 66 C56 54 66 44 74 52 C68 54 68 62 74 66 Z" fill="#FFD426" stroke="#3B1899" strokeWidth="1.1" />
      <path d="M118 66 C124 54 114 44 106 52 C112 54 112 62 106 66 Z" fill="#FFD426" stroke="#3B1899" strokeWidth="1.1" />
      <circle cx="90" cy="56" r="12" fill="#FFD426" stroke="#3B1899" strokeWidth="1.4" />
      <circle cx="90" cy="56" r="6" fill="#FFFDF5" />

      {/* Priestess Figure & Flowing Celestial Robes */}
      <circle cx="90" cy="78" r="11" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.4" />
      <circle cx="86.5" cy="77" r="1.3" fill="#3B1899" />
      <circle cx="93.5" cy="77" r="1.3" fill="#3B1899" />
      <path d="M66 172 L75 94 H105 L114 172 Z" fill={`url(#${uid}-cloak)`} stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M79 96 L90 128 L101 96" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.2" />
      <Star4 cx={90} cy={110} r={6} fill="#FFD426" stroke="#3B1899" />

      {/* TORA Sacred Scroll */}
      <rect x="74" y="132" width="32" height="15" rx="4" fill="#FFFDF5" stroke="#FFD426" strokeWidth="1.6" />
      <line x1="80" y1="139.5" x2="100" y2="139.5" stroke="#5227CC" strokeWidth="1.5" strokeLinecap="round" />

      {/* Luminous Crescent Moon & Intuition Pool */}
      <path
        d="M90 174 C72 174 62 162 64 150 C68 162 78 166 90 166 C102 166 112 162 116 150 C118 162 108 174 90 174 Z"
        fill="#FFD426"
        stroke="#B45309"
        strokeWidth="1.2"
      />
      <WaterRipples y={188} color="#49A6F2" highlight="#FFFFFF" />

      <SparkleField points={[[64, 42, 5], [116, 42, 5]]} />
    </g>
  );
}
