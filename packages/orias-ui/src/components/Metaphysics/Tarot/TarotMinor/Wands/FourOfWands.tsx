import { Star4 } from '../../../shared';
import {
  BlazingFlame,
  MagicFlower,
  SparkleField,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Four of Wands — Festive Floral Canopy Pavilion & Homecoming Joy */
export function FourOfWands() {
  return (
    <g>
      {/* Sunlit Meadow & Distant Courtyard */}
      <path d="M18 164 Q90 152 162 164 V202 H18 Z" fill="#A7F3D0" fillOpacity="0.6" />
      <path d="M68 164 L82 142 L98 142 L112 164 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.1" />

      {/* Festive Garland Arch Connecting the Four Wands */}
      <path d="M36 66 Q63 86 90 70 Q117 86 144 66" stroke="#047857" strokeWidth="4.2" fill="none" strokeLinecap="round" />
      <path d="M48 76 Q90 96 132 76" stroke="#FB7185" strokeWidth="2.4" fill="none" strokeDasharray="4 3" />

      {/* Four Pillar Wands of Celebration */}
      <SuitEmblem suit="wands" x={40} y={120} scale={1.1} />
      <SuitEmblem suit="wands" x={72} y={112} scale={1.15} />
      <SuitEmblem suit="wands" x={108} y={112} scale={1.15} />
      <SuitEmblem suit="wands" x={140} y={120} scale={1.1} />

      {/* Blooming Wreath Flowers & Torch Sparks */}
      <MagicFlower x={60} y={76} scale={0.78} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <MagicFlower x={90} y={70} scale={0.9} petal="#FFFFFF" core="#FFD426" stroke="#5227CC" />
      <MagicFlower x={120} y={76} scale={0.78} petal="#FDE047" core="#FF5A1F" stroke="#9A3412" />

      <BlazingFlame x={40} y={84} scale={0.45} hue="solar" />
      <BlazingFlame x={140} y={84} scale={0.45} hue="solar" />
      <Star4 cx={90} cy={42} r={6} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[44, 48, 4], [136, 48, 4], [90, 154, 4.5]]} color="#FF7A2F" stroke="#9A3412" />
    </g>
  );
}
