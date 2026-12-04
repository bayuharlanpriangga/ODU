import { Star4 } from '../../../shared';
import { MagicCloud, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Four of Cups — Dreamy Tree Shade & Floating Mystical Offering Cup */
export function FourOfCups() {
  return (
    <g>
      {/* Dreamy Tree Canopy Shade */}
      <path d="M18 168 Q90 148 162 168 V202 H18 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.3" />
      <path d="M36 168 V82" stroke="#7C2D12" strokeWidth="5" strokeLinecap="round" />
      <circle cx="44" cy="64" r="30" fill="#A7F3D0" stroke="#047857" strokeWidth="1.5" />
      <circle cx="72" cy="54" r="22" fill="#D1FAE5" stroke="#059669" strokeWidth="1.3" />

      {/* Three Grounded Cups */}
      <SuitEmblem suit="cups" x={54} y={154} scale={0.96} />
      <SuitEmblem suit="cups" x={88} y={154} scale={0.96} />
      <SuitEmblem suit="cups" x={122} y={154} scale={0.96} />

      {/* Luminous Fourth Offering Cup Floating in Cloud */}
      <MagicCloud x={128} y={96} scale={0.68} />
      <SuitEmblem suit="cups" x={128} y={84} scale={1.18} />
      <Star4 cx={128} cy={52} r={5.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[104, 72, 4], [148, 72, 4]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
