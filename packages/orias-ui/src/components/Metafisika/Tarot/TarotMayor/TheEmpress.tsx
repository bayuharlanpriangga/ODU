import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../sharedTarotArt';

/** III · The Empress — Radiant Sovereign of Abundance & Twelve-Star Crown */
export function TheEmpress() {
  const uid = useTarotUid('empress');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="55%" stopColor="#FFD426" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gown`} x1="56" y1="90" x2="124" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="50%" stopColor="#FFE678" />
          <stop offset="100%" stopColor="#FB7185" />
        </linearGradient>
      </defs>

      {/* Lush Golden Garden Aura & Rolling Meadow */}
      <circle cx="90" cy="94" r="66" fill={`url(#${uid}-glow)`} />
      <ArcaneHaloRing cx={90} cy={88} r={54} color="#FFD426" accent="#10B981" opacity={0.65} />
      <CelestialRays cx={90} cy={78} inner={24} outer={58} count={14} colorA="#FFD426" colorB="#34D399" width={2} opacity={0.68} />
      <path d="M18 166 Q60 144 96 164 T164 156 V200 H18 Z" fill="#A7F3D0" stroke="#10B981" strokeWidth="1.4" />

      {/* Golden Wheat & Abundance Ribbon */}
      <MagicSwirlRibbon d="M36 168 Q34 114 54 78" colorA="#FFD426" colorB="#34D399" width={3.2} />
      <MagicSwirlRibbon d="M144 168 Q146 114 126 78" colorA="#FFD426" colorB="#34D399" width={3.2} />

      {/* Twelve-Star Crown Halo */}
      <path d="M56 64 C66 40 114 40 124 64" stroke="#E5B800" strokeWidth="2.2" strokeDasharray="3 4" fill="none" />
      <Star4 cx={60} cy={58} r={4.8} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={74} cy={46} r={5.4} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={90} cy={41} r={7.5} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} />
      <Star4 cx={106} cy={46} r={5.4} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={120} cy={58} r={4.8} fill="#FFD426" stroke="#B45309" />

      {/* Cushion Throne & Empress Figure */}
      <rect x="46" y="102" width="88" height="60" rx="16" fill="#FB7185" fillOpacity="0.28" stroke="#E11D48" strokeWidth="1.5" />
      <path d="M62 164 L72 94 H108 L118 164 Z" fill={`url(#${uid}-gown)`} stroke="#B45309" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="90" cy="78" r="11.5" fill="#FFF7EB" stroke="#B45309" strokeWidth="1.5" />
      <circle cx="86.5" cy="77" r="1.3" fill="#7C2D12" />
      <circle cx="93.5" cy="77" r="1.3" fill="#7C2D12" />
      <path d="M77 78 Q90 64 103 78" stroke="#E5B800" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Royal Scepter */}
      <line x1="114" y1="142" x2="124" y2="86" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
      <Star4 cx={125} cy={82} r={7} fill="#FFD426" stroke="#B45309" />

      {/* Heart Venus Shield */}
      <path
        d="M90 156 C76 146 72 135 78 128 C83 123 88 126 90 130 C92 126 97 123 102 128 C108 135 104 146 90 156 Z"
        fill="#FB7185"
        stroke="#9F1239"
        strokeWidth="1.6"
      />
      <circle cx="90" cy="138" r="4.2" fill="#FFFDF5" />

      {/* Cascading Garden River & Blossoms */}
      <WaterRipples y={182} color="#49A6F2" highlight="#FFFFFF" />
      <MagicFlower x={44} y={170} scale={0.9} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <MagicFlower x={136} y={170} scale={0.9} petal="#FB7185" core="#FFD426" stroke="#9F1239" />

      <SparkleField points={[[34, 72, 5], [146, 72, 5]]} />
    </g>
  );
}
