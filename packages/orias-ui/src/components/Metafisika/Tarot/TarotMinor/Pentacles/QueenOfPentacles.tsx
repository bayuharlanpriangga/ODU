import { CelestialRays, MagicFlower, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Queen of Pentacles — Nurturing Blossom Throne Queen of Abundance */
export function QueenOfPentacles() {
  return (
    <g>
      <CelestialRays cx={90} cy={92} inner={34} outer={60} count={12} colorA="#FFD426" colorB="#34D399" width={1.6} opacity={0.5} />
      <path d="M18 176 Q90 154 162 176 V204 H18 Z" fill="#A7F3D0" stroke="#047857" strokeWidth="1.3" />
      <CourtBannerScene
        suit="pentacles"
        rank="queen"
        cloakPrimary="#059669"
        cloakSecondary="#FFE678"
        cloakStroke="#065F46"
      />
      <MagicFlower x={36} y={144} scale={0.85} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <MagicFlower x={144} y={144} scale={0.85} petal="#FFFFFF" core="#FFD426" stroke="#047857" />
      <SparkleField points={[[40, 56, 5], [140, 56, 5]]} />
    </g>
  );
}
