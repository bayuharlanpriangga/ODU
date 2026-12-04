import { Star4 } from '../../../shared';
import { MagicFlower, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Nine of Pentacles — Sunlit Vineyard Sanctuary, Golden Falcon & Nine Coins */
export function NineOfPentacles() {
  return (
    <g>
      <path d="M18 164 Q90 144 162 164 V202 H18 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.3" />
      {/* Sunlit Manor Silhouette */}
      <path d="M24 148 V116 L38 102 L52 116 V148 Z" fill="#FFF7EB" stroke="#D97706" strokeWidth="1.3" />

      {/* Lush Vineyard Arches With Nine Golden Pentacles */}
      <SuitEmblem suit="pentacles" x={44} y={88} scale={0.76} />
      <SuitEmblem suit="pentacles" x={44} y={118} scale={0.76} />
      <SuitEmblem suit="pentacles" x={44} y={148} scale={0.76} />

      <SuitEmblem suit="pentacles" x={136} y={76} scale={0.76} />
      <SuitEmblem suit="pentacles" x={136} y={104} scale={0.76} />
      <SuitEmblem suit="pentacles" x={136} y={132} scale={0.76} />
      <SuitEmblem suit="pentacles" x={136} y={160} scale={0.76} />
      <SuitEmblem suit="pentacles" x={114} y={168} scale={0.76} />
      <SuitEmblem suit="pentacles" x={66} y={168} scale={0.76} />

      {/* Sovereign Lady in Golden Gown + Hooded Falcon */}
      <path d="M72 166 L79 102 H101 L108 166 Z" fill="#FFD426" stroke="#9A3412" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="90" cy="86" r="9.5" fill="#FFF7EB" stroke="#9A3412" strokeWidth="1.4" />
      {/* Golden Falcon Perched on Left Hand */}
      <path d="M68 104 L62 94 L72 96 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.2" />
      <Star4 cx={65} cy={90} r={4.5} fill="#FFD426" stroke="#9A3412" />

      <MagicFlower x={44} y={184} scale={0.78} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <MagicFlower x={136} y={184} scale={0.78} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <SparkleField points={[[90, 48, 5.5], [122, 52, 4.5]]} />
    </g>
  );
}
