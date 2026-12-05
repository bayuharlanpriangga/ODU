import { Star4 } from '../../../shared';
import { CelestialRays, SparkleField, WaterRipples } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Two of Cups — Twin Harmonious Chalices Under Winged Lion Caduceus */
export function TwoOfCups() {
  return (
    <g>
      <CelestialRays cx={90} cy={66} inner={16} outer={38} count={10} colorA="#FB7185" colorB="#FFD426" width={1.6} opacity={0.55} />
      <WaterRipples y={178} color="#49A6F2" highlight="#93D2FF" />

      {/* Winged Harmony Caduceus Crest Above */}
      <path d="M90 58 Q64 42 54 58 Q68 68 86 64 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.3" />
      <path d="M90 58 Q116 42 126 58 Q112 68 94 64 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.3" />
      <line x1="90" y1="54" x2="90" y2="108" stroke="#FFD426" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="90" cy="52" r="7" fill="#FB7185" stroke="#9F1239" strokeWidth="1.3" />

      {/* Heart Bridge Connecting Twin Chalices */}
      <path d="M56 128 Q90 104 124 128" stroke="#FB7185" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <SuitEmblem suit="cups" x={54} y={136} scale={1.38} />
      <SuitEmblem suit="cups" x={126} y={136} scale={1.38} />

      <Star4 cx={90} cy={120} r={6} fill="#FFD426" stroke="#9F1239" />
      <SparkleField points={[[42, 74, 4.5], [138, 74, 4.5]]} color="#FB7185" stroke="#5227CC" />
    </g>
  );
}
