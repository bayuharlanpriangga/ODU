import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../sharedTarotArt';

/** XIII · Death — Radiant Phoenix Rebirth Sunrise & Metamorphosis Butterfly (Zero Horror) */
export function Death() {
  const uid = useTarotUid('death');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-dawn`} cx="50%" cy="62%" r="56%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </radialGradient>
        <linearGradient id={`${uid}-wing`} x1="40" y1="64" x2="140" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="50%" stopColor="#FF7A2F" />
          <stop offset="100%" stopColor="#7C5AF0" />
        </linearGradient>
      </defs>

      {/* Blazing Golden Dawn Between Luminous Crystal Twin Towers */}
      <ArcaneHaloRing cx={90} cy={92} r={54} color="#FFD426" accent="#FF7A2F" opacity={0.75} />
      <CelestialRays cx={90} cy={112} inner={22} outer={60} count={16} colorA="#FFD426" colorB="#FF7A2F" width={2.2} />
      <path d="M56 138 A34 34 0 0 1 124 138 Z" fill={`url(#${uid}-dawn)`} stroke="#D97706" strokeWidth="1.5" />

      <rect x="28" y="88" width="16" height="54" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.4" />
      <path d="M26 88 L36 74 L46 88 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
      <rect x="136" y="88" width="16" height="54" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.4" />
      <path d="M134 88 L144 74 L154 88 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />

      {/* Sparkling Transformation River */}
      <path d="M18 144 H162 V200 H18 Z" fill="#E5F4FF" fillOpacity="0.68" />
      <WaterRipples y={158} color="#49A6F2" highlight="#FFFFFF" />
      <WaterRipples y={176} color="#7C5AF0" highlight="#93D2FF" />

      {/* Sweeping Rebirth Energy Ribbon */}
      <MagicSwirlRibbon d="M30 132 Q90 156 150 124" colorA="#FFD426" colorB="#49A6F2" width={4.2} />

      {/* Majestic Blazing Phoenix / Dawn Butterfly of Renewal */}
      <path
        d="M90 96 C66 56 30 62 38 96 C44 114 70 116 90 104 Z"
        fill={`url(#${uid}-wing)`}
        stroke="#7C2D12"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M90 96 C114 56 150 62 142 96 C136 114 110 116 90 104 Z"
        fill={`url(#${uid}-wing)`}
        stroke="#7C2D12"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M90 102 C72 108 58 128 70 134 C80 138 86 122 90 112 Z" fill="#93D2FF" stroke="#3B1899" strokeWidth="1.4" />
      <path d="M90 102 C108 108 122 128 110 134 C100 138 94 122 90 112 Z" fill="#93D2FF" stroke="#3B1899" strokeWidth="1.4" />

      {/* Glowing Phoenix Crest & White Mystic Rose */}
      <BlazingFlame x={90} y={64} scale={0.62} hue="solar" />
      <ellipse cx="90" cy="96" rx="5.5" ry="18" fill="#5227CC" stroke="#FFD426" strokeWidth="1.4" />
      <Star4 cx={56} cy={88} r={5.5} fill="#FFFDF5" stroke="#9A3412" />
      <Star4 cx={124} cy={88} r={5.5} fill="#FFFDF5" stroke="#9A3412" />

      {/* Blooming White Lotus & New Spring Sprouts */}
      <MagicFlower x={44} y={176} scale={0.86} petal="#FFFFFF" core="#FFD426" stroke="#5227CC" />
      <MagicFlower x={136} y={176} scale={0.86} petal="#34D399" core="#FFD426" stroke="#047857" />
      <SparkleField points={[[90, 34, 6], [42, 46, 4.5], [138, 46, 4.5]]} />
    </g>
  );
}
