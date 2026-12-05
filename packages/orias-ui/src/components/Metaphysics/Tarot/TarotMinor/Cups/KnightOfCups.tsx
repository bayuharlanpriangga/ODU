import { Star4 } from '../../../shared';
import { MagicCloud, SparkleField, WaterRipples } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Knight of Cups — Romantic Winged Messenger Crossing Enchanted Streams */
export function KnightOfCups() {
  return (
    <g>
      <MagicCloud x={38} y={64} scale={0.58} />
      <MagicCloud x={142} y={64} scale={0.58} />
      <WaterRipples y={178} color="#49A6F2" highlight="#FFFFFF" />
      <CourtBannerScene
        suit="cups"
        rank="knight"
        cloakPrimary="#5227CC"
        cloakSecondary="#93D2FF"
        cloakStroke="#3B1899"
      />
      <Star4 cx={38} cy={132} r={5} fill="#93D2FF" stroke="#0A549E" />
      <Star4 cx={142} cy={132} r={5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[90, 28, 5]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
