import { Star4 } from '../../../shared';
import {
  BlazingFlame,
  SparkleField,
  WaterRipples,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Eight of Wands — Eight Blazing Comet Wands Streaking Across a Radiant River Valley */
export function EightOfWands() {
  return (
    <g>
      {/* Rolling Green Hills & Winding River */}
      <path d="M18 164 Q64 148 112 162 Q138 168 162 158 V202 H18 Z" fill="#A7F3D0" fillOpacity="0.65" />
      <WaterRipples y={178} color="#49A6F2" highlight="#FFFFFF" />

      {/* Speed Streaks Behind Diagonal Comet Wands */}
      {Array.from({ length: 8 }).map((_, i) => {
        const y = 44 + i * 14;
        return (
          <g key={i}>
            <line
              x1="34"
              y1={y}
              x2="122"
              y2={y + 24}
              stroke="#FFD426"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <SuitEmblem suit="wands" x={84 + (i % 2) * 14} y={y + 10} scale={0.78} rotate={110} />
          </g>
        );
      })}

      <BlazingFlame x={138} y={76} scale={0.65} rotate={56} hue="fire" />
      <BlazingFlame x={134} y={130} scale={0.55} rotate={56} hue="solar" />
      <Star4 cx={40} cy={42} r={5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[44, 146, 4], [142, 46, 4.5]]} color="#FF7A2F" stroke="#9A3412" />
    </g>
  );
}
