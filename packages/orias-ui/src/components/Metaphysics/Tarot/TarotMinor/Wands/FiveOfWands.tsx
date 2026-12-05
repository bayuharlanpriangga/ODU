import { Star4 } from '../../../shared';
import { BlazingFlame, CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Five of Wands — Playful Mid-Air Clash of Five Sparkling Fire Wands */
export function FiveOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={104} inner={18} outer={52} count={10} colorA="#FF7A2F" colorB="#FFD426" width={1.8} opacity={0.7} />

      {/* Dynamic Arena Ground Arc */}
      <path d="M18 172 Q90 158 162 172 V202 H18 Z" fill="#FED7AA" fillOpacity="0.6" />

      {/* Five Energetically Crossed Wands */}
      <SuitEmblem suit="wands" x={54} y={96} scale={1.1} rotate={34} />
      <SuitEmblem suit="wands" x={126} y={96} scale={1.1} rotate={-34} />
      <SuitEmblem suit="wands" x={66} y={134} scale={1.08} rotate={-48} />
      <SuitEmblem suit="wands" x={114} y={134} scale={1.08} rotate={48} />
      <SuitEmblem suit="wands" x={90} y={114} scale={1.24} rotate={8} />

      {/* Collision Sparks & Flames */}
      <BlazingFlame x={90} y={56} scale={0.72} hue="fire" />
      <BlazingFlame x={44} y={62} scale={0.48} rotate={-18} hue="solar" />
      <BlazingFlame x={136} y={62} scale={0.48} rotate={18} hue="solar" />
      <Star4 cx={90} cy={104} r={7.5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[44, 140, 4], [136, 140, 4], [64, 58, 3.8], [116, 58, 3.8]]} color="#FF5A1F" stroke="#9A3412" />
    </g>
  );
}
