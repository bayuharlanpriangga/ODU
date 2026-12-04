import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicSwirlRibbon,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ten of Swords — Blazing Golden Dawn Horizon & Ten Radiant Renewal Blades */
export function TenOfSwords() {
  const uid = useTarotUid('sword-10');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-dawn`} cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </radialGradient>
        <linearGradient id={`${uid}-sky`} x1="18" y1="30" x2="162" y2="114" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="55%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFE678" />
        </linearGradient>
      </defs>

      {/* Luminous Dawn Sky Breaking Into Golden Sunrise */}
      <rect x="18" y="30" width="144" height="84" rx="12" fill={`url(#${uid}-sky)`} fillOpacity="0.72" />
      <ArcaneHaloRing cx={124} cy={102} r={42} color="#FFD426" accent="#FFFFFF" opacity={0.78} />
      <CelestialRays cx={126} cy={112} inner={18} outer={52} count={14} colorA="#FFD426" colorB="#FF7A2F" width={2} />
      <path d="M100 124 A26 26 0 0 1 152 124 Z" fill={`url(#${uid}-dawn)`} stroke="#D97706" strokeWidth="1.4" />
      <MagicSwirlRibbon d="M26 78 Q88 52 154 88" colorA="#FFD426" colorB="#FFFFFF" width={3.4} opacity={0.78} />
      <WaterRipples y={142} color="#49A6F2" highlight="#FFD426" />

      {/* Ten Radiant Wing-Like Swords Catching Morning Rays */}
      {[34, 46, 58, 70, 82, 94, 106, 118, 130, 142].map((px, i) => (
        <SuitEmblem
          key={px}
          suit="swords"
          x={px}
          y={i % 2 === 0 ? 116 : 126}
          scale={0.72}
          rotate={-22 + i * 4.8}
        />
      ))}

      <Star4 cx={46} cy={52} r={5.5} fill="#93D2FF" stroke="#FFFFFF" />
      <SparkleField points={[[90, 44, 5.5], [138, 56, 5.5]]} color="#FFD426" stroke="#3B1899" />
    </g>
  );
}
