import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** XI · Justice — Radiant Twin-Scale Monarch & Crystal Sword of Truth */
export function Justice() {
  const uid = useTarotUid('justice');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-blade`} x1="86" y1="30" x2="94" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Twin Courthouse Pillars & Amethyst-Gold Curtain */}
      <rect x="26" y="48" width="16" height="142" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.5" />
      <rect x="138" y="48" width="16" height="142" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M42 54 Q90 74 138 54 V120 H42 Z" fill="#7C5AF0" fillOpacity="0.26" />
      <ArcaneHaloRing cx={90} cy={84} r={42} color="#FFD426" accent="#49A6F2" opacity={0.72} />
      <CelestialRays cx={90} cy={78} inner={18} outer={48} count={12} colorA="#FFD426" colorB="#93D2FF" width={1.8} opacity={0.72} />
      <MagicSwirlRibbon d="M42 118 Q90 98 138 118" colorA="#FFD426" colorB="#93D2FF" width={3.2} opacity={0.7} />

      {/* Balanced Golden Scales */}
      <line x1="42" y1="118" x2="138" y2="118" stroke="#FFD426" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="48" y1="118" x2="40" y2="146" stroke="#B45309" strokeWidth="1.3" />
      <line x1="48" y1="118" x2="56" y2="146" stroke="#B45309" strokeWidth="1.3" />
      <path d="M35 146 H61 C59 156 37 156 35 146 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
      <Star4 cx={48} cy={141} r={5} fill="#49A6F2" stroke="#0A549E" />

      <line x1="132" y1="118" x2="124" y2="146" stroke="#B45309" strokeWidth="1.3" />
      <line x1="132" y1="118" x2="140" y2="146" stroke="#B45309" strokeWidth="1.3" />
      <path d="M119 146 H145 C143 156 121 156 119 146 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
      <Star4 cx={132} cy={141} r={5} fill="#FF7A2F" stroke="#9A3412" />

      {/* Crimson-Gold Robed Sovereign */}
      <path d="M64 182 L72 114 H108 L116 182 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M74 114 L90 146 L106 114" fill="#FFD426" fillOpacity="0.9" stroke="#9A3412" strokeWidth="1.2" />

      {/* Central Upright Sword of Truth */}
      <path d="M90 32 L96 52 L94 114 H86 L84 52 Z" fill={`url(#${uid}-blade)`} stroke="#0A549E" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="90" y1="34" x2="90" y2="114" stroke="#FFFFFF" strokeWidth="1.3" />
      <path d="M74 114 C82 108 98 108 106 114 C98 120 82 120 74 114 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.4" />
      <circle cx="90" cy="128" r="5.5" fill="#5227CC" stroke="#FFD426" strokeWidth="1.6" />

      {/* Justice Crown */}
      <path d="M72 94 L76 76 L85 84 L90 70 L95 84 L104 76 L108 94 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="90" cy="86" r="3.2" fill="#49A6F2" />

      <SparkleField points={[[90, 22, 6], [48, 104, 4.5], [132, 104, 4.5]]} />
    </g>
  );
}
