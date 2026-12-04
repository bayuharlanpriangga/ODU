import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicSwirlRibbon,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../sharedTarotArt';

/** XVIII · The Moon — Bioluminescent Lunar Aurora, Twin Towers & Diamond Path */
export function TheMoon() {
  const uid = useTarotUid('moon');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-moon`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="58%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF9E2C" />
        </radialGradient>
        <linearGradient id={`${uid}-path`} x1="90" y1="130" x2="90" y2="202" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Glowing Full Moon & Aurora Ring */}
      <ArcaneHaloRing cx={90} cy={68} r={44} color="#FFD426" accent="#93D2FF" opacity={0.78} />
      <CelestialRays cx={90} cy={68} inner={28} outer={58} count={16} colorA="#FFD426" colorB="#93D2FF" width={2} opacity={0.84} />
      <circle cx="90" cy="68" r="28" fill={`url(#${uid}-moon)`} stroke="#B45309" strokeWidth="1.6" />
      <path
        d="M96 42 C80 46 72 58 74 72 C76 86 90 94 106 90 C94 98 76 96 66 84 C56 72 58 52 72 44 C78 40 88 39 96 42 Z"
        fill="#FFFFFF"
        fillOpacity="0.65"
      />
      <circle cx="84" cy="65" r="2" fill="#5227CC" />
      <circle cx="96" cy="65" r="2" fill="#5227CC" />
      <path d="M85 74 Q90 77 95 74" stroke="#5227CC" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* Twin Enchanted Watchtowers */}
      <rect x="24" y="102" width="22" height="58" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M22 102 L35 84 L48 102 Z" fill="#5227CC" stroke="#FFD426" strokeWidth="1.3" />
      <rect x="134" y="102" width="22" height="58" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M132 102 L145 84 L158 102 Z" fill="#5227CC" stroke="#FFD426" strokeWidth="1.3" />

      {/* Winding Diamond Path & Moonlit Aurora Meadow */}
      <path d="M18 148 Q90 128 162 148 V200 H18 Z" fill="#DFD4FC" stroke="#7C5AF0" strokeWidth="1.3" />
      <MagicSwirlRibbon d="M36 120 Q90 102 144 120" colorA="#93D2FF" colorB="#FFD426" width={3.6} opacity={0.75} />
      <path
        d="M90 132 C80 144 104 156 90 172 C78 184 98 194 90 202"
        stroke={`url(#${uid}-path)`}
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />

      {/* Playful Companion Guardians */}
      <g transform="translate(56 164)">
        <path d="M-8 14 L-4 -2 L4 4 L8 14 Z" fill="#5227CC" />
        <circle cx="-2" cy="-6" r="5" fill="#5227CC" />
        <path d="M-5 -10 L-7 -16 L-1 -10 Z" fill="#5227CC" />
      </g>
      <g transform="translate(124 164)">
        <path d="M-8 14 L-4 4 L4 -2 L8 14 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.3" />
        <circle cx="2" cy="-6" r="5" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M1 -10 L7 -16 L5 -10 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.1" />
      </g>

      {/* Crayfish Rising Into Dream Pool */}
      <WaterRipples y={188} color="#49A6F2" highlight="#FFFFFF" />
      <ellipse cx="90" cy="186" rx="10" ry="6" fill="#FF7A2F" stroke="#9A3412" strokeWidth="1.3" />
      <path d="M80 182 Q72 174 78 170 M100 182 Q108 174 102 170" stroke="#FF7A2F" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      <Star4 cx={90} cy={130} r={5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[44, 48, 5], [136, 48, 5], [70, 108, 4.5], [110, 108, 4.5]]} />
    </g>
  );
}
