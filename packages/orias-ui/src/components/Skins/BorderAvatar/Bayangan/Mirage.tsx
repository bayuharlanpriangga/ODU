import type { ReactNode } from 'react';
import { Star4, type FrameArtProps } from '../shared';

export function MirageArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-mrg-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <linearGradient id={`${uid}-mrg-anchor`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="48%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
        <linearGradient id={`${uid}-mrg-facet`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#DB2777" />
        </linearGradient>
        <linearGradient id={`${uid}-mrg-gold`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Deep indigo optical halo for crisp prism contrast */}
      <circle
        cx="74"
        cy="74"
        r="54"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="9"
        opacity="0.42"
        filter={`url(#${uid}-mrg-bloom)`}
      />

      {/* True RGB / CMY Chromatic Aberration Phantom Echo Rings shifting out of phase (NO spinning!) */}
      <g className={animated ? 'orias-energy-mirage-c' : undefined}>
        <circle
          cx="74"
          cy="74"
          r="54.2"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="3"
          strokeDasharray="68 22 44 18"
          strokeLinecap="round"
        />
        <polygon points="15,44 25,36 22,52" fill="#06B6D4" opacity="0.72" />
      </g>

      <g className={animated ? 'orias-energy-mirage-m' : undefined}>
        <circle
          cx="74"
          cy="74"
          r="54.2"
          fill="none"
          stroke="#DB2777"
          strokeWidth="3"
          strokeDasharray="52 24 60 16"
          strokeLinecap="round"
        />
        <polygon points="133,104 123,112 126,96" fill="#DB2777" opacity="0.72" />
      </g>

      <g className={animated ? 'orias-energy-mirage-y' : undefined}>
        <circle
          cx="74"
          cy="74"
          r="57.2"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="40 36 24 44"
          strokeLinecap="round"
        />
      </g>

      {/* Crisp fractured deep-indigo optical mirror anchor rim */}
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke={`url(#${uid}-mrg-anchor)`}
        strokeWidth="3.4"
      />
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeDasharray="24 48 12 64"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />

      {/* Hovering asymmetric shattered prism-glass diamond & triangle facets levitating independently */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <polygon points="74,2 84,15 74,23 64,15" fill={`url(#${uid}-mrg-facet)`} stroke="#1E1B4B" strokeWidth="1.2" />
        <polygon points="74,5 79,15 74,20" fill="#FFFFFF" opacity="0.75" />
        <polygon points="74,145 82,133 74,126 66,133" fill={`url(#${uid}-mrg-gold)`} stroke="#312E81" strokeWidth="1.1" />
      </g>

      <g className={animated ? 'orias-energy-levitate-2' : undefined}>
        <polygon points="138,34 146,54 129,48" fill={`url(#${uid}-mrg-facet)`} stroke="#312E81" strokeWidth="1.1" />
        <polygon points="9,92 22,88 18,108" fill={`url(#${uid}-mrg-gold)`} stroke="#312E81" strokeWidth="1.1" />
      </g>

      <g className={animated ? 'orias-energy-levitate-3' : undefined}>
        <polygon points="10,36 24,31 19,49" fill="#F0ABFC" stroke="#1E1B4B" strokeWidth="1.1" />
        <polygon points="139,94 127,108 124,90" fill="#67E8F9" stroke="#1E1B4B" strokeWidth="1.1" />
      </g>

      {/* Sharp optical refraction starlight glints */}
      <Star4 cx={29} cy={22} r={6.8} fill="#FFFFFF" stroke="#DB2777" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={121} cy={125} r={6.8} fill="#67E8F9" stroke="#1E1B4B" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
