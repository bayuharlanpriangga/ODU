import { Star4 } from '../../../shared';
import { SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Seven of Swords — Midnight Star-Tent Encampment & Cleared Seven Blades */
export function SevenOfSwords() {
  return (
    <g>
      {/* Distant Enchanted Camp Tents */}
      <path d="M24 146 L44 106 L64 146 Z" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.4" />
      <path d="M116 146 L136 106 L156 146 Z" fill="#CDEAFF" stroke="#0A549E" strokeWidth="1.4" />
      <path d="M44 106 L44 96 M136 106 L136 96" stroke="#FFD426" strokeWidth="2" />

      {/* Ground Path */}
      <path d="M18 164 Q90 150 162 164 V202 H18 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.2" />

      {/* 5 Gathered Fan Blades + 2 Planted Camp Guard Blades */}
      <SuitEmblem suit="swords" x={76} y={96} scale={0.92} rotate={-22} />
      <SuitEmblem suit="swords" x={84} y={90} scale={0.92} rotate={-10} />
      <SuitEmblem suit="swords" x={92} y={88} scale={0.92} />
      <SuitEmblem suit="swords" x={100} y={90} scale={0.92} rotate={10} />
      <SuitEmblem suit="swords" x={108} y={96} scale={0.92} rotate={22} />

      <SuitEmblem suit="swords" x={44} y={162} scale={0.84} />
      <SuitEmblem suit="swords" x={136} y={162} scale={0.84} />

      <Star4 cx={90} cy={46} r={5.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[36, 62, 4.5], [144, 62, 4.5]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
