import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  MagicCloud,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** VI · The Lovers — Radiant Angel Blessing Twin Soul Flames */
export function TheLovers() {
  const uid = useTarotUid('lovers');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="60%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </radialGradient>
      </defs>

      {/* Blazing Angelic Sun & Heart Harmony Ring */}
      <ArcaneHaloRing cx={90} cy={56} r={34} color="#FFD426" accent="#FB7185" opacity={0.72} />
      <CelestialRays cx={90} cy={56} inner={18} outer={50} count={14} colorA="#FFD426" colorB="#FF7A2F" width={2.2} />
      <MagicCloud x={90} y={82} scale={0.95} fill="#EFEAFE" stroke="#7C5AF0" tint="#DFD4FC" />

      {/* Angel Wings & Halo */}
      <path d="M90 66 Q44 36 28 68 Q48 88 82 76 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M90 66 Q136 36 152 68 Q132 88 98 76 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.5" />
      <circle cx="90" cy="56" r="14" fill={`url(#${uid}-sun)`} stroke="#B45309" strokeWidth="1.5" />
      <Star4 cx={90} cy={56} r={6.5} fill="#FFFFFF" stroke="none" />

      {/* Twin Flame Soul Ribbon Connecting Hearts */}
      <MagicSwirlRibbon d="M58 148 Q90 112 122 148" colorA="#FB7185" colorB="#FFD426" width={4} opacity={0.82} />

      {/* Tree of Life & Tree of Flames */}
      <path d="M36 184 V116" stroke="#7C2D12" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="36" cy="110" r="13.5" fill="#D1FAE5" stroke="#059669" strokeWidth="1.4" />
      <circle cx="32" cy="108" r="2.8" fill="#FB7185" />
      <circle cx="41" cy="113" r="2.8" fill="#FB7185" />

      <path d="M144 184 V120" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" />
      <BlazingFlame x={144} y={108} scale={0.64} hue="fire" />

      {/* Twin Heart Souls */}
      <g transform="translate(64 140)">
        <path d="M-12 36 L-8 4 H8 L12 36 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.4" />
        <circle cx="0" cy="-6" r="9.5" fill="#FFF7EB" stroke="#0A549E" strokeWidth="1.4" />
      </g>
      <g transform="translate(116 140)">
        <path d="M-12 36 L-8 4 H8 L12 36 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.4" />
        <circle cx="0" cy="-6" r="9.5" fill="#FFF7EB" stroke="#9F1239" strokeWidth="1.4" />
      </g>

      {/* Radiant Shared Heart */}
      <path
        d="M90 156 C73 143 69 128 77 120 C82 114 88 118 90 123 C92 118 98 114 103 120 C111 128 107 143 90 156 Z"
        fill="#FB7185"
        stroke="#9F1239"
        strokeWidth="1.6"
      />
      <Star4 cx={90} cy={135} r={7} fill="#FFD426" stroke="#FFFFFF" strokeWidth={0.95} />

      <MagicFlower x={64} y={186} scale={0.82} petal="#FFFFFF" core="#FFD426" />
      <MagicFlower x={116} y={186} scale={0.82} petal="#FB7185" core="#FFD426" stroke="#9F1239" />

      <SparkleField points={[[52, 86, 5], [128, 86, 5]]} />
    </g>
  );
}
