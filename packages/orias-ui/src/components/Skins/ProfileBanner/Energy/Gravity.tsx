import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function GravityBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-grv-blur`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-grv-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#020108" />
          <stop offset="52%" stopColor="#16133B" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <radialGradient id={`${uid}-grv-glow`} cx="73%" cy="50%" r="46%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.72" />
          <stop offset="44%" stopColor="#6366F1" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#020108" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-grv-jet`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#FEF9C3" stopOpacity="0.96" />
          <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-grv-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-grv-glow)`} />

      {/* Warped spacetime stream lines curving inward toward singularity */}
      <path
        d="M 0 112 Q 420 135 880 160"
        fill="none"
        stroke="#818CF8"
        strokeWidth="2.4"
        strokeDasharray="64 56"
        opacity="0.6"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path
        d="M 0 228 Q 420 198 880 160"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.8"
        strokeDasharray="72 54"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />

      {/* Colossal Gargantua Black-Hole Gravitational Lensing Singularity */}
      <g transform="translate(880 160)">
        {/* Relativistic polar quasar jet */}
        <line x1="-180" y1="180" x2="180" y2="-180" stroke={`url(#${uid}-grv-jet)`} strokeWidth="14" filter={`url(#${uid}-grv-blur)`} />
        {/* Upper & lower gravitationally lensed photon arches */}
        <circle r="102" fill="none" stroke="#F59E0B" strokeWidth="18" opacity="0.58" filter={`url(#${uid}-grv-blur)`} className={animated ? 'orias-energy-breathe' : undefined} />
        <ellipse rx="116" ry="96" fill="none" stroke="#FEF08A" strokeWidth="3.2" opacity="0.88" />
        <g transform="rotate(-10)">
          <ellipse rx="240" ry="44" fill="none" stroke="#F59E0B" strokeWidth="14" opacity="0.45" filter={`url(#${uid}-grv-blur)`} />
          <ellipse rx="235" ry="42" fill="none" stroke="#FBBF24" strokeWidth="7" opacity="0.92" />
          <ellipse rx="188" ry="30" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        </g>
        <circle r="76" fill="#020108" stroke="#FEF08A" strokeWidth="3.5" />
      </g>

      {/* Drifting shattered asteroid shards pulled toward event horizon */}
      {[160, 340, 520].map((x, idx) => (
        <polygon
          key={x}
          points={`${x},${110 + idx * 35} ${x + 26},${125 + idx * 35} ${x + 10},${154 + idx * 35}`}
          fill="#1E1B4B"
          stroke="#FBBF24"
          strokeWidth="2.2"
          className={animated ? 'orias-banner-drift' : undefined}
        />
      ))}
    </>
  );
}
