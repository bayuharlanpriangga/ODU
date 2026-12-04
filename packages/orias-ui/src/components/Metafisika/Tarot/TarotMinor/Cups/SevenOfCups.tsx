import { Star4 } from '../../../shared';
import { BlazingFlame, MagicCloud, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Seven of Cups — Seven Mystical Dream-Vision Chalices Floating in Clouds */
export function SevenOfCups() {
  return (
    <g>
      <MagicCloud x={56} y={66} scale={0.82} />
      <MagicCloud x={124} y={66} scale={0.82} />
      <MagicCloud x={90} y={118} scale={0.95} />

      {/* Top Row of 4 Dream Chalices + Treasures */}
      <SuitEmblem suit="cups" x={40} y={64} scale={0.84} />
      <Star4 cx={40} cy={46} r={5} fill="#FFD426" stroke="#5227CC" />

      <SuitEmblem suit="cups" x={74} y={56} scale={0.84} />
      <circle cx={74} cy={38} r={5} fill="#93D2FF" stroke="#0A549E" strokeWidth="1.2" />

      <SuitEmblem suit="cups" x={106} y={56} scale={0.84} />
      <BlazingFlame x={106} y={40} scale={0.32} hue="arcane" />

      <SuitEmblem suit="cups" x={140} y={64} scale={0.84} />
      <path d="M134 48 L140 38 L146 48 Z" fill="#34D399" stroke="#047857" strokeWidth="1.1" />

      {/* Lower Row of 3 Dream Chalices */}
      <SuitEmblem suit="cups" x={54} y={118} scale={0.88} />
      <SuitEmblem suit="cups" x={90} y={114} scale={0.92} />
      <SuitEmblem suit="cups" x={126} y={118} scale={0.88} />

      {/* Dreamer Gazing Upward */}
      <circle cx="90" cy="158" r="10" fill="#2A175E" stroke="#7C5AF0" strokeWidth="1.3" />
      <path d="M74 188 L80 168 H100 L106 188 Z" fill="#3B1899" stroke="#7C5AF0" strokeWidth="1.3" />

      <SparkleField points={[[34, 150, 4.5], [146, 150, 4.5]]} color="#FFD426" stroke="#5227CC" />
    </g>
  );
}
