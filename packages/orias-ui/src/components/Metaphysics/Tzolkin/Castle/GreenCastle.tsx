import type { OriasTzolkinPalette } from '../../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../../shared';
import { TzolkinJewel, type TzolkinGradRefs } from '../sharedTzolkinArt';

export function GreenCastleArt({ p, g }: { p: OriasTzolkinPalette; g: TzolkinGradRefs }) {
  return (
    <g stroke={p.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Grand Cosmic Matrix Orbital Ring */}
      <ellipse
        cx="110"
        cy="96"
        rx="76"
        ry="24"
        fill="none"
        stroke={g.gold}
        strokeWidth="2.4"
      />
      <ellipse
        cx="110"
        cy="96"
        rx="68"
        ry="19"
        fill="none"
        stroke={p.primary}
        strokeWidth="1.4"
        strokeDasharray="5 4"
      />

      {/* Emerald Crystal Garden Balconies */}
      <rect x="42" y="114" width="18" height="32" rx="5" fill={g.pearl} />
      <path d="M 42 114 L 51 96 L 60 114 Z" fill={g.main} />
      <rect x="160" y="114" width="18" height="32" rx="5" fill={g.pearl} />
      <path d="M 160 114 L 169 96 L 178 114 Z" fill={g.main} />

      {/* Twin Emerald Cathedral Spires */}
      <rect x="60" y="88" width="22" height="58" rx="5" fill={g.pearl} />
      <rect x="58" y="88" width="26" height="7" rx="2.5" fill={g.gold} />
      <path d="M 58 88 L 71 52 L 84 88 Z" fill={g.main} />
      <rect x="138" y="88" width="22" height="58" rx="5" fill={g.pearl} />
      <rect x="136" y="88" width="26" height="7" rx="2.5" fill={g.gold} />
      <path d="M 136 88 L 149 52 L 162 88 Z" fill={g.main} />

      {/* Central Jade Heart Sanctuary */}
      <rect x="82" y="66" width="56" height="80" rx="7" fill="#FFFFFF" />
      <rect x="80" y="66" width="60" height="8" rx="3" fill={g.gold} />
      <path d="M 78 66 L 110 28 L 142 66 Z" fill={g.main} />
      <path d="M 92 64 L 110 38 L 128 64" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />

      {/* 4-Color Directional Matrix Jewels Orbiting Green Castle */}
      <TzolkinJewel x={38} y={84} r={6} fill="#D93829" stroke="#FFFFFF" />
      <TzolkinJewel x={58} y={48} r={6} fill="#E2E8F0" stroke="#475569" />
      <TzolkinJewel x={162} y={48} r={6} fill="#1D63D8" stroke="#FFFFFF" />
      <TzolkinJewel x={182} y={84} r={6} fill="#FFD426" stroke="#854D0E" />

      {/* Harmonic Emerald Heart Gate */}
      <circle cx="110" cy="88" r="10" fill={g.pearl} stroke={g.gold} strokeWidth="1.8" />
      <Star4 cx={110} cy={88} r={5.5} fill={p.spark} stroke={p.deep} strokeWidth={0.75} />
      <path d="M 94 146 V 112 C 94 102, 126 102, 126 112 V 146 Z" fill={g.main} stroke={g.gold} strokeWidth="2.2" />
      <Star4 cx={110} cy={124} r={7.5} fill={p.spark} stroke={p.deep} strokeWidth={0.85} />

      {/* Zenith Crown Star */}
      <TzolkinJewel x={71} y={49} r={4.2} fill={p.spark} stroke={p.deep} />
      <TzolkinJewel x={149} y={49} r={4.2} fill={p.spark} stroke={p.deep} />
      <Star4 cx={110} cy={20} r={9} fill={p.spark} stroke={p.deep} strokeWidth={0.9} />
    </g>
  );
}
