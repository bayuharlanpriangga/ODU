import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicCloud,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Three of Swords — Luminous Faceted Crystal Heart & Electric Sky-Light Blades (Zero Horror) */
export function ThreeOfSwords() {
  const uid = useTarotUid('sword-3');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-heart`} x1="50" y1="74" x2="130" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFA3C4" />
          <stop offset="55%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#7C5AF0" />
        </linearGradient>
      </defs>

      {/* Luminous Nimbus Clouds & Crystal Rain Sparkles */}
      <ArcaneHaloRing cx={90} cy={112} r={52} color="#93D2FF" accent="#FB7185" opacity={0.72} />
      <CelestialRays cx={90} cy={112} inner={24} outer={56} count={12} colorA="#93D2FF" colorB="#FFD426" width={1.8} opacity={0.68} />
      <MagicCloud x={50} y={54} scale={0.72} fill="#E5F4FF" stroke="#49A6F2" tint="#CDEAFF" />
      <MagicCloud x={130} y={58} scale={0.68} fill="#EFEAFE" stroke="#7C5AF0" tint="#DFD4FC" />
      <MagicSwirlRibbon d="M36 146 Q90 176 144 146" colorA="#93D2FF" colorB="#FFD426" width={3.6} opacity={0.75} />

      {/* Central Faceted Rose-Quartz Prism Heart & Three Light Blades */}
      <path
        d="M90 156 C52 132 42 100 58 82 C70 70 84 76 90 88 C96 76 110 70 122 82 C138 100 128 132 90 156 Z"
        fill={`url(#${uid}-heart)`}
        stroke="#5227CC"
        strokeWidth="1.8"
      />
      <path d="M90 88 V154 M58 98 L90 118 L122 98" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />

      <SuitEmblem suit="swords" x={90} y={110} scale={1.45} />
      <SuitEmblem suit="swords" x={76} y={108} scale={1.38} rotate={-36} />
      <SuitEmblem suit="swords" x={104} y={108} scale={1.38} rotate={36} />

      <Star4 cx={90} cy={176} r={5.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[34, 96, 4.5], [146, 96, 4.5]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
