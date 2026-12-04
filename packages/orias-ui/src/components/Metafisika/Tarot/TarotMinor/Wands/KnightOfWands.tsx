import { Star4 } from '../../../shared';
import { BlazingFlame, CelestialRays, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Knight of Wands — Daring Fire Charger Racing Through Comet Embers */
export function KnightOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={86} inner={34} outer={60} count={12} colorA="#FF7A2F" colorB="#FFD426" width={1.8} opacity={0.62} />
      {/* Dynamic Speed Trails */}
      <path d="M22 152 Q56 144 82 152" stroke="#FF7A2F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M26 168 Q62 160 92 168" stroke="#FFD426" strokeWidth="2" strokeLinecap="round" fill="none" />

      <CourtBannerScene
        suit="wands"
        rank="knight"
        cloakPrimary="#DC2626"
        cloakSecondary="#FF9E2C"
        cloakStroke="#7F1D1D"
      />

      <BlazingFlame x={38} y={96} scale={0.74} rotate={-14} hue="fire" />
      <BlazingFlame x={142} y={96} scale={0.74} rotate={14} hue="solar" />
      <Star4 cx={90} cy={38} r={5.5} fill="#FFD426" stroke="#7F1D1D" />
      <SparkleField points={[[42, 48, 4.5], [138, 48, 4.5]]} color="#FF7A2F" stroke="#7F1D1D" />
    </g>
  );
}
