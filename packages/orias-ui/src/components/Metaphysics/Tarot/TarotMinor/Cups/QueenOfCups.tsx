import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField, WaterRipples } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Queen of Cups — Compassionate Pearl-Shell Sovereign by Calm Seas */
export function QueenOfCups() {
  return (
    <g>
      <CelestialRays cx={90} cy={92} inner={34} outer={58} count={12} colorA="#93D2FF" colorB="#FB7185" width={1.6} opacity={0.5} />
      {/* Pearl Seashell Throne Rim */}
      <path d="M36 168 Q30 120 52 98 M144 168 Q150 120 128 98" stroke="#93D2FF" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <WaterRipples y={178} color="#49A6F2" highlight="#FFFFFF" />
      <CourtBannerScene
        suit="cups"
        rank="queen"
        cloakPrimary="#49A6F2"
        cloakSecondary="#FCE7F3"
        cloakStroke="#3B1899"
      />
      <Star4 cx={38} cy={138} r={5} fill="#FB7185" stroke="#9F1239" />
      <Star4 cx={142} cy={138} r={5} fill="#FFFFFF" stroke="#5227CC" />
      <SparkleField points={[[44, 52, 4.5], [136, 52, 4.5]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
