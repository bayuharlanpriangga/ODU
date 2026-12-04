import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Six of Pentacles — Golden Scales of Generosity & Six Falling Coins */
export function SixOfPentacles() {
  return (
    <g>
      <CelestialRays cx={90} cy={72} inner={18} outer={44} count={12} colorA="#FFD426" colorB="#34D399" width={1.6} opacity={0.55} />

      {/* Generous Benefactor Silhouette With Balanced Golden Scales */}
      <path d="M68 168 L74 88 H106 L112 168 Z" fill="#D93829" stroke="#7C2D12" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="90" cy="72" r="10.5" fill="#FFF7EB" stroke="#7C2D12" strokeWidth="1.4" />
      <path d="M77 67 Q90 56 103 67" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" fill="none" />

      {/* Balanced Scales Held High */}
      <line x1="48" y1="92" x2="132" y2="92" stroke="#FFD426" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 116 H62 C60 124 42 124 40 116 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />
      <line x1="51" y1="92" x2="43" y2="116" stroke="#B45309" strokeWidth="1.2" />
      <line x1="51" y1="92" x2="59" y2="116" stroke="#B45309" strokeWidth="1.2" />

      <path d="M118 116 H140 C138 124 120 124 118 116 Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.3" />
      <line x1="129" y1="92" x2="121" y2="116" stroke="#B45309" strokeWidth="1.2" />
      <line x1="129" y1="92" x2="137" y2="116" stroke="#B45309" strokeWidth="1.2" />

      {/* 6 Generous Pentacles Arched Above & Sharing Below */}
      <SuitEmblem suit="pentacles" x={50} y={54} scale={0.86} />
      <SuitEmblem suit="pentacles" x={90} y={42} scale={0.86} />
      <SuitEmblem suit="pentacles" x={130} y={54} scale={0.86} />
      <SuitEmblem suit="pentacles" x={44} y={144} scale={0.9} />
      <SuitEmblem suit="pentacles" x={136} y={144} scale={0.9} />
      <SuitEmblem suit="pentacles" x={90} y={136} scale={0.9} />

      <path d="M24 178 Q90 166 156 178 V200 H24 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.2" />
      <Star4 cx={90} cy={182} r={5} fill="#FFD426" stroke="#047857" />
      <SparkleField points={[[34, 88, 4], [146, 88, 4]]} />
    </g>
  );
}
