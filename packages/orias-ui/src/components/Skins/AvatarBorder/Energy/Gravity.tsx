import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

export function GravityArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-grv-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.4" />
        </filter>
        <filter id={`${uid}-grv-lens`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
        <linearGradient id={`${uid}-grv-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={`${uid}-grv-arch`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#EA580C" stopOpacity="0" />
          <stop offset="22%" stopColor="#F59E0B" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FEF9C3" stopOpacity="1" />
          <stop offset="78%" stopColor="#F59E0B" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-grv-jet`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#F59E0B" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Colossal Interstellar Black-Hole Event Horizon Bloom */}
      <circle
        cx="74"
        cy="74"
        r="57"
        fill="none"
        stroke={`url(#${uid}-grv-halo)`}
        strokeWidth="15"
        opacity="0.72"
        filter={`url(#${uid}-grv-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Inward-collapsing spacetime warp gravity rings being pulled into the black hole */}
      <circle
        cx="74"
        cy="74"
        r="59"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.6"
        strokeDasharray="36 22 12 24"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-1' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="59"
        fill="none"
        stroke="#818CF8"
        strokeWidth="2.1"
        strokeDasharray="24 28 10 32"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-2' : undefined}
      />

      {/* Twin Blazing Relativistic Polar Quasar Jets shooting diagonally out of singularity */}
      <g filter={`url(#${uid}-grv-lens)`} className={animated ? 'orias-energy-breathe' : undefined}>
        <polygon points="108,34 114,40 146,6 142,2" fill={`url(#${uid}-grv-jet)`} />
        <polygon points="40,114 34,108 2,142 6,146" fill={`url(#${uid}-grv-jet)`} />
      </g>

      {/* Authentic Gargantua Bent Gravitational-Lensing Photon Arches (curving OVER top & UNDER bottom!) */}
      <g filter={`url(#${uid}-grv-lens)`}>
        <path
          d="M 16 66 C 18 24 44 6 74 6 C 104 6 130 24 132 66 C 122 32 100 18 74 18 C 48 18 26 32 16 66 Z"
          fill={`url(#${uid}-grv-arch)`}
        />
        <path
          d="M 16 82 C 18 124 44 142 74 142 C 104 142 130 124 132 82 C 122 116 100 130 74 130 C 48 130 26 116 16 82 Z"
          fill={`url(#${uid}-grv-arch)`}
        />
      </g>
      <path d="M 30 35 C 44 16 58 10 74 10 C 90 10 104 16 118 35" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.9" />
      <path d="M 30 113 C 44 132 58 138 74 138 C 90 138 104 132 118 113" fill="none" stroke="#FEF08A" strokeWidth="1.9" strokeLinecap="round" opacity="0.86" />

      {/* Pitch-Black Event Horizon Shell + Blinding White-Gold Photon Sphere Streams */}
      <circle cx="74" cy="74" r="53" fill="none" stroke="#03020A" strokeWidth="7.5" />
      <circle cx="74" cy="74" r="51.4" fill="none" stroke="#F59E0B" strokeWidth="2.8" />
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeDasharray="42 40 16 70"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke="#818CF8"
        strokeWidth="1.8"
        strokeDasharray="24 58 12 85"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Orbiting shattered dark-indigo asteroid debris rimmed in molten gold */}
      <g className={animated ? 'orias-energy-vortex-slow' : undefined}>
        <polygon points="18,46 25,40 28,49 20,53" fill="#09071A" stroke="#FBBF24" strokeWidth="1.3" />
        <polygon points="122,96 130,93 132,103 123,105" fill="#1E1B4B" stroke="#FEF08A" strokeWidth="1.3" />
        <polygon points="122,42 128,36 132,45 124,48" fill="#09071A" stroke="#818CF8" strokeWidth="1.2" />
        <polygon points="20,98 28,95 29,105 21,106" fill="#09071A" stroke="#F59E0B" strokeWidth="1.2" />
      </g>
    </>
  );
}
