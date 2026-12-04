import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  CrystalCluster,
  MagicCloud,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ace of Swords — Blazing Crystal Blade Piercing a Crown of Laurel & Stars */
export function AceOfSwords() {
  const uid = useTarotUid('sword-ace');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#49A6F2" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Jagged Alpine Crystal Peaks */}
      <path d="M18 196 L48 150 L74 186 L108 144 L138 186 L162 156 V202 H18 Z" fill="#CDEAFF" stroke="#0A549E" strokeWidth="1.3" />
      <CrystalCluster x={38} y={178} scale={0.62} />
      <CrystalCluster x={142} y={178} scale={0.62} />

      {/* Electric Breakthrough Halo, Ring & Celestial Cloud */}
      <circle cx="90" cy="96" r="58" fill={`url(#${uid}-aura)`} />
      <ArcaneHaloRing cx={90} cy={92} r={48} color="#93D2FF" accent="#FFD426" opacity={0.8} />
      <CelestialRays cx={90} cy={88} inner={24} outer={60} count={16} colorA="#93D2FF" colorB="#FFD426" width={2} />
      <MagicSwirlRibbon d="M34 114 Q90 66 146 114" colorA="#49A6F2" colorB="#FFD426" width={3.6} opacity={0.78} />
      <MagicCloud x={90} y={142} scale={0.86} />

      {/* Laurel Wreath & Golden Crown Pierced by Sword Tip */}
      <path d="M58 64 C52 50 66 36 90 36 C114 36 128 50 122 64" stroke="#10B981" strokeWidth="3.4" strokeDasharray="4 4" fill="none" />
      <path d="M68 68 L74 52 L84 60 L90 48 L96 60 L106 52 L112 68 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Upright Radiant Sword */}
      <SuitEmblem suit="swords" x={90} y={98} scale={2.25} />
      <Star4 cx={90} cy={46} r={6.5} fill="#FFFFFF" stroke="#0A549E" />
      <SparkleField points={[[44, 52, 5.5], [136, 52, 5.5], [90, 26, 5]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
