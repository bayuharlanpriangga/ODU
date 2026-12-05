import { Star4 } from '../../../shared';
import { SparkleField, WaterRipples } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Five of Cups — Spilled Crimson Elixirs & Two Standing Hopeful Chalices */
export function FiveOfCups() {
  return (
    <g>
      {/* Distant Castle & Arched Stone Bridge Across River */}
      <path d="M126 118 V86 L138 74 L150 86 V118 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.3" />
      <path d="M84 134 Q112 114 140 134" stroke="#5227CC" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <WaterRipples y={148} color="#49A6F2" highlight="#93D2FF" />

      {/* Three Tilted Spilled Cups */}
      <SuitEmblem suit="cups" x={44} y={162} scale={0.95} rotate={-72} />
      <SuitEmblem suit="cups" x={76} y={166} scale={0.95} rotate={68} />
      <SuitEmblem suit="cups" x={106} y={164} scale={0.95} rotate={-64} />

      {/* Two Upright Glowing Chalices Still Standing */}
      <SuitEmblem suit="cups" x={58} y={96} scale={1.12} />
      <SuitEmblem suit="cups" x={92} y={96} scale={1.12} />

      <Star4 cx={75} cy={62} r={5.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[138, 60, 4.5], [38, 86, 4]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
