import { Star4 } from '../../../shared';
import { BlazingFlame, CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Seven of Wands — High Summit Defender Standing Brave Above Six Rising Staffs */
export function SevenOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={74} inner={20} outer={46} count={10} colorA="#FFD426" colorB="#FF7A2F" width={1.7} opacity={0.7} />

      {/* High Rocky Summit Overlooking Six Challengers */}
      <path d="M18 168 L52 120 L108 122 L126 144 L162 162 V202 H18 Z" fill="#FDE68A" stroke="#9A3412" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Heroic Summit Wand Raised High */}
      <SuitEmblem suit="wands" x={90} y={76} scale={1.45} rotate={-14} />
      <BlazingFlame x={82} y={42} scale={0.68} hue="fire" />

      {/* Six Challenging Wands Rising From Below */}
      <SuitEmblem suit="wands" x={36} y={160} scale={0.86} rotate={18} />
      <SuitEmblem suit="wands" x={58} y={166} scale={0.86} rotate={12} />
      <SuitEmblem suit="wands" x={78} y={170} scale={0.86} rotate={6} />
      <SuitEmblem suit="wands" x={102} y={170} scale={0.86} rotate={-6} />
      <SuitEmblem suit="wands" x={122} y={166} scale={0.86} rotate={-12} />
      <SuitEmblem suit="wands" x={144} y={160} scale={0.86} rotate={-18} />

      <Star4 cx={42} cy={62} r={4.8} fill="#FFD426" stroke="#9A3412" />
      <Star4 cx={138} cy={62} r={4.8} fill="#FF7A2F" stroke="#9A3412" />
      <SparkleField points={[[58, 94, 4], [122, 94, 4]]} color="#FFD426" stroke="#9A3412" />
    </g>
  );
}
