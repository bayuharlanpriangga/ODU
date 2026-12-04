import { Star4 } from '../../../shared';
import {
  ArcaneHaloRing,
  BlazingFlame,
  SparkleField,
  useTarotUid,
} from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Five of Pentacles — Warm Glowing Stained-Glass Cathedral Sanctuary in Snowfall */
export function FiveOfPentacles() {
  const uid = useTarotUid('pent-5');

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-warm`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="52%" stopColor="#FFD426" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#49A6F2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-glass`} x1="46" y1="30" x2="134" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49A6F2" />
          <stop offset="55%" stopColor="#7C5AF0" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Crisp Snow Sky & Warm Blazing Sanctuary Glow */}
      <circle cx="90" cy="88" r="60" fill={`url(#${uid}-warm)`} />
      <ArcaneHaloRing cx={90} cy={88} r={54} color="#FFD426" accent="#93D2FF" opacity={0.68} />
      <path d="M46 154 V78 C46 46 66 30 90 30 C114 30 134 46 134 78 V154 Z" fill={`url(#${uid}-glass)`} fillOpacity="0.82" stroke="#FFD426" strokeWidth="1.9" />
      <path d="M56 146 V82 C56 54 70 42 90 42 C110 42 124 54 124 82 V146 Z" fill="#FFD426" fillOpacity="0.28" stroke="#FFFFFF" strokeWidth="1.2" />

      {/* 5 Luminous Pentacles Inside Stained-Glass Tree */}
      <SuitEmblem suit="pentacles" x={90} y={60} scale={0.78} />
      <SuitEmblem suit="pentacles" x={72} y={86} scale={0.78} />
      <SuitEmblem suit="pentacles" x={108} y={86} scale={0.78} />
      <SuitEmblem suit="pentacles" x={74} y={118} scale={0.78} />
      <SuitEmblem suit="pentacles" x={106} y={118} scale={0.78} />

      {/* Cozy Snowy Foreground & Companions Sharing Warm Hearth Lantern */}
      <path d="M18 168 Q90 156 162 168 V202 H18 Z" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.4" />
      <g transform="translate(68 164)">
        <path d="M-9 18 L-5 -2 H5 L9 18 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.3" />
        <circle cx="0" cy="-9" r="6" fill="#FFF7EB" stroke="#0A549E" strokeWidth="1.3" />
      </g>
      <g transform="translate(108 164)">
        <path d="M-9 18 L-5 -2 H5 L9 18 Z" fill="#7C5AF0" stroke="#3B1899" strokeWidth="1.3" />
        <circle cx="0" cy="-9" r="6" fill="#FFF7EB" stroke="#3B1899" strokeWidth="1.3" />
      </g>
      <BlazingFlame x={88} y={162} scale={0.34} hue="solar" />
      <Star4 cx={88} cy={166} r={5.5} fill="#FFD426" stroke="#B45309" />

      <SparkleField points={[[32, 68, 4], [148, 68, 4], [38, 128, 4], [142, 128, 4]]} color="#FFFFFF" stroke="#49A6F2" />
    </g>
  );
}
