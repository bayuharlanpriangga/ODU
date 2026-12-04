import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicCloud,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ace of Pentacles — Radiant Golden Prosperity Coin Over a Blooming Rose Arch */
export function AceOfPentacles() {
  const uid = useTarotUid('pent-ace');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="55%" stopColor="#FFD426" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sunlit Garden Horizon & Distant Blue Peaks */}
      <path d="M18 186 L48 144 L76 186 L108 146 L138 186 L162 152 V202 H18 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.2" />
      <path d="M26 196 Q90 144 154 196 Z" fill="#A7F3D0" stroke="#059669" strokeWidth="1.4" />

      {/* Blooming Rose & Lily Archway */}
      <path d="M36 190 C34 148 56 128 90 128 C124 128 146 148 144 190" stroke="#047857" strokeWidth="4.4" fill="none" strokeLinecap="round" />
      <MagicFlower x={44} y={156} scale={0.82} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <MagicFlower x={62} y={136} scale={0.76} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <MagicFlower x={118} y={136} scale={0.76} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <MagicFlower x={136} y={156} scale={0.82} petal="#FB7185" core="#FFD426" stroke="#9F1239" />

      {/* Heavenly Cloud, Prosperity Ring & Grand Pentacle */}
      <circle cx="90" cy="90" r="56" fill={`url(#${uid}-glow)`} />
      <ArcaneHaloRing cx={90} cy={88} r={46} color="#FFD426" accent="#10B981" opacity={0.8} />
      <CelestialRays cx={90} cy={90} inner={32} outer={60} count={16} colorA="#FFD426" colorB="#10B981" width={2.1} />
      <MagicSwirlRibbon d="M34 116 Q90 148 146 116" colorA="#FFD426" colorB="#34D399" width={3.6} opacity={0.75} />
      <MagicCloud x={90} y={120} scale={0.86} />
      <SuitEmblem suit="pentacles" x={90} y={88} scale={2.2} />

      <SparkleField points={[[38, 56, 5.5], [142, 56, 5.5], [90, 32, 6]]} />
      <Star4 cx={90} cy={174} r={5.5} fill="#FFD426" stroke="#047857" />
    </g>
  );
}
