import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  CrystalCluster,
  MagicCloud,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** XVI · The Tower — Radiant Crystal Spire Awakening & Rainbow Sky Lightning (Zero Horror) */
export function TheTower() {
  const uid = useTarotUid('tower');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-tower`} x1="64" y1="78" x2="116" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#CDEAFF" />
          <stop offset="100%" stopColor="#7C5AF0" />
        </linearGradient>
        <linearGradient id={`${uid}-bolt`} x1="28" y1="30" x2="108" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="45%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </linearGradient>
      </defs>

      {/* Luminous Sky Clouds & Crystal Summit */}
      <ArcaneHaloRing cx={90} cy={92} r={54} color="#FFD426" accent="#49A6F2" opacity={0.72} />
      <CelestialRays cx={90} cy={92} inner={22} outer={60} count={14} colorA="#FFD426" colorB="#49A6F2" width={2} opacity={0.76} />
      <MagicCloud x={44} y={48} scale={0.76} fill="#E5F4FF" stroke="#49A6F2" tint="#CDEAFF" />
      <MagicCloud x={136} y={54} scale={0.68} fill="#EFEAFE" stroke="#7C5AF0" tint="#DFD4FC" />
      <path d="M24 198 L54 166 H126 L156 198 Z" fill="#DFD4FC" stroke="#5227CC" strokeWidth="1.5" />
      <CrystalCluster x={36} y={180} scale={0.6} />
      <CrystalCluster x={144} y={180} scale={0.6} />

      {/* Tall Crystal Spire Tower Bursting With Golden Light */}
      <path d="M64 176 L72 86 H108 L116 176 Z" fill={`url(#${uid}-tower)`} stroke="#3B1899" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="70" y1="118" x2="110" y2="118" stroke="#5227CC" strokeWidth="1.3" strokeOpacity="0.45" />
      <line x1="68" y1="146" x2="112" y2="146" stroke="#5227CC" strokeWidth="1.3" strokeOpacity="0.45" />

      {/* Illuminated Arch Windows With Blazing Fire */}
      <rect x="82" y="96" width="16" height="20" rx="8" fill="#FF7A2F" stroke="#9A3412" strokeWidth="1.3" />
      <rect x="82" y="132" width="16" height="22" rx="8" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />
      <BlazingFlame x={90} y={82} scale={0.72} hue="fire" />
      <BlazingFlame x={122} y={100} scale={0.52} rotate={22} hue="solar" />

      {/* Joyfully Soaring Golden Crown & Energy Burst */}
      <MagicSwirlRibbon d="M52 126 Q90 66 138 90" colorA="#FFD426" colorB="#49A6F2" width={3.6} />
      <g transform="translate(114 58) rotate(18)">
        <path
          d="M-18 9 L-16 -7 L-5 2 L0 -10 L5 2 L16 -7 L18 9 Z"
          fill="#FFD426"
          stroke="#9A3412"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="4" r="2.6" fill="#49A6F2" />
      </g>

      {/* Blazing Electric Lightning Bolt */}
      <path
        d="M28 42 L68 68 L54 74 L96 98"
        stroke={`url(#${uid}-bolt)`}
        strokeWidth="6.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 42 L68 68 L54 74 L96 98"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Shower of Magic Awakening Sparks */}
      <SparkleField
        points={[[42, 118, 5.5], [50, 142, 4.5], [136, 112, 6], [142, 146, 5], [128, 168, 4.5]]}
        color="#FFD426"
        stroke="#9A3412"
      />
      <Star4 cx={90} cy={98} r={6.5} fill="#FFFFFF" stroke="#FF7A2F" />
    </g>
  );
}
