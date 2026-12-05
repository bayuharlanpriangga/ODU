import { Star4 } from '../../../shared';
import { SparkleField, WaterRipples, useTarotUid } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Two of Pentacles — Playful Juggler Balancing Infinity Ribbons Over Rolling Waves */
export function TwoOfPentacles() {
  const uid = useTarotUid('pent-2');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ribbon`} x1="42" y1="62" x2="138" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Rolling Golden-Blue Ocean Waves & Tiny Sailing Ships */}
      <path d="M18 158 Q56 140 90 158 T162 156 V202 H18 Z" fill="#CDEAFF" stroke="#0A549E" strokeWidth="1.3" />
      <path d="M36 146 L44 132 L52 146 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.1" />
      <path d="M128 148 L136 134 L144 148 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.1" />
      <WaterRipples y={176} color="#0A549E" highlight="#FFFFFF" />

      {/* Playful Juggler Silhouette */}
      <path d="M74 156 L80 106 H100 L106 156 Z" fill="#FF7A2F" stroke="#9A3412" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="90" cy="92" r="10" fill="#FFF7EB" stroke="#9A3412" strokeWidth="1.4" />
      <path d="M78 86 L90 66 L102 86 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.3" />

      {/* Blazing Infinity Loop Ribbon Connecting Twin Pentacles */}
      <path
        d="M52 84 C34 84 34 134 56 134 C80 134 100 84 124 84 C146 84 146 134 128 134 C104 134 76 84 52 84 Z"
        stroke={`url(#${uid}-ribbon)`}
        strokeWidth="4.8"
        fill="none"
        strokeLinecap="round"
      />
      <SuitEmblem suit="pentacles" x={52} y={108} scale={1.32} />
      <SuitEmblem suit="pentacles" x={128} y={108} scale={1.32} />

      <SparkleField points={[[90, 48, 5.5], [34, 58, 4.5], [146, 58, 4.5]]} />
      <Star4 cx={90} cy={110} r={4.5} fill="#FFD426" stroke="#5227CC" />
    </g>
  );
}
