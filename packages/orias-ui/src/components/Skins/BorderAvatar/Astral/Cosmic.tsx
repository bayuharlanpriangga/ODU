import type { ReactNode } from 'react';
import { SPIN_CENTER, Star4, ThickBezel, type FrameArtProps } from '../shared';

export function CosmicArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-cos-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09041A" />
          <stop offset="30%" stopColor="#EC4899" />
          <stop offset="65%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={`${uid}-cos-ribbon`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="45%" stopColor="#FEF08A" />
          <stop offset="75%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <radialGradient id={`${uid}-cos-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="68%" stopColor="#581C87" stopOpacity="0" />
          <stop offset="86%" stopColor="#EC4899" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blazing supernova nebula outer glow */}
      <circle cx="74" cy="74" r="73" fill={`url(#${uid}-cos-aura)`} className={animated ? 'orias-avframe-pulse' : undefined} />

      {/* Dead-center spinning outer binary star & galaxy ring (r=64, strictly outside face!) */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke={`url(#${uid}-cos-ribbon)`} strokeWidth="3.2" strokeDasharray="44 18 14 18" strokeLinecap="round" />
        <circle cx="74" cy="10" r="6.5" fill="#FEF08A" stroke="#4C1D95" strokeWidth="1.8" />
        <circle cx="74" cy="138" r="5.5" fill="#22D3EE" stroke="#09041A" strokeWidth="1.6" />
      </g>

      <ThickBezel outline="#09041A" strokeUrl={`url(#${uid}-cos-ring)`} innerGleam="#FCE7F3" width={8.2} />

      {/* Sweeping 3D lower galactic stardust arm (strictly below face!) */}
      <g transform="rotate(-18 74 74)">
        <path d="M 4 74 A 70 22 0 0 0 144 74" fill="none" stroke="#09041A" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 4 74 A 70 22 0 0 0 144 74" fill="none" stroke={`url(#${uid}-cos-ribbon)`} strokeWidth="6" strokeLinecap="round" />
        <path
          d="M 14 74 A 60 18 0 0 0 134 74"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeDasharray="20 30"
          strokeLinecap="round"
          className={animated ? 'orias-fx-energy-flow-fast' : undefined}
        />
      </g>

      {/* Radiant supernova star clusters */}
      <Star4 cx={20} cy={26} r={9} fill="#FEF08A" stroke="#581C87" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={128} cy={28} r={7.5} fill="#F472B6" stroke="#FFFFFF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={124} cy={120} r={8.5} fill="#38BDF8" stroke="#09041A" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
