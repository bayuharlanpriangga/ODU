import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField, WaterRipples } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** King of Cups — Serene Ocean Monarch Mastering Rolling Tides */
export function KingOfCups() {
  return (
    <g>
      <CelestialRays cx={90} cy={88} inner={38} outer={64} count={14} colorA="#49A6F2" colorB="#FFD426" width={1.8} opacity={0.6} />
      <WaterRipples y={174} color="#0A549E" highlight="#93D2FF" />
      <WaterRipples y={186} color="#49A6F2" highlight="#FFFFFF" />
      <CourtBannerScene
        suit="cups"
        rank="king"
        cloakPrimary="#3B1899"
        cloakSecondary="#49A6F2"
        cloakStroke="#1E0B4B"
      />
      <Star4 cx={36} cy={128} r={5} fill="#FFD426" stroke="#3B1899" />
      <Star4 cx={144} cy={128} r={5} fill="#93D2FF" stroke="#0A549E" />
      <SparkleField points={[[44, 46, 5], [136, 46, 5]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
