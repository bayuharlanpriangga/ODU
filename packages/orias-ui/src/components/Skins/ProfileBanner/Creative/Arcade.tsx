import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function ArcadeBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-arc-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id={`${uid}-retro`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09051A" />
          <stop offset="52%" stopColor="#12173D" />
          <stop offset="100%" stopColor="#260A36" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="52%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <radialGradient id={`${uid}-glow-c`} cx="73%" cy="46%" r="44%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#09051A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-retro)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-glow-c)`} />

      {/* Iconic Glowing Synthwave Neon Striped Sunset */}
      <g transform="translate(882 140)">
        <circle r="106" fill="#EC4899" opacity="0.22" filter={`url(#${uid}-arc-glow)`} />
        <circle r="84" fill={`url(#${uid}-sun)`} />
        <rect x="-88" y="4" width="176" height="9" fill="#12173D" />
        <rect x="-88" y="22" width="176" height="11" fill="#12173D" />
        <rect x="-88" y="44" width="176" height="13" fill="#12173D" />
      </g>

      {/* Stepped 8-Bit Pixel Skyline & Glowing Neon Teal/Pink Perspective Laser Grid */}
      <path d="M 0 206 L 125 206 L 125 174 L 195 174 L 195 148 L 285 148 L 285 180 L 375 180 L 375 206 L 570 206 L 570 168 L 655 168 L 655 206 L 1050 206 L 1050 174 L 1135 174 L 1135 206 L 1200 206 L 1200 320 L 0 320 Z" fill="#0B0722" />
      <line x1="0" y1="206" x2="1200" y2="206" stroke="#2DD4BF" strokeWidth="6" opacity="0.45" filter={`url(#${uid}-arc-glow)`} />
      <line x1="0" y1="206" x2="1200" y2="206" stroke="#2DD4BF" strokeWidth="2.8" />
      <g stroke="#EC4899" strokeWidth="2" strokeOpacity="0.62">
        <line x1="0" y1="240" x2="1200" y2="240" />
        <line x1="0" y1="278" x2="1200" y2="278" />
        {[0, 150, 300, 450, 600, 750, 900, 1050, 1200].map((x) => (
          <line key={x} x1={600 + (x - 600) * 0.5} y1="206" x2={x} y2="320" stroke={x % 300 === 0 ? '#2DD4BF' : '#EC4899'} />
        ))}
      </g>

      {/* Smooth Levitating 8-Bit Pixel Cross Stars (1:1 match with Arcade BubbleChat emblem!) */}
      <g className={animated ? 'orias-banner-rise' : undefined}>
        <g transform="translate(500 96)">
          <rect x="-7" y="-21" width="14" height="14" fill="#FACC15" />
          <rect x="-7" y="-7" width="14" height="14" fill="#FFFFFF" />
          <rect x="-7" y="7" width="14" height="14" fill="#2DD4BF" />
          <rect x="-21" y="-7" width="14" height="14" fill="#EC4899" />
          <rect x="7" y="-7" width="14" height="14" fill="#22C55E" />
        </g>
        <g transform="translate(220 112) scale(0.75)">
          <rect x="-7" y="-21" width="14" height="14" fill="#2DD4BF" />
          <rect x="-7" y="-7" width="14" height="14" fill="#FFFFFF" />
          <rect x="-7" y="7" width="14" height="14" fill="#EC4899" />
          <rect x="-21" y="-7" width="14" height="14" fill="#FACC15" />
          <rect x="7" y="-7" width="14" height="14" fill="#2DD4BF" />
        </g>
      </g>

      {/* Smooth rising neon 8-bit pixel sparkles */}
      <rect x="355" y="138" width="14" height="14" fill="#EC4899" className={animated ? 'orias-bn-ember-1' : undefined} />
      <rect x="685" y="130" width="16" height="16" fill="#2DD4BF" className={animated ? 'orias-bn-ember-2' : undefined} />
      <rect x="1068" y="128" width="14" height="14" fill="#FACC15" className={animated ? 'orias-bn-ember-3' : undefined} />

      {/* Retro Neon Arcade Power Bar Top-Left */}
      <rect x="64" y="38" width="116" height="18" fill="#0B0722" stroke="#2DD4BF" strokeWidth="2.4" />
      <rect x="70" y="43" width="22" height="8" fill="#2DD4BF" />
      <rect x="96" y="43" width="22" height="8" fill="#38BDF8" />
      <rect x="122" y="43" width="22" height="8" fill="#EC4899" />
      <rect x="148" y="43" width="26" height="8" fill="#FACC15" />
    </>
  );
}
