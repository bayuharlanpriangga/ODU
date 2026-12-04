import { Star4 } from '../../../shared';
import { BlazingFlame, CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Two of Wands — Glowing Horizon Globe Between Twin Battlement Torches */
export function TwoOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={92} inner={24} outer={52} count={12} colorA="#FFD426" colorB="#FF7A2F" width={1.7} opacity={0.65} />

      {/* Coastal Cliffs & Castle Battlement Parapet */}
      <path d="M18 168 Q90 156 162 168 V202 H18 Z" fill="#FED7AA" fillOpacity="0.6" />
      <path d="M26 172 H154 V202 H26 Z" fill="#F59E0B" fillOpacity="0.25" stroke="#9A3412" strokeWidth="1.3" />
      <path d="M26 172 H46 V162 H64 V172 H116 V162 H134 V172 H154" fill="#FDE68A" stroke="#9A3412" strokeWidth="1.3" strokeLinejoin="round" />

      {/* Twin Torch Wands Flanking the World Globe */}
      <SuitEmblem suit="wands" x={48} y={114} scale={1.4} />
      <SuitEmblem suit="wands" x={132} y={114} scale={1.4} />

      {/* Radiant Celestial World Orb */}
      <circle cx="90" cy="96" r="24" fill="#49A6F2" stroke="#3B1899" strokeWidth="1.6" />
      <path d="M74 88 Q86 80 96 86 Q104 92 98 102 Q88 106 78 98 Z" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
      <path d="M98 104 Q106 100 110 108 Q104 116 94 114 Z" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
      <ellipse cx="90" cy="96" rx="24" ry="8" fill="none" stroke="#FFD426" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="82" cy="84" r="4" fill="#FFFFFF" fillOpacity="0.65" />

      <BlazingFlame x={48} y={76} scale={0.55} hue="fire" />
      <BlazingFlame x={132} y={76} scale={0.55} hue="fire" />
      <Star4 cx={90} cy={56} r={5.5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[38, 56, 4], [142, 56, 4], [90, 144, 4]]} color="#FF7A2F" stroke="#9A3412" />
    </g>
  );
}
