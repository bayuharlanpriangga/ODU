import { Star4 } from '../../../shared';
import { SparkleField, WaterRipples } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Eight of Swords — Glowing Crystal Ring of Eight Surrounding Blades */
export function EightOfSwords() {
  return (
    <g>
      <WaterRipples y={178} color="#49A6F2" highlight="#93D2FF" />
      <circle cx="90" cy="112" r="46" stroke="#93D2FF" strokeWidth="1.4" strokeDasharray="4 4" fill="none" />

      {/* Center Figure Stepping Beyond Loose Ribbons */}
      <path d="M78 150 L82 104 H98 L102 150 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.4" />
      <circle cx="90" cy="90" r="8.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.3" />
      <rect x="81" y="87" width="18" height="4.5" rx="2" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1" />

      {/* 8 Guarding Swords Forming Crystal Fence */}
      <SuitEmblem suit="swords" x={40} y={120} scale={0.85} rotate={-8} />
      <SuitEmblem suit="swords" x={52} y={88} scale={0.85} rotate={-4} />
      <SuitEmblem suit="swords" x={66} y={66} scale={0.8} />
      <SuitEmblem suit="swords" x={114} y={66} scale={0.8} />
      <SuitEmblem suit="swords" x={128} y={88} scale={0.85} rotate={4} />
      <SuitEmblem suit="swords" x={140} y={120} scale={0.85} rotate={8} />
      <SuitEmblem suit="swords" x={56} y={154} scale={0.82} rotate={-14} />
      <SuitEmblem suit="swords" x={124} y={154} scale={0.82} rotate={14} />

      <Star4 cx={90} cy={46} r={5.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[34, 52, 4], [146, 52, 4]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
