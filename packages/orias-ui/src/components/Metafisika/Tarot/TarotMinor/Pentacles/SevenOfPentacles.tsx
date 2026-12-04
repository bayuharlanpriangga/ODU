import { Star4 } from '../../../shared';
import { SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Seven of Pentacles — Flourishing Star-Vine Shrub Bearing Seven Golden Fruits */
export function SevenOfPentacles() {
  return (
    <g>
      <path d="M18 172 Q90 156 162 172 V202 H18 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.3" />

      {/* Lush Star-Garden Shrub */}
      <path d="M76 168 C48 160 36 120 56 90 C68 62 110 60 124 88 C144 114 134 156 102 168 Z" fill="#A7F3D0" stroke="#047857" strokeWidth="1.7" />
      <path d="M88 172 V94 M88 134 Q68 118 62 102 M88 118 Q108 106 116 92" stroke="#047857" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* 7 Shining Harvest Pentacles */}
      <SuitEmblem suit="pentacles" x={90} y={66} scale={0.84} />
      <SuitEmblem suit="pentacles" x={62} y={90} scale={0.84} />
      <SuitEmblem suit="pentacles" x={118} y={90} scale={0.84} />
      <SuitEmblem suit="pentacles" x={56} y={126} scale={0.84} />
      <SuitEmblem suit="pentacles" x={90} y={114} scale={0.84} />
      <SuitEmblem suit="pentacles" x={122} y={126} scale={0.84} />
      <SuitEmblem suit="pentacles" x={90} y={156} scale={0.88} />

      {/* Patient Gardener Resting on Hoe */}
      <line x1="36" y1="184" x2="48" y2="116" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M40 116 H56" stroke="#475569" strokeWidth="3.4" strokeLinecap="round" />
      <Star4 cx={140} cy={56} r={5.5} fill="#FFD426" stroke="#B45309" />
      <SparkleField points={[[44, 52, 4.5], [142, 146, 4]]} />
    </g>
  );
}
