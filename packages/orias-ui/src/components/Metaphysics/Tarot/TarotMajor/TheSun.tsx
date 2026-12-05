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

/** XIX · The Sun — Blazing Joyful Golden Sun, Sunflowers & Garden Triumph */
export function TheSun() {
  const uid = useTarotUid('sun');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-orb`} cx="45%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </radialGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD426" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#FF7A2F" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blazing Solar Corona */}
      <circle cx="90" cy="84" r="68" fill={`url(#${uid}-halo)`} />
      <ArcaneHaloRing cx={90} cy={84} r={52} color="#FFD426" accent="#FF7A2F" opacity={0.82} />
      <CelestialRays cx={90} cy={84} inner={30} outer={64} count={16} colorA="#FFD426" colorB="#FF7A2F" width={2.8} />
      <MagicSwirlRibbon d="M30 132 Q90 108 150 132" colorA="#FFD426" colorB="#FF7A2F" width={3.6} opacity={0.75} />

      {/* Alternating Roaring Solar Flames */}
      <BlazingFlame x={90} y={36} scale={0.5} hue="solar" />
      <BlazingFlame x={42} y={84} scale={0.48} rotate={-90} hue="fire" />
      <BlazingFlame x={138} y={84} scale={0.48} rotate={90} hue="fire" />

      {/* Radiant Smiling Sun Face */}
      <circle cx="90" cy="84" r="30" fill={`url(#${uid}-orb)`} stroke="#C2410C" strokeWidth="1.8" />
      <circle cx="90" cy="84" r="23" fill="#FFFBE3" fillOpacity="0.48" />
      <circle cx="80" cy="80" r="2.8" fill="#5227CC" />
      <circle cx="100" cy="80" r="2.8" fill="#5227CC" />
      <circle cx="75" cy="86" r="3.4" fill="#FB7185" fillOpacity="0.52" />
      <circle cx="105" cy="86" r="3.4" fill="#FB7185" fillOpacity="0.52" />
      <path d="M81 90 Q90 98 99 90" stroke="#5227CC" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Sunlit Garden Wall & Blooming Sunflowers */}
      <rect x="24" y="152" width="132" height="34" rx="8" fill="#FFF7EB" stroke="#D97706" strokeWidth="1.6" />
      <line x1="24" y1="168" x2="156" y2="168" stroke="#F59E0B" strokeWidth="1.3" strokeOpacity="0.6" />
      <MagicFlower x={44} y={142} scale={1.14} petal="#FFD426" core="#9A3412" stroke="#B45309" />
      <MagicFlower x={72} y={146} scale={0.98} petal="#FFD426" core="#9A3412" stroke="#B45309" />
      <MagicFlower x={108} y={146} scale={0.98} petal="#FFD426" core="#9A3412" stroke="#B45309" />
      <MagicFlower x={136} y={142} scale={1.14} petal="#FFD426" core="#9A3412" stroke="#B45309" />

      {/* Victory Banner & Joyful Star Crest */}
      <path d="M84 128 L90 116 L96 128" fill="#FF7A2F" stroke="#9A3412" strokeWidth="1.3" />
      <Star4 cx={62} cy={170} r={5.2} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={90} cy={170} r={6.5} fill="#49A6F2" stroke="#0A549E" />
      <Star4 cx={118} cy={170} r={5.2} fill="#FFD426" stroke="#B45309" />

      <SparkleField points={[[34, 40, 5.5], [146, 40, 5.5]]} color="#FF9E2C" stroke="#9A3412" />
    </g>
  );
}
