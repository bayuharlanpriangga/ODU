import { Star4 } from '../../../shared';
import { BlazingFlame, CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Nine of Wands — Resilient Sentinel Guarding an Illuminated Fortress Palisade */
export function NineOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={70} inner={18} outer={42} count={10} colorA="#FFD426" colorB="#FF7A2F" width={1.6} opacity={0.55} />

      {/* Sentinel Hilltop Ground */}
      <path d="M18 168 Q90 156 162 168 V202 H18 Z" fill="#FED7AA" fillOpacity="0.6" />

      {/* Palisade Row of Eight Standing Guardian Wands */}
      {[32, 46, 60, 74, 106, 120, 134, 148].map((px, i) => (
        <SuitEmblem key={i} suit="wands" x={px} y={134 + (i % 2) * 4} scale={0.85} />
      ))}

      {/* Central Banded Sentinel Shield & Ninth Vigilant Wand */}
      <path
        d="M72 86 L90 76 L108 86 V112 C108 128 90 140 90 140 C90 140 72 128 72 112 Z"
        fill="#FFF7D6"
        stroke="#9A3412"
        strokeWidth="1.6"
      />
      <SuitEmblem suit="wands" x={90} y={108} scale={1.32} />
      <BlazingFlame x={90} y={62} scale={0.62} hue="fire" />

      <Star4 cx={42} cy={60} r={4.8} fill="#FFD426" stroke="#9A3412" />
      <Star4 cx={138} cy={60} r={4.8} fill="#FF7A2F" stroke="#9A3412" />
      <SparkleField points={[[44, 88, 3.8], [136, 88, 3.8]]} color="#FFD426" stroke="#9A3412" />
    </g>
  );
}
