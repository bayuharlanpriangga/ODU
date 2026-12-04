import { MagicFlower, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Page of Pentacles — Curious Scholar Admiring a Luminous Pentacle in Meadow */
export function PageOfPentacles() {
  return (
    <g>
      <path d="M18 176 Q90 156 162 176 V204 H18 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.3" />
      <CourtBannerScene
        suit="pentacles"
        rank="page"
        cloakPrimary="#10B981"
        cloakSecondary="#FFE678"
        cloakStroke="#047857"
      />
      <MagicFlower x={36} y={176} scale={0.78} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <MagicFlower x={144} y={176} scale={0.78} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <SparkleField points={[[44, 54, 5], [136, 54, 5], [90, 32, 4.5]]} />
    </g>
  );
}
