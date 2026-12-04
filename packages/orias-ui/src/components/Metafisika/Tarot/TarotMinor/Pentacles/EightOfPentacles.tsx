import { Star4 } from '../../../shared';
import { SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Eight of Pentacles — Enchanted Artisan Bench Crafting Eight Starry Pentacles */
export function EightOfPentacles() {
  return (
    <g>
      {/* Distant Castle Skyline */}
      <path d="M22 140 L34 114 L46 140 M134 140 L146 110 L158 140" stroke="#7C5AF0" strokeWidth="1.2" fill="#EFEAFE" />

      {/* Workshop Pillar of 6 Finished Pentacles */}
      <line x1="126" y1="44" x2="126" y2="176" stroke="#B45309" strokeWidth="3.6" strokeLinecap="round" />
      <SuitEmblem suit="pentacles" x={126} y={54} scale={0.78} />
      <SuitEmblem suit="pentacles" x={126} y={82} scale={0.78} />
      <SuitEmblem suit="pentacles" x={126} y={110} scale={0.78} />
      <SuitEmblem suit="pentacles" x={126} y={138} scale={0.78} />
      <SuitEmblem suit="pentacles" x={126} y={166} scale={0.78} />

      {/* Artisan Crafting Table & 2 Active Pentacles */}
      <rect x="28" y="138" width="76" height="36" rx="6" fill="#FDE68A" stroke="#9A3412" strokeWidth="1.5" />
      <SuitEmblem suit="pentacles" x={46} y={164} scale={0.76} />
      <SuitEmblem suit="pentacles" x={82} y={164} scale={0.76} />

      {/* Artisan Hammer & Glowing 8th Pentacle Under Chisel */}
      <circle cx="64" cy="96" r="10" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.4" />
      <path d="M50 138 L56 108 H74 L80 138 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.4" />
      <SuitEmblem suit="pentacles" x={65} y={128} scale={0.86} />
      <Star4 cx={65} cy={112} r={5.5} fill="#FFD426" stroke="#B45309" />

      <SparkleField points={[[44, 68, 4.5], [96, 66, 4.5]]} />
    </g>
  );
}
