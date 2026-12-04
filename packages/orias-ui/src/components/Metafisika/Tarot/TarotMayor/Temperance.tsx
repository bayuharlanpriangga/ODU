import { Star4 } from '../../shared';
import { SuitEmblem } from '../TarotMinor/shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../sharedTarotArt';

/** XIV · Temperance — Radiant Alchemy Angel & Flowing Starlight Elixir */
export function Temperance() {
  const uid = useTarotUid('temperance');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-flow`} x1="54" y1="106" x2="128" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93D2FF" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <radialGradient id={`${uid}-crown`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="55%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </radialGradient>
      </defs>

      {/* Distant Golden Sun Crown Path & Alchemy Halo */}
      <ArcaneHaloRing cx={90} cy={96} r={52} color="#93D2FF" accent="#FFD426" opacity={0.68} />
      <CelestialRays cx={142} cy={52} inner={12} outer={30} count={12} colorA="#FFD426" colorB="#FF7A2F" width={1.9} />
      <circle cx="142" cy="52" r="11" fill={`url(#${uid}-crown)`} stroke="#D97706" strokeWidth="1.2" />
      <path d="M120 158 Q138 118 142 68" stroke="#FFD426" strokeWidth="2.4" strokeDasharray="4 4" fill="none" />

      {/* Great Celestial Angel Wings */}
      <path d="M90 76 Q42 36 24 70 Q44 100 80 92 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M90 76 Q138 36 156 70 Q136 100 100 92 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M40 72 Q60 66 76 80 M140 72 Q120 66 104 80" stroke="#93D2FF" strokeWidth="1.5" fill="none" />

      {/* Angel Robe & Fire-Triangle Heart Emblem */}
      <path d="M68 156 L75 84 H105 L112 156 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="81" y="96" width="18" height="18" rx="3" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.2" />
      <path d="M90 99 L96 111 H84 Z" fill="#FF7A2F" stroke="#9A3412" strokeWidth="1" />
      <circle cx="90" cy="68" r="10.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.5" />
      <circle cx="90" cy="52" r="5.5" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />

      {/* Twin Golden Alchemy Chalices & Luminous Stream */}
      <SuitEmblem suit="cups" x={50} y={114} scale={1.15} />
      <SuitEmblem suit="cups" x={130} y={138} scale={1.15} />
      <MagicSwirlRibbon d="M54 106 C76 96 104 148 126 132" colorA="#49A6F2" colorB="#FFD426" width={5.5} opacity={0.9} />

      {/* Shimmering Pool + Irises */}
      <WaterRipples y={178} color="#49A6F2" highlight="#FFFFFF" />
      <MagicFlower x={36} y={168} scale={0.82} petal="#FFD426" core="#5227CC" stroke="#3B1899" />
      <Star4 cx={90} cy={130} r={5.5} fill="#FFD426" stroke="#5227CC" />

      <SparkleField points={[[38, 48, 5], [90, 34, 5.5]]} />
    </g>
  );
}
