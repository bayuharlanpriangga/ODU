import { Star4 } from '../../../shared';
import { SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Knight of Pentacles — Steadfast Golden-Armored Guardian on Ploughed Field */
export function KnightOfPentacles() {
  return (
    <g>
      <path d="M18 176 Q90 162 162 176 V204 H18 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.3" />
      <path d="M26 186 Q90 176 154 186" stroke="#D97706" strokeWidth="1.6" strokeDasharray="6 4" fill="none" />
      <CourtBannerScene
        suit="pentacles"
        rank="knight"
        cloakPrimary="#D97706"
        cloakSecondary="#D1FAE5"
        cloakStroke="#7C2D12"
      />
      <Star4 cx={40} cy={136} r={5.5} fill="#34D399" stroke="#047857" />
      <Star4 cx={140} cy={136} r={5.5} fill="#FFD426" stroke="#9A3412" />
      <SparkleField points={[[42, 54, 4.5], [138, 54, 4.5]]} />
    </g>
  );
}
