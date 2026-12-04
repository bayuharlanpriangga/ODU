import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 14 · Ix — Enchanted Starlight Wizard Crown & Orbiting Prophecy Orb */
export function WhiteWizard({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Orbiting Arcane Ring */}
      <ellipse
        cx="90"
        cy="104"
        rx="42"
        ry="14"
        transform="rotate(-14 90 104)"
        fill="none"
        stroke={g.gold}
        strokeWidth="2.2"
      />
      <TzolkinAuroraRibbon
        d="M 46 116 C 66 134, 114 134, 134 112"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={3.4}
        opacity={0.78}
      />

      {/* Luminous Prophecy Crystal Orb */}
      <circle cx="90" cy="102" r="22" fill={g.pearl} stroke={p.spark} strokeWidth="2.4" />
      <path d="M 76 94 C 80 86, 92 84, 100 88" stroke="#FFFFFF" strokeWidth="3" fill="none" />
      <Star4 cx={90} cy={102} r={8.5} fill={g.gold} stroke={p.deep} strokeWidth={0.9} />

      {/* Gilded Jaguar-Ear Wizard Crown Hat Hovering Above */}
      <path
        d="M 64 78 L 88 38 L 116 78 Z"
        fill={g.main}
        stroke={p.deep}
        strokeWidth="2"
      />
      <path d="M 52 78 Q 90 66 128 78 Q 90 86 52 78 Z" fill={g.gold} stroke={p.deep} strokeWidth="1.8" />
      <TzolkinJewel x={90} y={62} r={5.2} fill={p.spark} stroke="#FFFFFF" />

      {/* Orbiting Starlight & Gems */}
      <Star4 cx={128} cy={60} r={6.5} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
      <Star4 cx={52} cy={62} r={5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.8} />
      <TzolkinJewel x={128} y={108} r={4.5} fill={g.gold} stroke={p.deep} />
    </g>
  );
}
