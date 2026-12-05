import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  CelestialRays,
  CrystalCluster,
  MagicCloud,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** 0 · The Fool — Carefree Star-Wanderer Leaping Into Blazing Golden Horizons */
export function TheFool() {
  const uid = useTarotUid('fool');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-sun`} cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FF7A2F" />
        </radialGradient>
        <linearGradient id={`${uid}-cliff`} x1="20" y1="130" x2="108" y2="202" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#DFD4FC" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Distant Enchanted Alpine Horizon & Magic Cloud */}
      <path d="M18 198 L52 134 L88 198 Z" fill="#CDEAFF" stroke="#49A6F2" strokeWidth="1.2" />
      <path d="M106 198 L140 144 L166 198 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.2" />
      <MagicCloud x={44} y={66} scale={0.68} />

      {/* Blazing Solar Corona Behind Wanderer */}
      <ArcaneHaloRing cx={130} cy={62} r={34} color="#FFD426" accent="#FF7A2F" opacity={0.72} />
      <CelestialRays cx={130} cy={62} inner={20} outer={44} count={14} colorA="#FFD426" colorB="#FF7A2F" width={2.2} />
      <circle cx="130" cy="62" r="20" fill={`url(#${uid}-sun)`} stroke="#C2410C" strokeWidth="1.6" />
      <circle cx="130" cy="62" r="12" fill="#FFFDF5" fillOpacity="0.52" />

      {/* Sweeping Magic Journey Ribbon */}
      <MagicSwirlRibbon d="M26 116 Q72 78 134 114 Q152 126 156 148" colorA="#FFD426" colorB="#49A6F2" width={4} opacity={0.78} />

      {/* Faceted Crystal Cliff */}
      <path d="M16 200 L28 148 L76 132 L106 200 Z" fill={`url(#${uid}-cliff)`} stroke="#3B1899" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M76 132 L68 200 M28 148 L68 172" stroke="#5227CC" strokeWidth="1.3" strokeOpacity="0.65" />
      <CrystalCluster x={32} y={148} scale={0.55} />

      {/* Playful White Star-Pup Leaping Happily */}
      <g transform="translate(88 158)">
        <path d="M -9 10 Q -2 1 6 6 Q 13 8 11 16 L -9 16 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.3" />
        <circle cx="-6" cy="4.5" r="5.2" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M -9 0 L -13 -6 L -5 1 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.1" />
        <circle cx="-7.5" cy="4" r="1.2" fill="#3B1899" />
      </g>

      {/* Joyful Star Wanderer With Flowing Flame Cape */}
      <path d="M62 126 Q38 128 28 110 Q46 105 64 112 Z" fill="#FF7A2F" stroke="#9A3412" strokeWidth="1.3" />
      <path d="M56 112 L78 112 L86 148 L50 148 Z" fill="#5227CC" stroke="#3B1899" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M68 112 L72 148" stroke="#FFD426" strokeWidth="2.5" />
      <circle cx="68" cy="94" r="11.5" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.5" />
      <circle cx="64.5" cy="93.5" r="1.4" fill="#3B1899" />
      <circle cx="72" cy="93.5" r="1.4" fill="#3B1899" />
      <path d="M65 99 Q68.5 102 72 99" stroke="#9A3412" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M55 88 Q68 72 83 88 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.4" />
      <path d="M76 78 Q90 62 96 71 Q90 82 76 78 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.15" />

      {/* Wanderer Staff, Satchel & Blazing Tip */}
      <line x1="40" y1="126" x2="114" y2="90" stroke="#3B1899" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="44" cy="134" r="11" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.5" />
      <Star4 cx={44} cy={134} r={4.8} fill="#FFD426" stroke="none" />
      <BlazingFlame x={116} y={84} scale={0.44} hue="solar" />
      <Star4 cx={116} cy={88} r={8} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} />

      {/* Blooming White Rose */}
      <path d="M128 148 Q130 166 127 184" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M128 166 Q140 160 138 170 Q132 174 128 166 Z" fill="#34D399" stroke="#047857" strokeWidth="1" />
      <MagicFlower x={128} y={142} scale={1.1} />

      <SparkleField points={[[96, 38, 5.5], [148, 114, 5], [38, 94, 4.5]]} />
    </g>
  );
}
