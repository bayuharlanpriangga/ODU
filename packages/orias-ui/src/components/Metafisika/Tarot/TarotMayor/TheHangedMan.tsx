import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** XII · The Hanged Man — Illuminated Living Tree & Blazing Epiphany Halo */
export function TheHangedMan() {
  const uid = useTarotUid('hangedman');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Living Tau Cross Tree With Blossoms */}
      <rect x="44" y="42" width="10" height="148" rx="4" fill="#B45309" stroke="#7C2D12" strokeWidth="1.3" />
      <rect x="126" y="42" width="10" height="148" rx="4" fill="#B45309" stroke="#7C2D12" strokeWidth="1.3" />
      <rect x="30" y="38" width="120" height="14" rx="7" fill="#F59E0B" stroke="#7C2D12" strokeWidth="1.5" />
      <path d="M40 38 Q30 24 44 26 Q50 32 40 38 Z" fill="#34D399" stroke="#047857" strokeWidth="1.2" />
      <path d="M140 38 Q150 24 136 26 Q130 32 140 38 Z" fill="#34D399" stroke="#047857" strokeWidth="1.2" />
      <MagicFlower x={62} y={36} scale={0.65} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <MagicFlower x={118} y={36} scale={0.65} petal="#FFFFFF" core="#FFD426" stroke="#047857" />

      {/* Blazing Epiphany Halo & Swirling Thought Ribbon */}
      <MagicSwirlRibbon d="M48 148 Q90 186 132 148" colorA="#FFD426" colorB="#49A6F2" width={3.6} />
      <circle cx="90" cy="148" r="38" fill={`url(#${uid}-halo)`} />
      <ArcaneHaloRing cx={90} cy={148} r={28} color="#FFD426" accent="#FF7A2F" opacity={0.85} />
      <CelestialRays cx={90} cy={148} inner={15} outer={40} count={16} colorA="#FFD426" colorB="#FF7A2F" width={2.1} />

      {/* Suspended Golden Cord & Contemplative Acrobatic Figure */}
      <line x1="90" y1="52" x2="90" y2="76" stroke="#FFD426" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M90 76 L106 86 L92 100" fill="none" stroke="#49A6F2" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M74 94 H104 L98 136 H82 Z" fill="#5227CC" stroke="#3B1899" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M76 112 L64 128 M102 112 L114 128" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />

      {/* Serene Illuminated Crown */}
      <circle cx="90" cy="148" r="12.5" fill="#FFFDF5" stroke="#B45309" strokeWidth="1.6" />
      <Star4 cx={90} cy={148} r={7} fill="#FFD426" stroke="#9A3412" />

      <SparkleField points={[[64, 152, 5], [116, 152, 5], [90, 188, 5.5]]} />
    </g>
  );
}
