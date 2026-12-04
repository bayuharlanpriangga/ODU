import { Star4 } from '../../../shared';
import { CelestialRays, MagicCloud, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Queen of Swords — Clear-Sighted Sovereign Upon Silver Cloud Throne */
export function QueenOfSwords() {
  return (
    <g>
      <CelestialRays cx={90} cy={88} inner={34} outer={60} count={12} colorA="#93D2FF" colorB="#FFD426" width={1.6} opacity={0.58} />
      <MagicCloud x={38} y={142} scale={0.68} />
      <MagicCloud x={142} y={142} scale={0.68} />
      <CourtBannerScene
        suit="swords"
        rank="queen"
        cloakPrimary="#49A6F2"
        cloakSecondary="#FFFFFF"
        cloakStroke="#0A549E"
      />
      <Star4 cx={44} cy={52} r={5} fill="#93D2FF" stroke="#0A549E" />
      <Star4 cx={136} cy={52} r={5} fill="#FFD426" stroke="#0A549E" />
      <SparkleField points={[[90, 28, 5]]} color="#FFFFFF" stroke="#0A549E" />
    </g>
  );
}
