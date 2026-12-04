import { Star4 } from '../../../shared';
import { MagicCloud, SparkleField, WaterRipples } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Five of Swords — Windy Coastal Cliff & Five Clashing Sky Blades */
export function FiveOfSwords() {
  return (
    <g>
      <MagicCloud x={48} y={48} scale={0.62} />
      <MagicCloud x={132} y={54} scale={0.68} />
      <WaterRipples y={178} color="#0A549E" highlight="#93D2FF" />
      <path d="M20 174 L68 144 L126 168 L160 176 V200 H20 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.3" />

      {/* Five Swept Dynamic Blades */}
      <SuitEmblem suit="swords" x={90} y={84} scale={1.15} />
      <SuitEmblem suit="swords" x={58} y={98} scale={1.05} rotate={-16} />
      <SuitEmblem suit="swords" x={122} y={98} scale={1.05} rotate={16} />
      <SuitEmblem suit="swords" x={52} y={152} scale={0.92} rotate={78} />
      <SuitEmblem suit="swords" x={128} y={152} scale={0.92} rotate={-78} />

      <Star4 cx={90} cy={46} r={5} fill="#93D2FF" stroke="#0A549E" />
      <SparkleField points={[[34, 118, 4], [146, 118, 4]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
