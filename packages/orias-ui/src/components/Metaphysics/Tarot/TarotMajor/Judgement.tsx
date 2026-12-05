import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicCloud,
  MagicSwirlRibbon,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../sharedTarotArt';

/** XX · Judgement — Celestial Angel Trumpet & Radiant Awakening Call */
export function Judgement() {
  const uid = useTarotUid('judgement');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-call`} cx="50%" cy="40%" r="52%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="52%" stopColor="#FFD426" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#49A6F2" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="90" cy="74" r="60" fill={`url(#${uid}-call)`} />
      <ArcaneHaloRing cx={90} cy={70} r={46} color="#FFD426" accent="#49A6F2" opacity={0.78} />
      <CelestialRays cx={90} cy={70} inner={20} outer={56} count={16} colorA="#FFD426" colorB="#49A6F2" width={2} />
      <MagicSwirlRibbon d="M36 128 Q90 104 144 128" colorA="#FFD426" colorB="#49A6F2" width={4} />

      {/* Distant Snow-Capped Horizon & Awakening Sea */}
      <path d="M18 164 L44 132 L70 164 L96 138 L126 164 L148 134 L164 164 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.3" />
      <WaterRipples y={176} color="#49A6F2" highlight="#FFFFFF" />

      {/* Angel Wings & Cloud Cushion */}
      <MagicCloud x={90} y={84} scale={0.94} fill="#FFFFFF" stroke="#49A6F2" tint="#E5F4FF" />
      <path d="M90 66 Q44 34 26 68 Q46 90 78 78 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M90 66 Q136 34 154 68 Q134 90 102 78 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.5" />
      <circle cx="90" cy="56" r="10.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.5" />
      <circle cx="90" cy="40" r="6.5" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />

      {/* Golden Awakening Trumpet & Cross Flag */}
      <path d="M92 64 L126 88 L120 96 L90 70 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="108" y="88" width="16" height="20" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.3" />
      <line x1="116" y1="90" x2="116" y2="106" stroke="#EA580C" strokeWidth="2.4" />
      <line x1="110" y1="98" x2="122" y2="98" stroke="#EA580C" strokeWidth="2.4" />

      {/* Ascending Souls Responding With Joy */}
      <g transform="translate(56 158)">
        <circle cx="0" cy="-14" r="6.5" fill="#FFFDF5" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M-8 6 L-4 -8 H4 L8 6 Z" fill="#7C5AF0" stroke="#3B1899" strokeWidth="1.2" />
        <path d="M-4 -6 L-12 -18 M4 -6 L12 -18" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform="translate(90 154)">
        <circle cx="0" cy="-14" r="7" fill="#FFFDF5" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M-9 8 L-5 -8 H5 L9 8 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.2" />
        <path d="M-5 -6 L-13 -19 M5 -6 L13 -19" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform="translate(124 158)">
        <circle cx="0" cy="-14" r="6.5" fill="#FFFDF5" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M-8 6 L-4 -8 H4 L8 6 Z" fill="#FF9E2C" stroke="#9A3412" strokeWidth="1.2" />
        <path d="M-4 -6 L-12 -18 M4 -6 L12 -18" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <SparkleField points={[[134, 102, 5.5], [40, 44, 5], [142, 44, 5]]} />
      <Star4 cx={90} cy={118} r={6} fill="#FFD426" stroke="#5227CC" />
    </g>
  );
}
