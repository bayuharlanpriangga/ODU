import { Star4 } from '../../../shared';
import { SparkleField, WaterRipples } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Eight of Cups — Moonlit Mountain Pilgrimage Beyond Eight Stacked Chalices */
export function EightOfCups() {
  return (
    <g>
      {/* Twin Peaks & Eclipsed Golden Moon */}
      <path d="M18 148 L56 96 L94 148 L128 84 L162 148 Z" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.4" />
      <circle cx="122" cy="54" r="14" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />
      <path d="M127 42 C117 44 114 54 118 62 C122 66 128 66 132 62 C126 70 114 68 110 58 C108 48 116 38 127 42 Z" fill="#FFFFFF" fillOpacity="0.65" />

      <WaterRipples y={182} color="#49A6F2" highlight="#93D2FF" />

      {/* Stacked Eight Chalices Left Behind */}
      <SuitEmblem suit="cups" x={42} y={162} scale={0.78} />
      <SuitEmblem suit="cups" x={66} y={162} scale={0.78} />
      <SuitEmblem suit="cups" x={90} y={162} scale={0.78} />
      <SuitEmblem suit="cups" x={114} y={162} scale={0.78} />
      <SuitEmblem suit="cups" x={138} y={162} scale={0.78} />

      <SuitEmblem suit="cups" x={54} y={128} scale={0.78} />
      <SuitEmblem suit="cups" x={78} y={128} scale={0.78} />
      <SuitEmblem suit="cups" x={102} y={128} scale={0.78} />

      {/* Climbing Pilgrim Star */}
      <Star4 cx={136} cy={92} r={6} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[40, 52, 4.5], [78, 44, 4]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
