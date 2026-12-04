import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Nine of Cups — Wish-Fulfilled Golden Banquet Table & Grand Arch of Nine Cups */
export function NineOfCups() {
  return (
    <g>
      <CelestialRays cx={90} cy={88} inner={30} outer={58} count={14} colorA="#FFD426" colorB="#93D2FF" width={1.8} opacity={0.58} />

      {/* Festive Draped Banquet Arch */}
      <path d="M26 164 V94 C26 52 54 34 90 34 C126 34 154 52 154 94 V164" fill="#EFEAFE" fillOpacity="0.6" stroke="#7C5AF0" strokeWidth="1.6" />
      <rect x="30" y="156" width="120" height="22" rx="6" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.4" />

      {/* 9 Radiant Wish Chalices in Grand Semicircle */}
      <SuitEmblem suit="cups" x={90} y={54} scale={0.82} />
      <SuitEmblem suit="cups" x={64} y={62} scale={0.82} />
      <SuitEmblem suit="cups" x={116} y={62} scale={0.82} />
      <SuitEmblem suit="cups" x={44} y={84} scale={0.82} />
      <SuitEmblem suit="cups" x={136} y={84} scale={0.82} />
      <SuitEmblem suit="cups" x={42} y={116} scale={0.82} />
      <SuitEmblem suit="cups" x={138} y={116} scale={0.82} />
      <SuitEmblem suit="cups" x={58} y={142} scale={0.82} />
      <SuitEmblem suit="cups" x={122} y={142} scale={0.82} />

      {/* Contented Wish-Keeper */}
      <circle cx="90" cy="112" r="11" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.4" />
      <path d="M72 156 L78 126 H102 L108 156 Z" fill="#5227CC" stroke="#3B1899" strokeWidth="1.4" />

      <Star4 cx={90} cy={167} r={5.5} fill="#FFD426" stroke="#5227CC" />
      <SparkleField points={[[34, 42, 4.5], [146, 42, 4.5]]} />
    </g>
  );
}
