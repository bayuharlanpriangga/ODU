import { Star4 } from '../../../shared';
import { SparkleField, useTarotUid } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Four of Pentacles — Crowned Vault Guardian Holding Four Treasured Pentacles */
export function FourOfPentacles() {
  const uid = useTarotUid('pent-4');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-city`} x1="20" y1="120" x2="160" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFEAFE" />
          <stop offset="100%" stopColor="#CDEAFF" />
        </linearGradient>
      </defs>

      {/* Distant Citadel Towers */}
      <path d="M22 178 V126 L36 112 L50 126 V178 Z" fill={`url(#${uid}-city)`} stroke="#7C5AF0" strokeWidth="1.3" />
      <path d="M130 178 V126 L144 112 L158 126 V178 Z" fill={`url(#${uid}-city)`} stroke="#7C5AF0" strokeWidth="1.3" />

      {/* Treasury Stone Pedestal */}
      <rect x="44" y="152" width="92" height="36" rx="8" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />

      {/* Guardian Robed Figure Embracing Golden Coin */}
      <path d="M62 154 L70 92 H110 L118 154 Z" fill="#5227CC" stroke="#3B1899" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="90" cy="78" r="10.5" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.4" />
      <path d="M74 70 L78 52 L90 60 L102 52 L106 70 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.4" />

      {/* 4 Pentacles: Crown, Heart Shield, Left Foot, Right Foot */}
      <SuitEmblem suit="pentacles" x={90} y={42} scale={0.96} />
      <SuitEmblem suit="pentacles" x={90} y={118} scale={1.25} />
      <SuitEmblem suit="pentacles" x={58} y={168} scale={0.96} />
      <SuitEmblem suit="pentacles" x={122} y={168} scale={0.96} />

      <Star4 cx={90} cy={170} r={5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[44, 58, 4.5], [136, 58, 4.5]]} />
    </g>
  );
}
