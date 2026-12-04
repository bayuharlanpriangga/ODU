import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function VanguardBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vg-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${uid}-tech`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#040818" />
          <stop offset="48%" stopColor="#0B1330" />
          <stop offset="100%" stopColor="#260A36" />
        </linearGradient>
        <radialGradient id={`${uid}-hudcyan`} cx="24%" cy="40%" r="44%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#040818" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-hudpink`} cx="76%" cy="54%" r="44%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.44" />
          <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#040818" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-tech)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-hudcyan)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-hudpink)`} />

      {/* Cyberpunk Neon Cyan & Hot Magenta Perspective Horizon Grid */}
      <line x1="0" y1="198" x2="1200" y2="198" stroke="#22D3EE" strokeWidth="5" opacity="0.5" filter={`url(#${uid}-vg-glow)`} />
      <line x1="0" y1="198" x2="1200" y2="198" stroke="#67E8F9" strokeWidth="2.4" opacity="0.88" />
      <g stroke="#22D3EE" strokeOpacity="0.32" strokeWidth="1.6">
        {[224, 254, 288].map((y) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} />
        ))}
        {[-200, 0, 180, 360, 540, 720, 900, 1080, 1260].map((x) => (
          <line key={x} x1={600 + (x - 600) * 0.45} y1="198" x2={x} y2="320" stroke={x > 600 ? '#EC4899' : '#22D3EE'} />
        ))}
      </g>

      {/* Smooth Live Dual-Color Laser Telemetry Streams */}
      <polyline
        points="60,148 220,148 265,92 315,178 368,116 425,148 680,148"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.36"
      />
      <polyline
        points="60,148 220,148 265,92 315,178 368,116 425,148 680,148"
        fill="none"
        stroke="#EC4899"
        strokeWidth="3.8"
        strokeDasharray="74 118"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />

      {/* Grand Holographic Cyan & Magenta Targeting Reticle */}
      <g transform="translate(886 154)">
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="114" fill="none" stroke="#22D3EE" strokeWidth="4" strokeDasharray="48 18 12 18" />
        </g>
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <circle r="84" fill="none" stroke="#EC4899" strokeWidth="4.2" strokeDasharray="34 16" />
        </g>
        <polygon points="0,-56 48,-28 48,28 0,56 -48,28 -48,-28" fill="#050C1F" fillOpacity="0.65" stroke="#22D3EE" strokeWidth="3" />
        <polygon points="0,-34 29,-17 29,17 0,34 -29,17 -29,-17" fill="#EC4899" fillOpacity="0.22" stroke="#EC4899" strokeWidth="2.2" />
        <circle r="10" fill="#22D3EE" />
        <circle r="4.5" fill="#FFFFFF" />
      </g>

      {/* Sleek Cyberpunk Corner Laser Brackets */}
      <path d="M 44 74 L 44 38 L 80 38" fill="none" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 1156 246 L 1156 282 L 1120 282" fill="none" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="64" y="48" width="120" height="7" rx="3.5" fill="#22D3EE" opacity="0.82" />
      <rect x="64" y="63" width="72" height="5.5" rx="2.75" fill="#EC4899" opacity="0.85" />
    </>
  );
}
