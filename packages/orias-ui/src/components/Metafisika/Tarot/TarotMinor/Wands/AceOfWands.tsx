import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  MagicCloud,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ace of Wands — Blazing Torch Wand Emerging from Golden Cloud Over Citadel */
export function AceOfWands() {
  const uid = useTarotUid('wands-ace');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="44%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="48%" stopColor="#FFD426" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="90" cy="96" r="60" fill={`url(#${uid}-glow)`} />
      <ArcaneHaloRing cx={90} cy={90} r={50} color="#FFD426" accent="#FF7A2F" opacity={0.82} />
      <CelestialRays cx={90} cy={88} inner={28} outer={60} count={16} colorA="#FF7A2F" colorB="#FFD426" width={2.2} />
      <MagicSwirlRibbon d="M32 126 Q90 64 148 126" colorA="#FF7A2F" colorB="#FFD426" width={4} opacity={0.8} />

      {/* Distant Sunlit Citadel Horizon */}
      <path d="M18 176 L54 150 L92 172 L134 148 L162 174 V202 H18 Z" fill="#FDE68A" fillOpacity="0.62" />
      <path d="M116 154 V134 H124 V142 H130 V130 H138 V154 Z" fill="#D97706" fillOpacity="0.52" stroke="#9A3412" strokeWidth="1" />

      {/* Blazing Triple Roaring Flames */}
      <BlazingFlame x={48} y={76} scale={0.78} rotate={-14} hue="solar" />
      <BlazingFlame x={132} y={76} scale={0.78} rotate={14} hue="solar" />
      <BlazingFlame x={90} y={46} scale={0.98} hue="fire" />

      {/* Celestial Cloud & Heroic Sprouting Wand */}
      <MagicCloud x={90} y={144} scale={0.86} fill="#FFFDF5" stroke="#EA580C" tint="#FED7AA" />
      <SuitEmblem suit="wands" x={90} y={96} scale={2.3} />

      {/* Flying Golden Sprout Leaves */}
      <path d="M56 112 C44 102 42 92 52 94 C58 96 60 105 56 112 Z" fill="#34D399" stroke="#047857" strokeWidth="1.2" />
      <path d="M124 104 C136 94 138 84 128 86 C122 88 120 97 124 104 Z" fill="#34D399" stroke="#047857" strokeWidth="1.2" />

      <Star4 cx={40} cy={52} r={5.5} fill="#FFD426" stroke="#9A3412" />
      <Star4 cx={140} cy={52} r={5.5} fill="#FF7A2F" stroke="#9A3412" />
      <SparkleField points={[[66, 44, 4.5], [114, 44, 4.5], [48, 130, 4], [132, 130, 4]]} color="#FFD426" stroke="#9A3412" />
    </g>
  );
}
