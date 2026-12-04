import { Star4 } from '../../../shared';
import { CelestialRays, MagicCloud, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** King of Swords — Wise Thunder-Sky Sovereign of Clarity & Justice */
export function KingOfSwords() {
  return (
    <g>
      <CelestialRays cx={90} cy={88} inner={38} outer={64} count={16} colorA="#49A6F2" colorB="#FFD426" width={1.8} opacity={0.65} />
      <MagicCloud x={36} y={76} scale={0.62} />
      <MagicCloud x={144} y={76} scale={0.62} />
      <CourtBannerScene
        suit="swords"
        rank="king"
        cloakPrimary="#1E40AF"
        cloakSecondary="#93D2FF"
        cloakStroke="#1E3A8A"
      />
      <Star4 cx={36} cy={140} r={5} fill="#93D2FF" stroke="#0A549E" />
      <Star4 cx={144} cy={140} r={5} fill="#93D2FF" stroke="#0A549E" />
      <SparkleField points={[[44, 46, 5], [136, 46, 5]]} color="#FFD426" stroke="#0A549E" />
    </g>
  );
}
