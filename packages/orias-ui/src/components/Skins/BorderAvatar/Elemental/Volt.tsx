import type { ReactNode } from 'react';
import { Star4, type FrameArtProps } from '../shared';

function buildLightningRingPath(baseR: number, jaggedness: number, segments: number, seed: number): string {
  const parts: string[] = [];
  for (let i = 0; i < segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2;
    const jitter = Math.sin(i * 3.7 + seed) * Math.cos(i * 2.1 + seed * 1.3);
    const r = baseR + jitter * jaggedness;
    const x = (74 + Math.cos(theta) * r).toFixed(1);
    const y = (74 + Math.sin(theta) * r).toFixed(1);
    parts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return `${parts.join(' ')} Z`;
}

const VOLT_ARC_GOLD = buildLightningRingPath(56.5, 5.2, 48, 0.6);
const VOLT_ARC_CYAN = buildLightningRingPath(57.8, 5.6, 44, 2.4);

export function VoltArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vlt-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-vlt-arc`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <linearGradient id={`${uid}-vlt-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="48%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FACC15" />
        </linearGradient>
        <linearGradient id={`${uid}-vlt-core`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#08112E" />
          <stop offset="45%" stopColor="#1D4ED8" />
          <stop offset="82%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FACC15" />
        </linearGradient>
      </defs>

      {/* High-voltage storm electromagnetic ionization halo */}
      <circle
        cx="74"
        cy="74"
        r="55.5"
        fill="none"
        stroke={`url(#${uid}-vlt-halo)`}
        strokeWidth="12"
        opacity="0.68"
        filter={`url(#${uid}-vlt-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Fractal jagged Tesla lightning wreath (electric gold + electric cyan crackling arcs) */}
      <g filter={`url(#${uid}-vlt-arc)`} className={animated ? 'orias-fx-zap-1' : undefined}>
        <path d={VOLT_ARC_GOLD} fill="none" stroke="#FACC15" strokeWidth="3.2" strokeLinejoin="miter" />
      </g>
      <path d={VOLT_ARC_GOLD} fill="none" stroke="#FEF9C3" strokeWidth="1.4" strokeLinejoin="miter" className={animated ? 'orias-fx-zap-1' : undefined} />

      <g filter={`url(#${uid}-vlt-arc)`} className={animated ? 'orias-fx-zap-2' : undefined}>
        <path d={VOLT_ARC_CYAN} fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinejoin="miter" />
      </g>
      <path d={VOLT_ARC_CYAN} fill="none" stroke="#E0F2FE" strokeWidth="1.3" strokeLinejoin="miter" className={animated ? 'orias-fx-zap-2' : undefined} />

      {/* 4 Grand forked high-voltage lightning bolts discharging sharply outward at all 4 diagonals */}
      <g className={animated ? 'orias-fx-zap-1' : undefined}>
        {/* Top-left forked thunderbolt */}
        <path
          d="M 41 34 L 27 25 L 31 19 L 11 8 M 27 25 L 15 31 L 7 28"
          fill="none"
          stroke="#FACC15"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 41 34 L 27 25 L 31 19 L 11 8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-right forked thunderbolt */}
        <path
          d="M 107 114 L 121 123 L 117 129 L 137 140 M 121 123 L 133 117 L 141 120"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 107 114 L 121 123 L 117 129 L 137 140"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className={animated ? 'orias-fx-zap-2' : undefined}>
        {/* Top-right forked thunderbolt */}
        <path
          d="M 107 34 L 121 25 L 117 19 L 137 8 M 121 25 L 133 31 L 141 28"
          fill="none"
          stroke="#FACC15"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 107 34 L 121 25 L 117 19 L 137 8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-left forked thunderbolt */}
        <path
          d="M 41 114 L 27 123 L 31 129 L 11 140 M 27 123 L 15 117 L 7 120"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 41 114 L 27 123 L 31 129 L 11 140"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Storm-navy & electric-gold plasma core rim with high-speed overcharge currents */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-vlt-core)`} strokeWidth="4" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="2.6"
        strokeDasharray="26 40 10 52"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.4"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.9"
        strokeDasharray="18 48 8 64"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Crown blazing thunder-star spark & cardinal discharge sparks */}
      <Star4 cx={74} cy={13} r={7.5} fill="#FEF08A" stroke="#0284C7" strokeWidth={1.2} className={animated ? 'orias-fx-zap-1' : undefined} />
      <Star4 cx={74} cy={135} r={5.5} fill="#38BDF8" stroke="#08112E" strokeWidth={1} className={animated ? 'orias-fx-zap-2' : undefined} />
      <circle cx="13" cy="74" r="2.8" fill="#FEF08A" className={animated ? 'orias-fx-zap-2' : undefined} />
      <circle cx="135" cy="74" r="2.8" fill="#38BDF8" className={animated ? 'orias-fx-zap-1' : undefined} />
    </>
  );
}
