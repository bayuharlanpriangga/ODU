import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Four of Swords — Peaceful Crystal Sanctuary & Resting Knight */
export function FourOfSwords() {
  return (
    <g>
      <CelestialRays cx={90} cy={60} inner={12} outer={30} count={10} colorA="#FFD426" colorB="#93D2FF" width={1.5} opacity={0.55} />

      {/* Warm Stained-Glass Sanctuary Window */}
      <path d="M56 96 V64 C56 46 70 34 90 34 C110 34 124 46 124 64 V96 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.5" />
      <circle cx="90" cy="62" r="14" fill="#FFD426" fillOpacity="0.6" stroke="#B45309" strokeWidth="1.2" />

      {/* Three Wall-Mounted Swords Resting Above */}
      <SuitEmblem suit="swords" x={58} y={104} scale={0.95} inverted />
      <SuitEmblem suit="swords" x={90} y={104} scale={0.95} inverted />
      <SuitEmblem suit="swords" x={122} y={104} scale={0.95} inverted />

      {/* Peaceful Resting Pedestal & Fourth Sword Beneath */}
      <rect x="34" y="138" width="112" height="32" rx="8" fill="#E5F4FF" stroke="#0A549E" strokeWidth="1.5" />
      <path d="M54 138 Q90 122 126 138" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.4" />
      <circle cx="56" cy="128" r="8" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.3" />
      <SuitEmblem suit="swords" x={90} y={156} scale={1.15} rotate={90} />

      <Star4 cx={90} cy={62} r={5.5} fill="#FFFFFF" stroke="#5227CC" />
      <SparkleField points={[[34, 68, 4.5], [146, 68, 4.5]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
