import { Star4 } from '../../../shared';
import { BlazingFlame, CelestialRays, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** King of Wands — Visionary Fire Monarch Crowned by Eternal Solar Flame */
export function KingOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={86} inner={38} outer={66} count={16} colorA="#FF7A2F" colorB="#FFD426" width={2} opacity={0.68} />

      <CourtBannerScene
        suit="wands"
        rank="king"
        cloakPrimary="#9A3412"
        cloakSecondary="#FF7A2F"
        cloakStroke="#451A03"
      />

      <BlazingFlame x={36} y={118} scale={0.78} rotate={-10} hue="fire" />
      <BlazingFlame x={144} y={118} scale={0.78} rotate={10} hue="fire" />
      <Star4 cx={38} cy={52} r={5.5} fill="#FFD426" stroke="#7C2D12" />
      <Star4 cx={142} cy={52} r={5.5} fill="#FF7A2F" stroke="#7C2D12" />
      <SparkleField points={[[58, 38, 4.5], [122, 38, 4.5]]} color="#FFD426" stroke="#7C2D12" />
    </g>
  );
}
