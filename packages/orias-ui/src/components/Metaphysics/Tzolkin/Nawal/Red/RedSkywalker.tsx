import { Star4 } from '../../../shared';
import {
  TzolkinAuroraRibbon,
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 13 · Ben — Celestial Rainbow Sky-Bridge & Twin Mayan Pillars */
export function RedSkywalker({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Ascending Skyward Light Pillars */}
      <path
        d="M 76 132 L 84 44 L 96 44 L 104 132 Z"
        fill={g.pearl}
        fillOpacity="0.7"
        stroke="none"
      />

      {/* Rainbow Celestial Bridge Arch */}
      <TzolkinAuroraRibbon
        d="M 46 86 Q 90 40 134 86"
        colorA={p.spark}
        colorB="#FFFFFF"
        width={4.6}
        opacity={0.9}
      />

      {/* Twin Stepped Mayan Portal Pillars */}
      <rect x="52" y="72" width="16" height="58" rx="4" fill={g.main} stroke={p.deep} strokeWidth="1.8" />
      <rect x="112" y="72" width="16" height="58" rx="4" fill={g.main} stroke={p.deep} strokeWidth="1.8" />
      <rect x="48" y="64" width="24" height="10" rx="3" fill={g.gold} stroke={p.deep} strokeWidth="1.6" />
      <rect x="108" y="64" width="24" height="10" rx="3" fill={g.gold} stroke={p.deep} strokeWidth="1.6" />

      {/* Gilded Sky-Temple Threshold Steps */}
      <rect x="42" y="128" width="96" height="10" rx="4" fill={g.gold} stroke={p.deep} strokeWidth="1.6" />
      <rect x="64" y="118" width="52" height="10" rx="3" fill={g.pearl} stroke={p.primary} strokeWidth="1.4" />

      {/* Winged Star Compass Ascending Through the Gate */}
      <path
        d="M 68 92 C 74 82, 82 82, 88 92 M 92 92 C 98 82, 106 82, 112 92"
        fill={g.pearl}
        stroke={g.gold}
        strokeWidth="2.2"
      />
      <Star4 cx={90} cy={92} r={11} fill={g.gold} stroke={p.deep} strokeWidth={1.2} />
      <TzolkinJewel x={90} y={92} r={4.8} fill={g.main} stroke="#FFFFFF" />

      {/* Pillar Crown Jewels & Zenith Star */}
      <TzolkinJewel x={60} y={56} r={5} fill={g.pearl} stroke={p.primary} />
      <TzolkinJewel x={120} y={56} r={5} fill={g.pearl} stroke={p.primary} />
      <Star4 cx={90} cy={46} r={7.5} fill={p.spark} stroke={p.deep} strokeWidth={0.9} />
    </g>
  );
}
