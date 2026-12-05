import { Star4 } from '../../../shared';
import {
  TzolkinJewel,
  type TzolkinNawalRenderProps,
} from '../../sharedTzolkinArt';

/** 17 · Caban — Gilded Celestial Compass & Living Earth Globe */
export function RedEarth({ p, g }: TzolkinNawalRenderProps) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Ornate Four-Petal Earth Lotus Cradle */}
      <path
        d="M 90 136 C 68 136, 52 122, 48 106 C 62 110, 76 116, 90 128 C 104 116, 118 110, 132 106 C 128 122, 112 136, 90 136 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.6"
      />

      {/* Sculpted Terra Orb */}
      <circle cx="90" cy="88" r="34" fill={g.main} stroke={g.gold} strokeWidth="2.8" />
      <circle cx="90" cy="88" r="28" fill={g.pearl} fillOpacity="0.22" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.2" />

      {/* Golden Meridian & Equator Astrolabe Arcs */}
      <ellipse cx="90" cy="88" rx="34" ry="12" fill="none" stroke={g.gold} strokeWidth="2" />
      <ellipse cx="90" cy="88" rx="14" ry="34" fill="none" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="1.8" />

      {/* Synchronicity Compass Rose */}
      <path
        d="M 90 48 L 96 82 L 130 88 L 96 94 L 90 128 L 84 94 L 50 88 L 84 82 Z"
        fill={g.gold}
        stroke={p.deep}
        strokeWidth="1.5"
      />
      <TzolkinJewel x={90} y={88} r={8} fill={g.pearl} stroke={p.deep} />
      <Star4 cx={90} cy={88} r={4.5} fill={p.spark} stroke={p.deep} strokeWidth={0.7} />

      {/* Cardinal Navigation Stars */}
      <Star4 cx={52} cy={52} r={5.5} fill={p.spark} stroke={p.deep} strokeWidth={0.75} />
      <Star4 cx={128} cy={52} r={5.5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.75} />
    </g>
  );
}
