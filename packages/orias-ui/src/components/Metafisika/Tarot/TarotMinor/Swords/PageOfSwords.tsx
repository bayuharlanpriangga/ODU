import { Star4 } from '../../../shared';
import { MagicCloud, SparkleField } from '../../sharedTarotArt';
import { CourtBannerScene } from '../shared';

/** Page of Swords — Alert Sky Watcher Amid Crisp Breezy Clouds */
export function PageOfSwords() {
  return (
    <g>
      <MagicCloud x={42} y={62} scale={0.62} />
      <MagicCloud x={140} y={56} scale={0.58} />
      <path d="M18 176 Q90 156 162 176 V204 H18 Z" fill="#CDEAFF" stroke="#0A549E" strokeWidth="1.3" />
      <CourtBannerScene
        suit="swords"
        rank="page"
        cloakPrimary="#49A6F2"
        cloakSecondary="#E5F4FF"
        cloakStroke="#0A549E"
      />
      <Star4 cx={40} cy={128} r={5} fill="#93D2FF" stroke="#0A549E" />
      <Star4 cx={140} cy={128} r={5} fill="#FFD426" stroke="#0A549E" />
      <SparkleField points={[[90, 28, 5]]} color="#93D2FF" stroke="#0A549E" />
    </g>
  );
}
