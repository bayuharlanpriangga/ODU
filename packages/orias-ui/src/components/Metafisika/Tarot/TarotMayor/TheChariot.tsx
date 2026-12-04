import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** VII · The Chariot — Blazing Starlight Chariot & Twin Cosmic Sphinxes */
export function TheChariot() {
  const uid = useTarotUid('chariot');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-canopy`} x1="46" y1="42" x2="134" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B1899" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-hull`} x1="48" y1="104" x2="132" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E5F4FF" />
          <stop offset="100%" stopColor="#93D2FF" />
        </linearGradient>
      </defs>

      {/* Distant Citadel Towers */}
      <path d="M22 152 V106 L34 94 L46 106 V152 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.2" />
      <path d="M134 152 V106 L146 94 L158 106 V152 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.2" />

      {/* Victory Halo & Speeding Comet Streams */}
      <ArcaneHaloRing cx={90} cy={88} r={52} color="#FFD426" accent="#49A6F2" opacity={0.68} />
      <CelestialRays cx={90} cy={76} inner={22} outer={54} count={12} colorA="#FFD426" colorB="#49A6F2" width={1.8} opacity={0.68} />
      <MagicSwirlRibbon d="M24 156 Q90 174 156 156" colorA="#49A6F2" colorB="#FFD426" width={4.2} />
      <BlazingFlame x={90} y={168} scale={0.68} rotate={180} hue="arcane" />

      {/* Star-Spangled Chariot Canopy */}
      <path d="M46 66 L90 42 L134 66 V84 H46 Z" fill={`url(#${uid}-canopy)`} stroke="#FFD426" strokeWidth="1.8" strokeLinejoin="round" />
      <Star4 cx={66} cy={68} r={4.2} fill="#FFD426" stroke="none" />
      <Star4 cx={90} cy={58} r={6} fill="#FFFFFF" stroke="none" />
      <Star4 cx={114} cy={68} r={4.2} fill="#FFD426" stroke="none" />
      <line x1="52" y1="84" x2="52" y2="112" stroke="#FFD426" strokeWidth="2.6" />
      <line x1="128" y1="84" x2="128" y2="112" stroke="#FFD426" strokeWidth="2.6" />

      {/* Charioteer */}
      <path d="M72 114 L76 86 H104 L108 114 Z" fill="#5227CC" stroke="#3B1899" strokeWidth="1.4" />
      <circle cx="90" cy="76" r="9.5" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.4" />
      <path d="M80 71 L90 61 L100 71 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />

      {/* Armored Chariot Hull & Winged Solar Crest */}
      <rect x="48" y="110" width="84" height="40" rx="8" fill={`url(#${uid}-hull)`} stroke="#0A549E" strokeWidth="1.8" />
      <circle cx="90" cy="130" r="11" fill="#FFD426" stroke="#3B1899" strokeWidth="1.5" />
      <path d="M78 130 Q64 122 58 130 Q66 138 78 130 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1" />
      <path d="M102 130 Q116 122 122 130 Q114 138 102 130 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1" />

      {/* Spinning Golden Wheels */}
      <circle cx="42" cy="144" r="14" fill="#FFFFFF" stroke="#5227CC" strokeWidth="2.2" />
      <circle cx="42" cy="144" r="5" fill="#FFD426" stroke="#3B1899" strokeWidth="1.2" />
      <circle cx="138" cy="144" r="14" fill="#FFFFFF" stroke="#5227CC" strokeWidth="2.2" />
      <circle cx="138" cy="144" r="5" fill="#FFD426" stroke="#3B1899" strokeWidth="1.2" />

      {/* Twin Sapphire & Pearl Guardian Sphinxes */}
      <g transform="translate(52 178)">
        <rect x="-18" y="-8" width="32" height="14" rx="6" fill="#4620B3" stroke="#93D2FF" strokeWidth="1.4" />
        <circle cx="-12" cy="-12" r="7" fill="#4620B3" stroke="#93D2FF" strokeWidth="1.3" />
        <circle cx="-14" cy="-12" r="1.5" fill="#FFD426" />
      </g>
      <g transform="translate(128 178)">
        <rect x="-14" y="-8" width="32" height="14" rx="6" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.4" />
        <circle cx="12" cy="-12" r="7" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.3" />
        <circle cx="14" cy="-12" r="1.5" fill="#5227CC" />
      </g>

      <SparkleField points={[[90, 28, 6], [34, 62, 5], [146, 62, 5]]} />
    </g>
  );
}
