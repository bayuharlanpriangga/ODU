import { Star4 } from '../../../shared';
import { MagicFlower, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Six of Cups — Nostalgic Flower-Filled Chalices in Sunlit Courtyard */
export function SixOfCups() {
  return (
    <g>
      {/* Warm Courtyard Cottages */}
      <rect x="26" y="132" width="128" height="54" rx="10" fill="#FFF7EB" stroke="#D97706" strokeWidth="1.3" />
      <path d="M124 132 V102 L140 88 L156 102 V132 Z" fill="#FFE678" stroke="#B45309" strokeWidth="1.3" />

      {/* 6 Star-Blossom Chalices */}
      <SuitEmblem suit="cups" x={54} y={76} scale={0.94} />
      <MagicFlower x={54} y={62} scale={0.65} petal="#FFFFFF" core="#FFD426" stroke="#5227CC" />
      <SuitEmblem suit="cups" x={90} y={70} scale={0.94} />
      <MagicFlower x={90} y={56} scale={0.65} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <SuitEmblem suit="cups" x={126} y={76} scale={0.94} />
      <MagicFlower x={126} y={62} scale={0.65} petal="#FFFFFF" core="#FFD426" stroke="#5227CC" />

      <SuitEmblem suit="cups" x={54} y={146} scale={0.98} />
      <MagicFlower x={54} y={132} scale={0.68} petal="#FFD426" core="#FFFFFF" stroke="#B45309" />
      <SuitEmblem suit="cups" x={90} y={154} scale={1.06} />
      <MagicFlower x={90} y={138} scale={0.72} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <SuitEmblem suit="cups" x={126} y={146} scale={0.98} />
      <MagicFlower x={126} y={132} scale={0.68} petal="#FFFFFF" core="#FFD426" stroke="#5227CC" />

      <Star4 cx={90} cy={34} r={5} fill="#FFD426" stroke="#B45309" />
      <SparkleField points={[[36, 54, 4], [144, 54, 4]]} />
    </g>
  );
}
