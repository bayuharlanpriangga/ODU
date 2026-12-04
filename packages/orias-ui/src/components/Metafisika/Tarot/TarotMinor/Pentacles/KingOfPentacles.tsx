import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** King of Pentacles — Citadel Monarch Surrounded by Golden Harvest Abundance */
export function KingOfPentacles() {
  return (
    <g>
      <CelestialRays cx={90} cy={88} inner={38} outer={64} count={14} colorA="#FFD426" colorB="#FF9E2C" width={1.9} opacity={0.6} />
      {/* Background Castle Towers */}
      <path d="M22 178 V116 L34 104 L46 116 V178 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.3" />
      <path d="M134 178 V116 L146 104 L158 116 V178 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.3" />
      <CourtBannerScene
        suit="pentacles"
        rank="king"
        cloakPrimary="#B45309"
        cloakSecondary="#34D399"
        cloakStroke="#7C2D12"
      />
      <Star4 cx={34} cy={92} r={5} fill="#FFD426" stroke="#9A3412" />
      <Star4 cx={146} cy={92} r={5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[44, 48, 5], [136, 48, 5]]} />
    </g>
  );
}
