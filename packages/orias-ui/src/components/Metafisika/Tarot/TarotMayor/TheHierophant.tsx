import { Star4 } from '../../shared';
import {
  ArcaneHaloRing,
  CelestialRays,
  MagicSwirlRibbon,
  SparkleField,
  useTarotUid,
} from '../sharedTarotArt';

/** V · The Hierophant — Sacred Twin Keys & Celestial Temple Wisdom */
export function TheHierophant() {
  const uid = useTarotUid('hierophant');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-robe`} x1="62" y1="86" x2="118" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#EFEAFE" />
          <stop offset="100%" stopColor="#7C5AF0" />
        </linearGradient>
      </defs>

      <ArcaneHaloRing cx={90} cy={78} r={46} color="#FFD426" accent="#7C5AF0" opacity={0.72} />
      <CelestialRays cx={90} cy={74} inner={22} outer={52} count={14} colorA="#FFD426" colorB="#93D2FF" width={1.9} opacity={0.74} />
      <MagicSwirlRibbon d="M38 144 Q90 112 142 144" colorA="#FFD426" colorB="#93D2FF" width={3.6} opacity={0.65} />

      {/* Twin Temple Columns */}
      <rect x="28" y="46" width="16" height="132" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.5" />
      <rect x="136" y="46" width="16" height="132" rx="4" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.5" />
      <path d="M24 46 H48 M132 46 H156" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />

      {/* Stepped Sanctuary Dais */}
      <rect x="34" y="166" width="112" height="12" rx="4" fill="#DFD4FC" stroke="#5227CC" strokeWidth="1.4" />
      <rect x="44" y="156" width="92" height="10" rx="3" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.4" />

      {/* Hierophant Robes & Triple Crown */}
      <path d="M64 156 L72 90 H108 L116 156 Z" fill={`url(#${uid}-robe)`} stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M84 90 H96 V156 H84 Z" fill="#5227CC" />
      <Star4 cx={90} cy={112} r={6} fill="#FFD426" stroke="#FFFFFF" />
      <Star4 cx={90} cy={136} r={5.2} fill="#93D2FF" stroke="#FFFFFF" />
      <circle cx="90" cy="76" r="10.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.5" />
      <circle cx="86.5" cy="75" r="1.3" fill="#3B1899" />
      <circle cx="93.5" cy="75" r="1.3" fill="#3B1899" />

      {/* Triple Tiered Crown */}
      <path d="M74 68 L78 40 H102 L106 68 Z" fill="#FFD426" stroke="#3B1899" strokeWidth="1.4" />
      <line x1="75" y1="58" x2="105" y2="58" stroke="#3B1899" strokeWidth="1.4" />
      <line x1="77" y1="49" x2="103" y2="49" stroke="#3B1899" strokeWidth="1.4" />
      <Star4 cx={90} cy={34} r={6} fill="#FFD426" stroke="#3B1899" />

      {/* Triple Cross Staff */}
      <line x1="56" y1="146" x2="56" y2="62" stroke="#FFD426" strokeWidth="3" strokeLinecap="round" />
      <line x1="48" y1="70" x2="64" y2="70" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="45" y1="79" x2="67" y2="79" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="49" y1="88" x2="63" y2="88" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />

      {/* Crossed Twin Wisdom Keys */}
      <g transform="translate(90 176)">
        <line x1="-24" y1="12" x2="22" y2="-10" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="-24" cy="12" r="5.8" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.6" />
        <line x1="24" y1="12" x2="-22" y2="-10" stroke="#93D2FF" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="24" cy="12" r="5.8" fill="#FFFFFF" stroke="#0A549E" strokeWidth="1.6" />
      </g>

      <SparkleField points={[[124, 92, 5.5], [124, 128, 4.5], [90, 22, 5]]} />
    </g>
  );
}
