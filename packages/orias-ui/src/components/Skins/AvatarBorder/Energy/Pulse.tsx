import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

function buildSonicWavePath(baseR: number, amplitude: number, cycles: number, phase = 0): string {
  const steps = 96;
  const parts: string[] = [];
  for (let i = 0; i < steps; i += 1) {
    const theta = (i / steps) * Math.PI * 2;
    const r = baseR + Math.sin(theta * cycles + phase) * amplitude;
    const x = (74 + Math.cos(theta) * r).toFixed(1);
    const y = (74 + Math.sin(theta) * r).toFixed(1);
    parts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return `${parts.join(' ')} Z`;
}

const SONIC_WAVE_PRIMARY = buildSonicWavePath(57.2, 5.2, 8, 0);
const SONIC_WAVE_HARMONIC = buildSonicWavePath(58.2, 4.6, 6, 0.9);
const SONIC_WAVE_OVERTONE = buildSonicWavePath(54.8, 3.1, 10, 0.4);

export function PulseArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-snd-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-snd-glow`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <linearGradient id={`${uid}-snd-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={`${uid}-snd-wave1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-snd-wave2`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="50%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {/* Luminous acoustic energy halo bloom */}
      <circle
        cx="74"
        cy="74"
        r="55.5"
        fill="none"
        stroke={`url(#${uid}-snd-halo)`}
        strokeWidth="11"
        opacity="0.62"
        filter={`url(#${uid}-snd-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* 3 staggered smoothly expanding concentric sonic shockwave ripples */}
      <circle
        cx="74"
        cy="74"
        r="56.5"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="2.4"
        opacity="0.88"
        filter={`url(#${uid}-snd-glow)`}
        className={animated ? 'orias-energy-ripple-1' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="56.5"
        fill="none"
        stroke="#F43F5E"
        strokeWidth="2.2"
        opacity="0.85"
        filter={`url(#${uid}-snd-glow)`}
        className={animated ? 'orias-energy-ripple-2' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="56.5"
        fill="none"
        stroke="#C084FC"
        strokeWidth="2"
        opacity="0.82"
        filter={`url(#${uid}-snd-glow)`}
        className={animated ? 'orias-energy-ripple-3' : undefined}
      />

      {/* Dual counter-rotating live sinusoidal acoustic frequency waves (standing-wave resonance) */}
      <g className={animated ? 'orias-energy-vortex-mid' : undefined} filter={`url(#${uid}-snd-glow)`}>
        <path
          d={SONIC_WAVE_HARMONIC}
          fill="none"
          stroke={`url(#${uid}-snd-wave2)`}
          strokeWidth="3.4"
          strokeLinejoin="round"
          opacity="0.9"
        />
      </g>
      <g className={animated ? 'orias-energy-vortex-fast' : undefined}>
        <path
          d={SONIC_WAVE_PRIMARY}
          fill="none"
          stroke={`url(#${uid}-snd-wave1)`}
          strokeWidth="2.8"
          strokeLinejoin="round"
          opacity="0.94"
        />
      </g>
      <g className={animated ? 'orias-energy-vortex-turbo' : undefined}>
        <path
          d={SONIC_WAVE_OVERTONE}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
          opacity="0.72"
        />
      </g>

      {/* Pure neon acoustic core rim & high-frequency soundwave streams */}
      <circle cx="74" cy="74" r="51.5" fill="none" stroke={`url(#${uid}-snd-halo)`} strokeWidth="3.2" />
      <circle
        cx="74"
        cy="74"
        r="51.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeDasharray="36 38 14 80"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="54.6"
        fill="none"
        stroke="#FDA4AF"
        strokeWidth="1.8"
        strokeDasharray="24 52 10 93"
        strokeLinecap="round"
        opacity="0.86"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />
    </>
  );
}
