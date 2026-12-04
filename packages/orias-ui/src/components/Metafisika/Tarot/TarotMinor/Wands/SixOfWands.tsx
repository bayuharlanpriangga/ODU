import { Star4 } from '../../../shared';
import {
  BlazingFlame,
  CelestialRays,
  SparkleField,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Six of Wands — Triumphant Laurel-Crowned Wand & Radiant Parade */
export function SixOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={82} inner={26} outer={56} count={14} colorA="#FFD426" colorB="#FF7A2F" width={2} />

      {/* Victory Laurel Wreath Around Hero Wand */}
      <path d="M62 84 C52 64 62 42 84 38" stroke="#047857" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M118 84 C128 64 118 42 96 38" stroke="#047857" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <circle cx="62" cy="64" r="3.6" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
      <circle cx="118" cy="64" r="3.6" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
      <circle cx="70" cy="48" r="3.6" fill="#FFD426" stroke="#B45309" strokeWidth="0.9" />
      <circle cx="110" cy="48" r="3.6" fill="#FFD426" stroke="#B45309" strokeWidth="0.9" />

      {/* Hero Center Wand + Five Supporting Procession Wands */}
      <SuitEmblem suit="wands" x={90} y={84} scale={1.55} />
      <SuitEmblem suit="wands" x={36} y={154} scale={0.92} rotate={-8} />
      <SuitEmblem suit="wands" x={62} y={160} scale={0.92} rotate={-4} />
      <SuitEmblem suit="wands" x={90} y={164} scale={0.94} />
      <SuitEmblem suit="wands" x={118} y={160} scale={0.92} rotate={4} />
      <SuitEmblem suit="wands" x={144} y={154} scale={0.92} rotate={8} />

      <BlazingFlame x={90} y={40} scale={0.72} hue="solar" />
      <Star4 cx={44} cy={52} r={5} fill="#FFD426" stroke="#9A3412" />
      <Star4 cx={136} cy={52} r={5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[44, 118, 4], [136, 118, 4]]} color="#FF7A2F" stroke="#9A3412" />
    </g>
  );
}
