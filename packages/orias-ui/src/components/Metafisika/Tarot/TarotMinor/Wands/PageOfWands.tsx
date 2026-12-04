import { Star4 } from '../../../shared';
import { BlazingFlame, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Page of Wands — Spirited Desert Messenger Ignited by Bold New Sparks */
export function PageOfWands() {
  return (
    <g>
      {/* Warm Sunlit Desert Dunes & Pyramids */}
      <path d="M18 164 Q60 148 106 164 Q138 172 162 160 V202 H18 Z" fill="#FDE68A" fillOpacity="0.7" />
      <path d="M26 162 L44 134 L62 162 Z" fill="#F59E0B" fillOpacity="0.45" stroke="#9A3412" strokeWidth="1" />
      <path d="M122 162 L140 132 L158 162 Z" fill="#F59E0B" fillOpacity="0.45" stroke="#9A3412" strokeWidth="1" />

      <CourtBannerScene
        suit="wands"
        rank="page"
        cloakPrimary="#EA580C"
        cloakSecondary="#FFD426"
        cloakStroke="#7C2D12"
      />

      <BlazingFlame x={40} y={76} scale={0.62} hue="solar" />
      <BlazingFlame x={140} y={76} scale={0.62} hue="fire" />
      <Star4 cx={90} cy={38} r={5.5} fill="#FFD426" stroke="#7C2D12" />
      <SparkleField points={[[44, 48, 4], [136, 48, 4]]} color="#FF7A2F" stroke="#7C2D12" />
    </g>
  );
}
