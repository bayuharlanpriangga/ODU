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

/** XVII · The Star — Eight-Point Radiant Hope Star & Starlight Pool */
export function TheStar() {
  const uid = useTarotUid('star');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#FFD426" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#49A6F2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-pool`} x1="20" y1="146" x2="160" y2="202" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CDEAFF" />
          <stop offset="60%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
      </defs>

      {/* Luminous Constellation Halo */}
      <circle cx="90" cy="68" r="54" fill={`url(#${uid}-glow)`} />
      <ArcaneHaloRing cx={90} cy={68} r={44} color="#FFD426" accent="#49A6F2" opacity={0.78} />
      <CelestialRays cx={90} cy={68} inner={22} outer={52} count={16} colorA="#FFD426" colorB="#93D2FF" width={2} />

      {/* Great 8-Point Citrine Star */}
      <g transform="translate(90 68) rotate(45)">
        <Star4 cx={0} cy={0} r={23} fill="#93D2FF" stroke="#0A549E" strokeWidth={1.1} />
      </g>
      <Star4 cx={90} cy={68} r={29} fill="#FFD426" stroke="#B45309" strokeWidth={1.4} />
      <circle cx="90" cy="68" r="7.5" fill="#FFFFFF" />

      {/* Seven Surrounding Constellation Stars */}
      <Star4 cx={40} cy={50} r={5.5} fill="#93D2FF" stroke="#0A549E" />
      <Star4 cx={140} cy={50} r={5.5} fill="#93D2FF" stroke="#0A549E" />
      <Star4 cx={30} cy={88} r={4.8} fill="#FFFFFF" stroke="#5227CC" />
      <Star4 cx={150} cy={88} r={4.8} fill="#FFFFFF" stroke="#5227CC" />
      <Star4 cx={56} cy={98} r={4.2} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={124} cy={98} r={4.2} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={90} cy={28} r={5.2} fill="#FFFFFF" stroke="#5227CC" />

      {/* Meadow & Starlight Pool */}
      <path d="M18 156 Q60 132 104 148 T162 140 V174 H18 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.2" />
      <circle cx="140" cy="126" r="10" fill="#A7F3D0" stroke="#047857" strokeWidth="1.2" />
      <path d="M18 154 H162 V202 H18 Z" fill={`url(#${uid}-pool)`} fillOpacity="0.62" />
      <WaterRipples y={170} color="#0A549E" highlight="#FFFFFF" />
      <WaterRipples y={186} color="#49A6F2" highlight="#93D2FF" />

      {/* Sweeping Starlight Stream */}
      <MagicSwirlRibbon d="M58 145 Q42 162 40 176" colorA="#93D2FF" colorB="#FFFFFF" width={4} />
      <MagicSwirlRibbon d="M122 145 Q136 160 138 170" colorA="#FFD426" colorB="#93D2FF" width={4} />

      {/* Kneeling Star-Maiden */}
      <circle cx="90" cy="118" r="9.5" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.4" />
      <path d="M74 156 L80 128 H100 L106 156 Z" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.4" />
      <path d="M62 132 L54 142 L68 148 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />
      <path d="M118 132 L126 142 L112 148 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />

      <MagicFlower x={40} y={178} scale={0.82} petal="#FFFFFF" core="#FFD426" />
      <SparkleField points={[[68, 174, 4.5], [112, 174, 4.5]]} />
    </g>
  );
}
