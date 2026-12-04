import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ten of Pentacles — Grand Family Legacy Crest & Tree of Life Arrangement */
export function TenOfPentacles() {
  return (
    <g>
      <CelestialRays cx={90} cy={104} inner={34} outer={64} count={12} colorA="#FFD426" colorB="#10B981" width={1.6} opacity={0.5} />

      {/* Grand Golden Estate Archway */}
      <path d="M24 192 V94 C24 48 52 30 90 30 C128 30 156 48 156 94 V192" stroke="#D97706" strokeWidth="2.4" fill="none" />
      <rect x="20" y="182" width="140" height="14" rx="5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.4" />

      {/* Ten Pentacles in Sacred Tree-of-Life Constellation */}
      <SuitEmblem suit="pentacles" x={90} y={48} scale={0.74} />
      <SuitEmblem suit="pentacles" x={64} y={68} scale={0.74} />
      <SuitEmblem suit="pentacles" x={116} y={68} scale={0.74} />
      <SuitEmblem suit="pentacles" x={64} y={98} scale={0.74} />
      <SuitEmblem suit="pentacles" x={116} y={98} scale={0.74} />
      <SuitEmblem suit="pentacles" x={90} y={114} scale={0.76} />
      <SuitEmblem suit="pentacles" x={64} y={134} scale={0.74} />
      <SuitEmblem suit="pentacles" x={116} y={134} scale={0.74} />
      <SuitEmblem suit="pentacles" x={90} y={154} scale={0.74} />
      <SuitEmblem suit="pentacles" x={90} y={178} scale={0.78} />

      <Star4 cx={40} cy={54} r={5} fill="#FFD426" stroke="#B45309" />
      <Star4 cx={140} cy={54} r={5} fill="#FFD426" stroke="#B45309" />
      <SparkleField points={[[38, 152, 4.5], [142, 152, 4.5]]} />
    </g>
  );
}
