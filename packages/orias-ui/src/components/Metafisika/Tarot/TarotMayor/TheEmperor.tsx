import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** IV · The Emperor — Blazing Solar-Gold Throne of Courage & Sovereignty */
export function TheEmperor() {
  const uid = useTarotUid('emperor');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-throne`} x1="40" y1="46" x2="140" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0C2" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
        <linearGradient id={`${uid}-robe`} x1="58" y1="86" x2="122" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A2F" />
          <stop offset="65%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
      </defs>

      {/* Fiery Sunlit Peaks Backdrop */}
      <path d="M18 196 L52 128 L88 196 Z" fill="#FFE4D6" stroke="#EA580C" strokeWidth="1.3" />
      <path d="M102 196 L138 122 L166 196 Z" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.3" />
      <ArcaneHaloRing cx={90} cy={82} r={54} color="#FF7A2F" accent="#FFD426" opacity={0.72} />
      <CelestialRays cx={90} cy={78} inner={28} outer={60} count={14} colorA="#FF7A2F" colorB="#FFD426" width={2.2} opacity={0.78} />

      {/* Majestic Carved Ram-Horn Throne */}
      <rect x="44" y="54" width="92" height="128" rx="14" fill={`url(#${uid}-throne)`} stroke="#7C2D12" strokeWidth="1.8" />
      <rect x="52" y="64" width="76" height="110" rx="10" fill="#FFFDF5" fillOpacity="0.26" stroke="#FFD426" strokeWidth="1.3" />
      <path d="M44 126 C26 122 24 102 38 100 C46 100 48 108 42 112" fill="none" stroke="#FFD426" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M136 126 C154 122 156 102 142 100 C134 100 132 108 138 112" fill="none" stroke="#FFD426" strokeWidth="4.4" strokeLinecap="round" />

      {/* Roaring Torch Flames Beside Throne */}
      <BlazingFlame x={32} y={76} scale={0.62} hue="fire" />
      <BlazingFlame x={148} y={76} scale={0.62} hue="fire" />

      {/* Emperor Figure in Royal Armor & Cape */}
      <path d="M62 170 L70 94 H110 L118 170 Z" fill={`url(#${uid}-robe)`} stroke="#7C2D12" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M72 102 H108 L104 136 H76 Z" fill="#475569" stroke="#FFD426" strokeWidth="1.5" />
      <circle cx="90" cy="78" r="11.5" fill="#FFF7EB" stroke="#7C2D12" strokeWidth="1.5" />
      <circle cx="86.5" cy="77" r="1.4" fill="#7C2D12" />
      <circle cx="93.5" cy="77" r="1.4" fill="#7C2D12" />

      {/* Imperial Blazing Crown */}
      <path
        d="M66 66 L72 44 L83 56 L90 38 L97 56 L108 44 L114 66 Z"
        fill="#FFD426"
        stroke="#9A3412"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Star4 cx={90} cy={55} r={5.5} fill="#FF5A1F" stroke="#7C2D12" />

      {/* Ankh Solar Scepter & Sovereign Orb */}
      <line x1="120" y1="146" x2="120" y2="90" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="120" cy="82" r="7" fill="none" stroke="#FFD426" strokeWidth="2.8" />
      <line x1="112" y1="95" x2="128" y2="95" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />

      <circle cx="62" cy="134" r="10.5" fill="#FFD426" stroke="#9A3412" strokeWidth="1.5" />
      <line x1="62" y1="124" x2="62" y2="144" stroke="#9A3412" strokeWidth="1.5" />
      <line x1="52" y1="134" x2="72" y2="134" stroke="#9A3412" strokeWidth="1.5" />

      <SparkleField points={[[90, 26, 5.5], [38, 152, 4.5], [142, 152, 4.5]]} color="#FF9E2C" stroke="#7C2D12" />
    </g>
  );
}
