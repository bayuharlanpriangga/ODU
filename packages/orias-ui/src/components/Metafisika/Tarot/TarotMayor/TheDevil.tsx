import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  GemPrism,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** XV · The Devil — Blazing Carnival Fire-Spirit & Radiant Unbound Charm (Zero Horror) */
export function TheDevil() {
  const uid = useTarotUid('devil');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-pedestal`} x1="42" y1="126" x2="138" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="50%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </linearGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="50%" stopColor="#FF9E2C" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blazing Festive Aura & Solar Halo */}
      <circle cx="90" cy="96" r="64" fill={`url(#${uid}-aura)`} />
      <ArcaneHaloRing cx={90} cy={92} r={54} color="#FFD426" accent="#FF7A2F" opacity={0.78} />
      <CelestialRays cx={90} cy={88} inner={24} outer={58} count={14} colorA="#FF7A2F" colorB="#FFD426" width={2} opacity={0.78} />

      {/* Blazing Magic Ribbons & Twin Fire Lanterns */}
      <MagicSwirlRibbon d="M28 118 Q90 66 152 118" colorA="#FF7A2F" colorB="#FFD426" width={4.2} />
      <BlazingFlame x={38} y={114} scale={0.72} hue="fire" />
      <BlazingFlame x={142} y={114} scale={0.72} hue="solar" />

      {/* Crystal Prism Pedestal */}
      <rect x="44" y="132" width="92" height="42" rx="12" fill={`url(#${uid}-pedestal)`} stroke="#FFD426" strokeWidth="1.8" />
      <circle cx="90" cy="153" r="14" fill="#FFFDF5" stroke="#FF7A2F" strokeWidth="1.6" />
      <Star4 cx={90} cy={153} r={9} fill="#FFD426" stroke="#9A3412" />

      {/* Playful Blazing Fire-Spirit Sovereign with Golden Kitsune-Horn Crown */}
      <path d="M68 132 L75 88 H105 L112 132 Z" fill="#EA580C" stroke="#FFD426" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M78 90 L90 122 L102 90" fill="#FFD426" fillOpacity="0.9" stroke="#9A3412" strokeWidth="1.2" />
      <circle cx="90" cy="72" r="13.5" fill="#FFF7EB" stroke="#7C2D12" strokeWidth="1.5" />
      {/* Playful Golden Carnival Crest Horns */}
      <path d="M78 62 Q68 42 62 50 Q70 62 77 65 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.3" />
      <path d="M102 62 Q112 42 118 50 Q110 62 103 65 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.3" />
      <circle cx="85" cy="71" r="1.8" fill="#5227CC" />
      <circle cx="95" cy="71" r="1.8" fill="#5227CC" />
      <path d="M85 77 Q90 81 95 77" stroke="#EA580C" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* Radiating Scepter & Unchained Sparkling Golden Rings */}
      <line x1="112" y1="106" x2="128" y2="74" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
      <BlazingFlame x={131} y={64} scale={0.5} hue="fire" />
      <GemPrism x={48} y={178} scale={0.8} color="#49A6F2" />
      <GemPrism x={132} y={178} scale={0.8} color="#FB7185" stroke="#9F1239" />

      <SparkleField points={[[90, 36, 6], [34, 62, 4.5], [146, 62, 4.5]]} color="#FFD426" stroke="#9A3412" />
    </g>
  );
}
