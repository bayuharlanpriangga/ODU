import { Star4 } from '../../../shared';
import { SparkleField, WaterRipples } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Two of Swords — Moonlit Crossroads & Balanced Twin Blades */
export function TwoOfSwords() {
  return (
    <g>
      {/* Calm Starry Moon & Water */}
      <path d="M138 42 C126 44 120 56 126 66 C130 72 138 74 144 70 C134 78 120 74 116 62 C112 50 122 38 138 42 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
      <WaterRipples y={178} color="#49A6F2" highlight="#93D2FF" />
      <rect x="44" y="156" width="92" height="16" rx="5" fill="#E5F4FF" stroke="#0A549E" strokeWidth="1.3" />

      {/* Seated Calm Mediator With Crossed Swords */}
      <path d="M68 158 L75 104 H105 L112 158 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.5" />
      <circle cx="90" cy="88" r="10.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.4" />
      <rect x="79" y="84" width="22" height="5.5" rx="2.5" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.1" />

      {/* Twin Balanced Crossed Blades */}
      <SuitEmblem suit="swords" x={66} y={92} scale={1.45} rotate={-32} />
      <SuitEmblem suit="swords" x={114} y={92} scale={1.45} rotate={32} />

      <Star4 cx={90} cy={52} r={5} fill="#93D2FF" stroke="#0A549E" />
      <SparkleField points={[[44, 52, 4], [136, 128, 4]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
