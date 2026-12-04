import type { ReactNode } from 'react';
import { Star4, type FrameArtProps } from '../shared';

export function YinYangArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-yy-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="3.8" />
        </filter>
        <filter id={`${uid}-yy-soft`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>
        <linearGradient id={`${uid}-yy-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#020205" />
          <stop offset="48%" stopColor="#0F172A" />
          <stop offset="52%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${uid}-yy-yin-tail`} x1="50%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#020205" stopOpacity="1" />
          <stop offset="58%" stopColor="#0F172A" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#020205" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-yy-yang-tail`} x1="50%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="60%" stopColor="#F1F5F9" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-yy-silver`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* Pure high-contrast monochrome obsidian & luminous white aura bloom */}
      <circle
        cx="74"
        cy="74"
        r="55.5"
        fill="none"
        stroke={`url(#${uid}-yy-halo)`}
        strokeWidth="12.5"
        opacity="0.7"
        filter={`url(#${uid}-yy-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Grand flowing calligraphic pure-black Yin & pure-white Yang chi ribbons chasing in balance */}
      <g className={animated ? 'orias-energy-vortex-mid' : undefined}>
        <circle cx="74" cy="74" r="69" fill="none" stroke="none" />

        {/* YIN: Sweeping calligraphic jet-black ink-chi dragon tail */}
        <path
          d="M 74 12 C 110 12 138 39 138 74 C 138 102 121 124 96 132 C 115 119 127 98 126 74 C 125 47 104 26 76 24 C 66 23 64 12 74 12 Z"
          fill={`url(#${uid}-yy-yin-tail)`}
          filter={`url(#${uid}-yy-soft)`}
        />
        <path
          d="M 76 15 C 108 16 134 42 134 74 C 134 95 123 114 106 124"
          fill="none"
          stroke={`url(#${uid}-yy-silver)`}
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* YANG: Sweeping stark-white celestial light-chi dragon tail with crisp black shadow edge */}
        <path
          d="M 74 136 C 38 136 10 109 10 74 C 10 46 27 24 52 16 C 33 29 21 50 22 74 C 23 101 44 122 72 124 C 82 125 84 136 74 136 Z"
          fill={`url(#${uid}-yy-yang-tail)`}
          stroke="#020205"
          strokeWidth="1.8"
        />
        <path
          d="M 72 133 C 40 132 14 106 14 74 C 14 53 25 34 42 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Top Yin-Head Taiji Medallion */}
        <g transform="translate(74 14)">
          <circle r="11" fill="#020205" stroke="#FFFFFF" strokeWidth="2.1" />
          <path d="M 0 -10 A 10 10 0 0 1 0 10 A 5 5 0 0 1 0 0 A 5 5 0 0 0 0 -10 Z" fill="#FFFFFF" />
          <circle cx="0" cy="-5" r="2.2" fill="#FFFFFF" />
          <circle cx="0" cy="5" r="2.2" fill="#020205" />
        </g>

        {/* Bottom Yang-Head Taiji Medallion */}
        <g transform="translate(74 134) rotate(180)">
          <circle r="11" fill="#FFFFFF" stroke="#020205" strokeWidth="2.2" />
          <path d="M 0 -10 A 10 10 0 0 1 0 10 A 5 5 0 0 1 0 0 A 5 5 0 0 0 0 -10 Z" fill="#020205" />
          <circle cx="0" cy="-5" r="2.2" fill="#020205" />
          <circle cx="0" cy="5" r="2.2" fill="#FFFFFF" />
        </g>
      </g>

      {/* Pure stark black-white split chi rim & counter-flowing monochrome energy streams */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-yy-halo)`} strokeWidth="4" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeDasharray="36 46 14 72"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.6"
        fill="none"
        stroke="#020205"
        strokeWidth="2.4"
        strokeDasharray="28 54 12 85"
        strokeLinecap="round"
        opacity="0.92"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Monochrome Yin-Yang balance stars & chi sparks */}
      <Star4 cx={20} cy={26} r={6.4} fill="#020205" stroke="#FFFFFF" strokeWidth={1.3} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={128} cy={122} r={6.4} fill="#FFFFFF" stroke="#020205" strokeWidth={1.4} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <circle cx="24" cy="110" r="2.4" fill="#FFFFFF" stroke="#020205" strokeWidth="1.1" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="124" cy="36" r="2.4" fill="#020205" stroke="#FFFFFF" strokeWidth="1.1" className={animated ? 'orias-energy-rise-2' : undefined} />
    </>
  );
}
