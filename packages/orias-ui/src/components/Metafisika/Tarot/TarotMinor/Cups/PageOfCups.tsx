import { Star4 } from '../../../shared';
import { SparkleField, WaterRipples } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Page of Cups — Whimsical Dreamer Discovering a Magic Star-Fish in a Chalice */
export function PageOfCups() {
  return (
    <g>
      <WaterRipples y={178} color="#49A6F2" highlight="#93D2FF" />
      <CourtBannerScene
        suit="cups"
        rank="page"
        cloakPrimary="#7C5AF0"
        cloakSecondary="#93D2FF"
        cloakStroke="#3B1899"
      />
      {/* Playful Magic Fish Leaping Above Rim */}
      <path d="M112 132 Q128 118 138 128 Q128 138 112 132 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.2" />
      <Star4 cx={136} cy={118} r={4.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[40, 56, 4.5], [140, 56, 4.5]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
