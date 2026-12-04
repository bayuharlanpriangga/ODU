import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

export function VanguardArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vg-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-vg-glow`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <linearGradient id={`${uid}-vg-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#050C1F" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-vg-core`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="48%" stopColor="#0B132B" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      {/* Cyberpunk neon cyan & hot magenta holographic bloom */}
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke={`url(#${uid}-vg-halo)`}
        strokeWidth="12.5"
        opacity="0.68"
        filter={`url(#${uid}-vg-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Counter-flowing high-speed holographic HUD telemetry scanner arcs */}
      <circle
        cx="74"
        cy="74"
        r="62.5"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="2.8"
        strokeDasharray="36 18 10 18"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="58.2"
        fill="none"
        stroke="#EC4899"
        strokeWidth="2.4"
        strokeDasharray="24 32 12 36"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Sleek dark cyber-obsidian armored rim with neon cyan/magenta edge */}
      <circle cx="74" cy="74" r="52.6" fill="none" stroke="#050C1F" strokeWidth="6.4" />
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-vg-core)`} strokeWidth="2.8" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#67E8F9"
        strokeWidth="2"
        strokeDasharray="30 48 12 78"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream' : undefined}
      />

      {/* Grand Cyberpunk Holographic Corner Laser Brackets (Cyan Top, Hot Magenta Bottom — matches BubbleChat 1:1!) */}
      <g filter={`url(#${uid}-vg-glow)`}>
        <path d="M 10 38 L 10 18 L 18 10 L 38 10" fill="none" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 10 L 130 10 L 138 18 L 138 38" fill="none" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 10 110 L 10 130 L 18 138 L 38 138" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 138 L 130 138 L 138 130 L 138 110" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M 10 38 L 10 18 L 18 10 L 38 10" fill="none" stroke="#E0F2FE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 110 10 L 130 10 L 138 18 L 138 38" fill="none" stroke="#E0F2FE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 10 110 L 10 130 L 18 138 L 38 138" fill="none" stroke="#FCE7F3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 110 138 L 130 138 L 138 130 L 138 110" fill="none" stroke="#FCE7F3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Tactical corner laser nodes & cardinal visor bars */}
      <rect x="15" y="15" width="5.5" height="5.5" rx="1" fill="#FACC15" />
      <rect x="127.5" y="15" width="5.5" height="5.5" rx="1" fill="#22D3EE" />
      <rect x="15" y="127.5" width="5.5" height="5.5" rx="1" fill="#EC4899" />
      <rect x="127.5" y="127.5" width="5.5" height="5.5" rx="1" fill="#FACC15" />

      {/* Sleek holographic visor nodes at N/S/E/W */}
      <rect x="61" y="7.5" width="26" height="6.5" rx="2.5" fill="#050C1F" stroke="#22D3EE" strokeWidth="1.6" />
      <rect x="67" y="9.6" width="14" height="2.4" rx="1" fill="#22D3EE" />
      <rect x="61" y="134" width="26" height="6.5" rx="2.5" fill="#050C1F" stroke="#EC4899" strokeWidth="1.6" />
      <rect x="67" y="136.1" width="14" height="2.4" rx="1" fill="#EC4899" />
      <rect x="7.5" y="63" width="6.5" height="22" rx="2.5" fill="#050C1F" stroke="#22D3EE" strokeWidth="1.5" />
      <rect x="134" y="63" width="6.5" height="22" rx="2.5" fill="#050C1F" stroke="#EC4899" strokeWidth="1.5" />
    </>
  );
}
