import {
  BlazingFlame,
  CelestialRays,
  SparkleField,
  WaterRipples,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Three of Wands — Golden Horizon Cliff, Blazing Sun & Distant Voyaging Sails */
export function ThreeOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={62} inner={18} outer={46} count={12} colorA="#FFD426" colorB="#FF7A2F" width={1.8} />
      <circle cx="90" cy="62" r="14" fill="#FFD426" stroke="#EA580C" strokeWidth="1.5" />

      {/* Golden Sea & Voyaging Ships */}
      <path d="M18 148 H162 V202 H18 Z" fill="#FDE68A" fillOpacity="0.45" />
      <WaterRipples y={160} color="#EA580C" highlight="#FFD426" />
      <WaterRipples y={176} color="#49A6F2" highlight="#FFFFFF" />

      {/* Sailboats on the Horizon */}
      <g transform="translate(56 144)">
        <path d="M-10 4 H10 L7 9 H-7 Z" fill="#9A3412" />
        <path d="M0 4 V-10 L8 1 Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1" />
      </g>
      <g transform="translate(124 142)">
        <path d="M-10 4 H10 L7 9 H-7 Z" fill="#9A3412" />
        <path d="M0 4 V-10 L8 1 Z" fill="#FFF7D6" stroke="#EA580C" strokeWidth="1" />
      </g>

      {/* Three Standing Frontier Wands */}
      <SuitEmblem suit="wands" x={50} y={114} scale={1.15} rotate={-4} />
      <SuitEmblem suit="wands" x={90} y={108} scale={1.3} />
      <SuitEmblem suit="wands" x={130} y={114} scale={1.15} rotate={4} />

      <BlazingFlame x={90} y={76} scale={0.55} hue="solar" />
      <SparkleField points={[[38, 72, 4], [142, 72, 4], [90, 140, 4]]} color="#FFD426" stroke="#9A3412" />
    </g>
  );
}
