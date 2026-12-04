import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function PulseBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-snd-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${uid}-snd-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#060816" />
          <stop offset="50%" stopColor="#260C54" />
          <stop offset="100%" stopColor="#701233" />
        </linearGradient>
        <radialGradient id={`${uid}-snd-aura`} cx="74%" cy="50%" r="45%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.46" />
          <stop offset="48%" stopColor="#A855F7" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#060816" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-snd-wave1`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={`${uid}-snd-wave2`} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#F43F5E" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-snd-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-snd-aura)`} />

      {/* Smooth flowing multi-layered neon acoustic oscilloscope waves (ZERO blinking rects!) */}
      <g filter={`url(#${uid}-snd-glow)`}>
        <path
          d="M 0 160 C 120 40, 240 280, 360 160 C 480 40, 600 280, 720 160 C 840 40, 960 280, 1080 160 C 1140 100, 1170 130, 1200 160"
          fill="none"
          stroke={`url(#${uid}-snd-wave1)`}
          strokeWidth="10"
          opacity="0.6"
        />
      </g>
      <path
        d="M 0 160 C 120 40, 240 280, 360 160 C 480 40, 600 280, 720 160 C 840 40, 960 280, 1080 160 C 1140 100, 1170 130, 1200 160"
        fill="none"
        stroke={`url(#${uid}-snd-wave1)`}
        strokeWidth="4.2"
        strokeDasharray="120 44"
        strokeLinecap="round"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />
      <path
        d="M 0 160 C 150 265, 300 55, 450 160 C 600 265, 750 55, 900 160 C 1050 265, 1140 110, 1200 160"
        fill="none"
        stroke={`url(#${uid}-snd-wave2)`}
        strokeWidth="3.2"
        strokeDasharray="88 54"
        strokeLinecap="round"
        opacity="0.88"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path
        d="M 0 160 Q 150 118 300 160 T 600 160 T 900 160 T 1200 160"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        opacity="0.65"
      />

      {/* Concentric Sonic Shockwave Epicenter on Right */}
      <g transform="translate(886 160)">
        <circle r="136" fill="none" stroke="#22D3EE" strokeWidth="2.8" opacity="0.52" />
        <circle r="102" fill="none" stroke="#A855F7" strokeWidth="3.2" opacity="0.68" />
        <circle r="68" fill="none" stroke="#F43F5E" strokeWidth="3.6" opacity="0.85" />
        <circle r="34" fill="#22D3EE" fillOpacity="0.24" stroke="#FFFFFF" strokeWidth="2.4" />
      </g>
    </>
  );
}
