import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function MagmaBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-mag-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-mag-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0D0607" />
          <stop offset="48%" stopColor="#3B0A0A" />
          <stop offset="100%" stopColor="#8A2A0B" />
        </linearGradient>
        <radialGradient id={`${uid}-mag-eruption`} cx="68%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.72" />
          <stop offset="38%" stopColor="#F97316" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0D0607" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-mag-vein`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="50%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-mag-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-mag-eruption)`} className={animated ? 'orias-energy-magma-pulse' : undefined} />
      {/* Volcanic jagged obsidian caldera peaks */}
      <polygon points="0,320 0,220 220,128 410,218 640,92 880,206 1060,120 1200,196 1200,320" fill="#120B0A" />
      <polygon points="0,320 110,256 320,210 530,275 760,188 990,265 1200,224 1200,320" fill="#090606" opacity="0.88" />
      {/* Blazing glowing molten lava rivers cracking through obsidian */}
      <g filter={`url(#${uid}-mag-glow)`} className={animated ? 'orias-energy-magma-pulse' : undefined}>
        <path d="M120 320 L220 208 L290 245 L410 178 L540 240 L640 125 L760 225 L940 162 L1120 262" fill="none" stroke="#F97316" strokeWidth="12" strokeLinejoin="round" />
      </g>
      <path d="M120 320 L220 208 L290 245 L410 178 L540 240 L640 125 L760 225 L940 162 L1120 262" fill="none" stroke={`url(#${uid}-mag-vein)`} strokeWidth="5.5" strokeLinejoin="round" />
      <path
        d="M120 320 L220 208 L290 245 L410 178 L540 240 L640 125 L760 225 L940 162 L1120 262"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="2.8"
        strokeDasharray="74 88"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path d="M640 125 L680 230 L620 320" fill="none" stroke="#FEF08A" strokeWidth="3.5" />
      {/* Rising lava cinders */}
      {[180, 360, 560, 740, 920, 1080].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={230 - (idx % 3) * 55}
          r={4 + (idx % 2) * 2.5}
          fill={idx % 2 === 0 ? '#FEF08A' : '#FB923C'}
          className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}
        />
      ))}
    </>
  );
}
