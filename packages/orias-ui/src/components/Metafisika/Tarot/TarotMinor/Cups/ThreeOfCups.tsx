import { Star4 } from '../../../shared';
import { CelestialRays, MagicFlower, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Three of Cups — Joyful Harvest Celebration & Three Toasting Chalices */
export function ThreeOfCups() {
  return (
    <g>
      <CelestialRays cx={90} cy={92} inner={24} outer={52} count={12} colorA="#FFD426" colorB="#FB7185" width={1.8} opacity={0.58} />

      {/* Harvest Fruit Meadow */}
      <path d="M18 164 Q90 146 162 164 V202 H18 Z" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.2" />
      <MagicFlower x={42} y={168} scale={0.78} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <MagicFlower x={90} y={178} scale={0.84} petal="#FFFFFF" core="#FFD426" stroke="#5227CC" />
      <MagicFlower x={138} y={168} scale={0.78} petal="#FFD426" core="#FF5A1F" stroke="#9A3412" />

      {/* Festive Ribbons & Three Raised Toasting Chalices */}
      <path d="M48 92 Q90 66 132 92" stroke="#FFD426" strokeWidth="2.8" strokeDasharray="5 4" fill="none" />
      <SuitEmblem suit="cups" x={54} y={116} scale={1.25} rotate={12} />
      <SuitEmblem suit="cups" x={90} y={88} scale={1.3} />
      <SuitEmblem suit="cups" x={126} y={116} scale={1.25} rotate={-12} />

      <Star4 cx={90} cy={48} r={6} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[44, 62, 5], [136, 62, 5]]} color="#FB7185" stroke="#5227CC" />
    </g>
  );
}
