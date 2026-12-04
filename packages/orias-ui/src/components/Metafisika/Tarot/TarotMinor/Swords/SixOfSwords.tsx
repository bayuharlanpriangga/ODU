import { Star4 } from '../../../shared';
import { SparkleField, WaterRipples, useTarotUid } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Six of Swords — Starlight Ferryboat Gliding Toward Calm Distant Shores */
export function SixOfSwords() {
  const uid = useTarotUid('sword-6');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-boat`} x1="38" y1="138" x2="142" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="100%" stopColor="#3B1899" />
        </linearGradient>
      </defs>

      {/* Calm Distant Golden Horizon */}
      <path d="M18 134 Q90 116 162 134 V202 H18 Z" fill="#CDEAFF" stroke="#49A6F2" strokeWidth="1.2" />
      <WaterRipples y={148} color="#49A6F2" highlight="#FFFFFF" />
      <WaterRipples y={178} color="#0A549E" highlight="#93D2FF" />

      {/* Guiding Star Above Calm Crossing */}
      <Star4 cx={90} cy={42} r={6.5} fill="#FFD426" stroke="#B45309" />

      {/* Crescent Ferryboat Carrying Six Standing Blades */}
      <path d="M36 144 H144 L126 168 H54 Z" fill={`url(#${uid}-boat)`} stroke="#FFD426" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="134" y1="106" x2="150" y2="178" stroke="#FFD426" strokeWidth="2.8" strokeLinecap="round" />

      {/* 6 Upright Swords Sailing Smoothly */}
      <SuitEmblem suit="swords" x={54} y={108} scale={0.86} />
      <SuitEmblem suit="swords" x={68} y={100} scale={0.86} />
      <SuitEmblem suit="swords" x={82} y={108} scale={0.86} />
      <SuitEmblem suit="swords" x={96} y={100} scale={0.86} />
      <SuitEmblem suit="swords" x={110} y={108} scale={0.86} />
      <SuitEmblem suit="swords" x={124} y={100} scale={0.86} />

      <SparkleField points={[[44, 62, 4.5], [136, 62, 4.5]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
