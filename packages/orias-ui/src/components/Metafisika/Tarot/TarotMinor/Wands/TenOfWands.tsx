import { Star4 } from '../../../shared';
import { BlazingFlame, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ten of Wands — Ten Blazing Wands Carried Toward a Sunlit Distant Town */
export function TenOfWands() {
  return (
    <g>
      {/* Distant Town Skyline & Golden Path */}
      <path d="M18 164 Q90 152 162 164 V202 H18 Z" fill="#FDE68A" fillOpacity="0.65" />
      <path d="M116 154 V134 H126 V142 H134 V128 L142 138 V154 Z" fill="#EA580C" fillOpacity="0.38" stroke="#9A3412" strokeWidth="1.1" />
      <path d="M40 202 Q74 172 134 156" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.4" fill="none" />

      {/* Ten Bundled Wands Tied With a Glowing Ribbon */}
      {[-28, -21, -14, -7, 0, 7, 14, 21, 28].map((dx, i) => (
        <SuitEmblem
          key={i}
          suit="wands"
          x={84 + dx * 0.62}
          y={110 - Math.abs(dx) * 0.25}
          scale={0.86}
          rotate={-18 + dx * 0.45}
        />
      ))}
      <SuitEmblem suit="wands" x={88} y={96} scale={1.1} rotate={-14} />

      {/* Golden Binding Cord & Effort Flame */}
      <ellipse cx="86" cy="116" rx="26" ry="7" fill="none" stroke="#9A3412" strokeWidth="2.6" transform="rotate(-14 86 116)" />
      <BlazingFlame x={112} y={56} scale={0.62} hue="solar" />

      <Star4 cx={136} cy={52} r={5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[42, 64, 4], [48, 142, 4], [132, 114, 4]]} color="#FF7A2F" stroke="#9A3412" />
    </g>
  );
}
