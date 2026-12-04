import { Star4 } from '../../../shared';
import { BlazingFlame, MagicCloud, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Knight of Swords — Tempest-Charging Winged Lightning Knight */
export function KnightOfSwords() {
  return (
    <g>
      <MagicCloud x={38} y={68} scale={0.65} />
      <MagicCloud x={142} y={76} scale={0.65} />
      <BlazingFlame x={38} y={136} scale={0.48} rotate={-35} hue="arcane" />
      <BlazingFlame x={142} y={136} scale={0.48} rotate={35} hue="arcane" />
      <CourtBannerScene
        suit="swords"
        rank="knight"
        cloakPrimary="#0A549E"
        cloakSecondary="#93D2FF"
        cloakStroke="#1E3A8A"
      />
      <Star4 cx={90} cy={28} r={6} fill="#FFD426" stroke="#0A549E" />
      <SparkleField points={[[34, 42, 4.5], [146, 42, 4.5]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
