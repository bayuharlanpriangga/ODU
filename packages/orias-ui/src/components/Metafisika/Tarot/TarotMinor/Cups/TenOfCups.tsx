import { Star4 } from '../../../shared';
import { MagicFlower, SparkleField, WaterRipples } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ten of Cups — Glorious Starlight Rainbow Over Enchanted Garden Home */
export function TenOfCups() {
  return (
    <g>
      {/* Joyful Triple-Band Rainbow Arch */}
      <path d="M24 128 C24 62 156 62 156 128" stroke="#FB7185" strokeWidth="6" fill="none" strokeLinecap="round" strokeOpacity="0.65" />
      <path d="M30 128 C30 70 150 70 150 128" stroke="#FFD426" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeOpacity="0.72" />
      <path d="M36 128 C36 78 144 78 144 128" stroke="#49A6F2" strokeWidth="5" fill="none" strokeLinecap="round" strokeOpacity="0.72" />

      {/* Ten Chalices Arcing Across the Rainbow Sky */}
      <SuitEmblem suit="cups" x={90} y={54} scale={0.76} />
      <SuitEmblem suit="cups" x={66} y={60} scale={0.74} />
      <SuitEmblem suit="cups" x={114} y={60} scale={0.74} />
      <SuitEmblem suit="cups" x={46} y={76} scale={0.74} />
      <SuitEmblem suit="cups" x={134} y={76} scale={0.74} />
      <SuitEmblem suit="cups" x={34} y={102} scale={0.74} />
      <SuitEmblem suit="cups" x={146} y={102} scale={0.74} />
      <SuitEmblem suit="cups" x={76} y={96} scale={0.74} />
      <SuitEmblem suit="cups" x={104} y={96} scale={0.74} />
      <SuitEmblem suit="cups" x={90} y={124} scale={0.82} />

      {/* Enchanted Family Meadow & Cottage */}
      <path d="M18 156 Q90 138 162 156 V202 H18 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.3" />
      <rect x="118" y="138" width="26" height="22" rx="3" fill="#FFF7EB" stroke="#B45309" strokeWidth="1.2" />
      <path d="M114 138 L131 124 L148 138 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.2" />
      <WaterRipples y={180} color="#49A6F2" highlight="#FFFFFF" />
      <MagicFlower x={44} y={162} scale={0.8} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <MagicFlower x={70} y={168} scale={0.75} petal="#FB7185" core="#FFD426" stroke="#9F1239" />

      <Star4 cx={90} cy={34} r={5.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[34, 48, 4], [146, 48, 4]]} />
    </g>
  );
}
