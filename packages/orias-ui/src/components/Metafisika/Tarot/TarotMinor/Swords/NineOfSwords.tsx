import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Nine of Swords — Starlight Aurora Sanctuary & Nine Shimmering Dream-Guardian Blades */
export function NineOfSwords() {
  const uid = useTarotUid('sword-9');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-aurora`} x1="26" y1="34" x2="154" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5227CC" />
          <stop offset="52%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#7C5AF0" />
        </linearGradient>
      </defs>

      {/* Radiant Twilight Aurora Window */}
      <rect x="26" y="34" width="128" height="114" rx="14" fill={`url(#${uid}-aurora)`} fillOpacity="0.86" stroke="#FFD426" strokeWidth="1.6" />
      <ArcaneHaloRing cx={90} cy={90} r={44} color="#93D2FF" accent="#FFD426" opacity={0.7} />
      <MagicSwirlRibbon d="M32 62 Q90 42 148 66" colorA="#93D2FF" colorB="#FFD426" width={3.6} opacity={0.75} />

      {/* Nine Horizontal Starlit Blades */}
      {[46, 58, 70, 82, 94, 106, 118, 130, 142].map((py, idx) => (
        <SuitEmblem
          key={py}
          suit="swords"
          x={idx % 2 === 0 ? 84 : 96}
          y={py}
          scale={0.78}
          rotate={90}
        />
      ))}

      {/* Restful Crescent Dawn & Guiding Star */}
      <rect x="34" y="156" width="112" height="24" rx="8" fill="#E5F4FF" stroke="#5227CC" strokeWidth="1.4" />
      <Star4 cx={90} cy={168} r={6} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[38, 44, 5], [142, 44, 5], [38, 136, 4.5], [142, 136, 4.5]]} color="#FFD426" stroke="#3B1899" />
    </g>
  );
}
