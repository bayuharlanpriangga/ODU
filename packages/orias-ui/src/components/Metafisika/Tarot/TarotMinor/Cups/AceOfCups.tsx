import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicCloud,
  MagicFlower,
  MagicSwirlRibbon,
  SparkleField,
  WaterRipples,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Ace of Cups — Overflowing Fountain of Starlight Love & Blooming Lotus Lake */
export function AceOfCups() {
  const uid = useTarotUid('cups-ace');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#93D2FF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="90" cy="96" r="58" fill={`url(#${uid}-glow)`} />
      <ArcaneHaloRing cx={90} cy={90} r={48} color="#93D2FF" accent="#FFD426" opacity={0.78} />
      <CelestialRays cx={90} cy={88} inner={28} outer={58} count={16} colorA="#93D2FF" colorB="#FFD426" width={2} />

      {/* Lotus Lake & Shimmering Ripples */}
      <path d="M18 156 H162 V202 H18 Z" fill="#CDEAFF" fillOpacity="0.7" />
      <WaterRipples y={168} color="#49A6F2" highlight="#FFFFFF" />
      <WaterRipples y={184} color="#7C5AF0" highlight="#93D2FF" />
      <MagicFlower x={44} y={172} scale={0.84} petal="#FB7185" core="#FFD426" stroke="#9F1239" />
      <MagicFlower x={136} y={172} scale={0.84} petal="#FFFFFF" core="#FFD426" stroke="#5227CC" />

      {/* Five Overflowing Streams of Living Elixir */}
      <MagicSwirlRibbon d="M40 120 Q90 152 140 120" colorA="#93D2FF" colorB="#FFD426" width={3.6} opacity={0.72} />
      <path d="M74 96 Q54 128 52 162" stroke="#49A6F2" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M82 98 Q72 132 74 166" stroke="#93D2FF" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M90 100 V168" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M98 98 Q108 132 106 166" stroke="#93D2FF" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M106 96 Q126 128 128 162" stroke="#49A6F2" strokeWidth="3.2" fill="none" strokeLinecap="round" />

      {/* Grand Radiant Chalice & White Dove Crest */}
      <MagicCloud x={90} y={128} scale={0.84} />
      <SuitEmblem suit="cups" x={90} y={96} scale={2.25} />
      <path d="M90 50 Q78 38 72 48 Q82 54 90 50 Q98 54 108 48 Q102 38 90 50 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.2" />
      <Star4 cx={90} cy={40} r={6} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[44, 58, 5], [136, 58, 5]]} color="#93D2FF" stroke="#3B1899" />
    </g>
  );
}
