import { Star4 } from '../../shared';
import { SuitEmblem } from '../TarotMinor/shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** I · The Magician — Grand Elemental Spellcaster & Blazing Infinity Halo */
export function TheMagician() {
  const uid = useTarotUid('magician');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="48%" stopColor="#FFD426" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-altar`} x1="28" y1="148" x2="152" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DFD4FC" />
        </linearGradient>
      </defs>

      {/* Blazing Arcane Aura & Sacred Spell Circle */}
      <circle cx="90" cy="88" r="62" fill={`url(#${uid}-halo)`} />
      <ArcaneHaloRing cx={90} cy={88} r={54} color="#FFD426" accent="#49A6F2" opacity={0.72} />
      <CelestialRays cx={90} cy={86} inner={26} outer={58} count={16} colorA="#FFD426" colorB="#7C5AF0" width={2} opacity={0.75} />

      {/* Sweeping Elemental Spell Ribbon */}
      <MagicSwirlRibbon d="M30 124 Q90 66 150 122" colorA="#49A6F2" colorB="#FFD426" width={4.2} opacity={0.82} />

      {/* Twin Blazing Elemental Pillars */}
      <BlazingFlame x={32} y={136} scale={0.68} hue="arcane" />
      <BlazingFlame x={148} y={136} scale={0.68} hue="fire" />

      {/* Golden Infinity Halo (Lemniscate) */}
      <path
        d="M90 42 C104 28 124 34 124 44 C124 54 104 60 90 42 C76 24 56 30 56 44 C56 58 76 56 90 42 Z"
        stroke="#FFD426"
        strokeWidth="4.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M90 42 C104 28 124 34 124 44 C124 54 104 60 90 42 C76 24 56 30 56 44 C56 58 76 56 90 42 Z"
        stroke="#3B1899"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Magician Robe & Flowing Astral Cloak */}
      <path d="M56 148 L70 90 H110 L124 148 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M64 94 Q90 84 116 94 L126 142 Q90 132 54 142 Z" fill="#7C5AF0" fillOpacity="0.9" stroke="#3B1899" strokeWidth="1.5" />
      <circle cx="90" cy="76" r="12" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.5" />
      <circle cx="86" cy="75" r="1.4" fill="#3B1899" />
      <circle cx="94" cy="75" r="1.4" fill="#3B1899" />
      <path d="M77 72 Q90 61 103 72" stroke="#FFD426" strokeWidth="3.4" strokeLinecap="round" fill="none" />

      {/* Raised Wand Channeling Sky Lightning & Downward Grounding Hand */}
      <line x1="110" y1="100" x2="132" y2="52" stroke="#3B1899" strokeWidth="3.2" strokeLinecap="round" />
      <BlazingFlame x={135} y={48} scale={0.44} hue="solar" />
      <Star4 cx={135} cy={50} r={8.5} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} />
      <line x1="70" y1="102" x2="52" y2="128" stroke="#3B1899" strokeWidth="2.8" strokeLinecap="round" />
      <Star4 cx={51} cy={130} r={5.5} fill="#49A6F2" stroke="#0A549E" />

      {/* Ornate Altar Table with All 4 Elemental Suits */}
      <rect x="26" y="148" width="128" height="34" rx="8" fill={`url(#${uid}-altar)`} stroke="#5227CC" strokeWidth="1.7" />
      <line x1="34" y1="154" x2="146" y2="154" stroke="#FFD426" strokeWidth="2.2" />
      <SuitEmblem suit="wands" x={48} y={168} scale={0.76} />
      <SuitEmblem suit="cups" x={76} y={168} scale={0.76} />
      <SuitEmblem suit="swords" x={104} y={168} scale={0.76} />
      <SuitEmblem suit="pentacles" x={132} y={168} scale={0.76} />

      {/* Foreground Roses & Lilies */}
      <MagicFlower x={36} y={192} scale={0.76} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <MagicFlower x={144} y={192} scale={0.76} petal="#FFFFFF" core="#93D2FF" stroke="#0A549E" />

      <SparkleField points={[[44, 52, 5.5], [142, 84, 5], [90, 26, 5]]} />
    </g>
  );
}
