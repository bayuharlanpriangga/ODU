import { Star4 } from '../../../shared';
import { SparkleField, useTarotUid } from '../../sharedTarotArt';
import { SuitEmblem } from '../shared';

/** Three of Pentacles — Grand Gothic Cathedral Arch & Master Craftsmanship */
export function ThreeOfPentacles() {
  const uid = useTarotUid('pent-3');

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-arch`} x1="40" y1="36" x2="140" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="100%" stopColor="#DFD4FC" />
        </linearGradient>
      </defs>

      {/* Ornate Cathedral Stone Arch & Stained Glass */}
      <path
        d="M34 190 V94 C34 54 58 34 90 34 C122 34 146 54 146 94 V190 H126 V98 C126 68 110 52 90 52 C70 52 54 68 54 98 V190 Z"
        fill={`url(#${uid}-arch)`}
        stroke="#5227CC"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="90" cy="88" r="24" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.4" />

      {/* Triangle of Three Carved Golden Pentacles */}
      <SuitEmblem suit="pentacles" x={90} y={66} scale={1.1} />
      <SuitEmblem suit="pentacles" x={66} y={102} scale={1.1} />
      <SuitEmblem suit="pentacles" x={114} y={102} scale={1.1} />

      {/* Artisan Bench & Three Collaborating Creators */}
      <rect x="44" y="164" width="92" height="24" rx="5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
      <g transform="translate(60 150)">
        <circle cx="0" cy="-10" r="6.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M-8 14 L-5 -2 H5 L8 14 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.3" />
      </g>
      <g transform="translate(90 144)">
        <circle cx="0" cy="-10" r="7" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M-9 20 L-6 -2 H6 L9 20 Z" fill="#5227CC" stroke="#3B1899" strokeWidth="1.3" />
      </g>
      <g transform="translate(120 150)">
        <circle cx="0" cy="-10" r="6.5" fill="#FFF7EB" stroke="#5227CC" strokeWidth="1.3" />
        <path d="M-8 14 L-5 -2 H5 L8 14 Z" fill="#FF9E2C" stroke="#9A3412" strokeWidth="1.3" />
      </g>

      <Star4 cx={90} cy={176} r={5} fill="#FFD426" stroke="#B45309" />
      <SparkleField points={[[34, 46, 4.5], [146, 46, 4.5]]} />
    </g>
  );
}
