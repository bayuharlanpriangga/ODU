import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** VIII · Strength — Blazing Solar Lion Tamed by Floral Magic & Infinity */
export function Strength() {
  const uid = useTarotUid('strength');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-mane`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="60%" stopColor="#FF7A2F" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
      </defs>

      {/* Warm Meadow & Radiant Solar Halo */}
      <ArcaneHaloRing cx={108} cy={122} r={44} color="#FFD426" accent="#FF7A2F" opacity={0.7} />
      <CelestialRays cx={106} cy={126} inner={22} outer={54} count={14} colorA="#FFD426" colorB="#FF7A2F" width={2} opacity={0.68} />
      <path d="M18 176 Q90 158 162 176 V202 H18 Z" fill="#FFF7EB" stroke="#F59E0B" strokeWidth="1.4" />
      <MagicSwirlRibbon d="M36 92 Q90 68 144 108" colorA="#FFD426" colorB="#34D399" width={3.6} />

      {/* Infinity Crown Above Guardian */}
      <path
        d="M66 52 C75 42 88 46 88 53 C88 60 75 64 66 52 C57 40 44 44 44 53 C44 62 57 64 66 52 Z"
        stroke="#FFD426"
        strokeWidth="4"
        fill="none"
      />
      <path
        d="M66 52 C75 42 88 46 88 53 C88 60 75 64 66 52 C57 40 44 44 44 53 C44 62 57 64 66 52 Z"
        stroke="#9A3412"
        strokeWidth="1.1"
        fill="none"
      />

      {/* Gentle Guardian Draped in Floral Garland */}
      <path d="M46 168 L54 92 H80 L88 168 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M52 108 Q70 124 84 114" stroke="#10B981" strokeWidth="2.8" fill="none" />
      <MagicFlower x={68} y={118} scale={0.66} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <circle cx="66" cy="76" r="10.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.4" />
      <path d="M55 72 Q66 60 77 72" stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" fill="none" />

      {/* Blazing Golden-Flame Lion */}
      <g transform="translate(110 130)">
        <path d="M-4 28 Q26 32 34 10" stroke="#FF7A2F" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <Star4 cx={35} cy={8} r={5} fill="#FFD426" stroke="#9A3412" />
        <rect x="-18" y="4" width="38" height="28" rx="13" fill="#FF9E2C" stroke="#9A3412" strokeWidth="1.5" />
        <circle cx="-4" cy="-6" r="22" fill={`url(#${uid}-mane)`} stroke="#9A3412" strokeWidth="1.6" />
        <circle cx="-4" cy="-6" r="14" fill="#FFE678" stroke="#B45309" strokeWidth="1.3" />
        <circle cx="-9" cy="-8" r="2.2" fill="#7C2D12" />
        <circle cx="1" cy="-8" r="2.2" fill="#7C2D12" />
        <path d="M-8 -1 Q-4 4 0 -1" stroke="#7C2D12" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>

      <BlazingFlame x={138} y={76} scale={0.56} hue="solar" />
      <MagicFlower x={36} y={178} scale={0.82} petal="#FFFFFF" core="#FFD426" />
      <MagicFlower x={144} y={180} scale={0.82} petal="#FFD426" core="#FF5A1F" stroke="#9A3412" />
      <SparkleField points={[[34, 48, 5], [140, 44, 5.5]]} />
    </g>
  );
}
