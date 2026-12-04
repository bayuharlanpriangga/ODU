import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  CrystalCluster,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** IX · The Hermit — Star-Lantern Sage on a Luminous Crystal Summit */
export function TheHermit() {
  const uid = useTarotUid('hermit');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-peak`} x1="25" y1="120" x2="145" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
        <radialGradient id={`${uid}-lantern`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#FFD426" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FF7A2F" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Aurora Peaks & Starlight Crystal */}
      <MagicSwirlRibbon d="M24 54 Q88 32 156 58" colorA="#93D2FF" colorB="#FFD426" width={4} opacity={0.7} />
      <path d="M18 198 L56 144 L96 198 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.2" />
      <path d="M36 198 L82 126 L138 198 Z" fill={`url(#${uid}-peak)`} stroke="#3B1899" strokeWidth="1.6" strokeLinejoin="round" />
      <CrystalCluster x={136} y={176} scale={0.68} />

      {/* Sage Robed Silhouette */}
      <path d="M56 174 L68 92 Q78 76 92 92 L98 174 Z" fill="#4620B3" stroke="#93D2FF" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M68 82 C66 64 90 60 94 78 L86 94 H68 Z" fill="#5227CC" stroke="#FFD426" strokeWidth="1.4" />
      <path d="M74 92 L78 114 L86 94" fill="#FFFFFF" />

      {/* Tall Astral Pilgrim Staff */}
      <line x1="60" y1="176" x2="50" y2="72" stroke="#FFD426" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="50" cy="68" r="5.5" fill="#93D2FF" stroke="#3B1899" strokeWidth="1.2" />

      {/* Blazing Six-Point Star Lantern & Radiant Rays */}
      <circle cx="122" cy="96" r="40" fill={`url(#${uid}-lantern)`} />
      <ArcaneHaloRing cx={122} cy={96} r={28} color="#FFD426" accent="#93D2FF" opacity={0.82} />
      <CelestialRays cx={122} cy={96} inner={15} outer={38} count={12} colorA="#FFD426" colorB="#93D2FF" width={2} />
      <line x1="94" y1="100" x2="122" y2="72" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M110 82 H134 L138 112 H106 Z" fill="#FFFDF5" fillOpacity="0.94" stroke="#B45309" strokeWidth="1.6" strokeLinejoin="round" />
      <Star4 cx={122} cy={97} r={9.5} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} />

      <SparkleField points={[[34, 46, 5], [96, 40, 6], [148, 52, 5], [146, 134, 4.5]]} />
    </g>
  );
}
