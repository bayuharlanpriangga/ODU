import { Star4 } from '../../../shared';
import {
  TzolkinJewel,
  TzolkinSunburst,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 20 · Ahau — Supreme Imperial Solar Lord Sunburst & Radiant Heart Seal */
export function YellowSun({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Sculpted 16-Ray Golden Sun Corona */}
      <TzolkinSunburst
        cx={90}
        cy={90}
        inner={26}
        outer={48}
        count={16}
        colorA={p.primary}
        colorB="#FFD426"
        opacity={0.95}
      />

      {/* Double Bezel Solar Disc */}
      <circle cx="90" cy="90" r="28" fill={g.gold} stroke={p.deep} strokeWidth="2.2" />
      <circle cx="90" cy="90" r="22" fill={g.pearl} stroke="#FFFFFF" strokeWidth="1.5" />

      {/* Joyful Mayan Ahau Radiant Emblem */}
      <circle cx="82" cy="85" r="3" fill={p.deep} />
      <circle cx="98" cy="85" r="3" fill={p.deep} />
      <path d="M 80 96 Q 90 105 100 96" stroke={p.deep} strokeWidth="2.2" fill="none" />

      {/* Crown Jewel & 4 Directional Sparks */}
      <TzolkinJewel x={90} y={64} r={5} fill={p.spark} stroke="#FFFFFF" />
      <Star4 cx={50} cy={50} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
      <Star4 cx={130} cy={50} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
      <Star4 cx={50} cy={130} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
      <Star4 cx={130} cy={130} r={5.5} fill={p.spark} stroke="#FFFFFF" strokeWidth={0.8} />
    </g>
  );
}
