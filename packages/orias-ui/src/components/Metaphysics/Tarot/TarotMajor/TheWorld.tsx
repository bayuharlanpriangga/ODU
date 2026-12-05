import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** XXI · The World — Cosmic Laurel Wreath, Four Element Guardians & Triumph Dance */
export function TheWorld() {
  const uid = useTarotUid('world');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-cosmos`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#DFD4FC" />
          <stop offset="100%" stopColor="#93D2FF" stopOpacity="0.28" />
        </radialGradient>
        <linearGradient id={`${uid}-wreath`} x1="42" y1="44" x2="138" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      {/* Cosmic Triumph Rays & Astrolabe Ring */}
      <circle cx="90" cy="110" r="66" fill={`url(#${uid}-cosmos)`} />
      <ArcaneHaloRing cx={90} cy={110} r={62} color="#FFD426" accent="#7C5AF0" opacity={0.78} />
      <CelestialRays cx={90} cy={110} inner={44} outer={70} count={16} colorA="#FFD426" colorB="#7C5AF0" width={2} opacity={0.82} />
      <MagicSwirlRibbon d="M36 110 C56 62 124 62 144 110" colorA="#49A6F2" colorB="#FFD426" width={3.6} opacity={0.72} />

      {/* Four Corner Elemental Medallions */}
      <g transform="translate(36 46)">
        <circle cx="0" cy="0" r="13.5" fill="#FFFDF5" stroke="#7C5AF0" strokeWidth="1.5" />
        <Star4 cx={0} cy={0} r={7.5} fill="#49A6F2" stroke="#0A549E" />
      </g>
      <g transform="translate(144 46)">
        <circle cx="0" cy="0" r="13.5" fill="#FFFDF5" stroke="#7C5AF0" strokeWidth="1.5" />
        <Star4 cx={0} cy={0} r={7.5} fill="#FF7A2F" stroke="#9A3412" />
      </g>
      <g transform="translate(36 176)">
        <circle cx="0" cy="0" r="13.5" fill="#FFFDF5" stroke="#7C5AF0" strokeWidth="1.5" />
        <Star4 cx={0} cy={0} r={7.5} fill="#FFD426" stroke="#B45309" />
      </g>
      <g transform="translate(144 176)">
        <circle cx="0" cy="0" r="13.5" fill="#FFFDF5" stroke="#7C5AF0" strokeWidth="1.5" />
        <Star4 cx={0} cy={0} r={7.5} fill="#34D399" stroke="#047857" />
      </g>

      {/* Grand Cosmic Laurel Wreath */}
      <ellipse
        cx="90"
        cy="110"
        rx="42"
        ry="58"
        stroke={`url(#${uid}-wreath)`}
        strokeWidth="8.5"
        fill="none"
      />
      <ellipse
        cx="90"
        cy="110"
        rx="42"
        ry="58"
        stroke="#047857"
        strokeWidth="1.4"
        strokeDasharray="6 4"
        fill="none"
      />

      {/* Top & Bottom Crimson-Gold Infinity Ribbons */}
      <path d="M72 52 Q90 42 108 52 Q90 60 72 52 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.3" />
      <path d="M72 168 Q90 178 108 168 Q90 160 72 168 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.3" />
      <MagicFlower x={90} y={52} scale={0.66} petal="#FFD426" core="#FFFFFF" stroke="#9A3412" />
      <MagicFlower x={90} y={168} scale={0.66} petal="#FFD426" core="#FFFFFF" stroke="#9A3412" />

      {/* Joyful Cosmic Dancer Inside Wreath With Twin Wands */}
      <path d="M62 104 Q90 88 118 104 Q102 128 90 132 Q78 128 62 104 Z" fill="#7C5AF0" fillOpacity="0.9" stroke="#3B1899" strokeWidth="1.4" />
      <circle cx="90" cy="84" r="9.5" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.4" />
      <path d="M84 128 L80 148 M94 126 L104 140 L92 146" stroke="#3B1899" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="68" y1="100" x2="56" y2="82" stroke="#FFD426" strokeWidth="3" strokeLinecap="round" />
      <line x1="112" y1="100" x2="124" y2="82" stroke="#FFD426" strokeWidth="3" strokeLinecap="round" />
      <Star4 cx={56} cy={80} r={5.5} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={124} cy={80} r={5.5} fill="#FFD426" stroke="#B45309" />

      <SparkleField points={[[90, 26, 6], [90, 194, 5.5]]} />
    </g>
  );
}
