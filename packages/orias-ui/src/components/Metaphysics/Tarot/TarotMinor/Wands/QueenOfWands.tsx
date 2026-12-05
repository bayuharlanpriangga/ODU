import { Star4 } from '../../../shared';
import {
  BlazingFlame,
  CelestialRays,
  MagicFlower,
  SparkleField,
} from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Queen of Wands — Radiant Sunflower Sovereign of Courage & Magnetism */
export function QueenOfWands() {
  return (
    <g>
      <CelestialRays cx={90} cy={88} inner={36} outer={60} count={14} colorA="#FFD426" colorB="#FF7A2F" width={1.8} opacity={0.62} />

      <CourtBannerScene
        suit="wands"
        rank="queen"
        cloakPrimary="#F59E0B"
        cloakSecondary="#FFF7D6"
        cloakStroke="#7C2D12"
      />

      {/* Golden Sunflowers Flanking the Throne */}
      <MagicFlower x={36} y={136} scale={0.95} petal="#FFD426" core="#7C2D12" stroke="#B45309" />
      <MagicFlower x={144} y={136} scale={0.95} petal="#FFD426" core="#7C2D12" stroke="#B45309" />
      <BlazingFlame x={38} y={66} scale={0.58} hue="solar" />
      <BlazingFlame x={142} y={66} scale={0.58} hue="solar" />
      <Star4 cx={90} cy={36} r={5.5} fill="#FFD426" stroke="#7C2D12" />
      <SparkleField points={[[44, 46, 4], [136, 46, 4]]} color="#FF7A2F" stroke="#7C2D12" />
    </g>
  );
}
