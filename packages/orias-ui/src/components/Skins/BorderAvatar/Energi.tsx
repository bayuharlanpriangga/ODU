import type { ReactNode } from 'react';
import { SPIN_CENTER, Star4, ThickBezel, type FrameArtProps } from './shared';

export function PlasmaArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-pls-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09071C" />
          <stop offset="34%" stopColor="#06B6D4" />
          <stop offset="68%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#09071C" />
        </linearGradient>
      </defs>

      {/* High-speed dead-center electromagnetic containment arc */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#22D3EE" strokeWidth="3.2" strokeDasharray="28 18 10 18" strokeLinecap="round" />
        <circle cx="74" cy="74" r="60" fill="none" stroke="#E879F9" strokeWidth="2" strokeDasharray="16 28" strokeLinecap="round" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-pls-ring)`} outline="#07051A" width={8.4} innerGleam="#A5F3FC" />

      {/* Overcharged plasma bolt discharges top, bottom, left, right */}
      <g className={animated ? 'orias-fx-zap-1' : undefined}>
        <path d="M 14 54 L 4 38 L 19 36 L 12 18 L 30 30 L 24 44" fill="none" stroke="#22D3EE" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 134 94 L 144 110 L 129 112 L 136 130 L 118 118 L 124 104" fill="none" stroke="#E879F9" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className={animated ? 'orias-fx-zap-2' : undefined}>
        <path d="M 134 54 L 144 38 L 129 36 L 136 18 L 118 30" fill="none" stroke="#F0ABFC" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 14 94 L 4 110 L 19 112 L 12 130 L 30 118" fill="none" stroke="#67E8F9" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Armored Tesla Emitter Coils at 4 cardinal points */}
      {[
        { x: 74, y: 12, c: '#22D3EE' },
        { x: 136, y: 74, c: '#E879F9' },
        { x: 74, y: 136, c: '#22D3EE' },
        { x: 12, y: 74, c: '#E879F9' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="7" fill="#09071C" stroke={n.c} strokeWidth="2.2" />
          <circle cx={n.x} cy={n.y} r="3.2" fill="#FFFFFF" />
        </g>
      ))}
    </>
  );
}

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

export function ReactorArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-nuc-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09150A" />
          <stop offset="32%" stopColor="#4ADE80" />
          <stop offset="68%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <radialGradient id={`${uid}-nuc-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#22C55E" stopOpacity="0" />
          <stop offset="88%" stopColor="#4ADE80" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blazing Chernobyl Cherenkov outer aura */}
      <circle cx="74" cy="74" r="73" fill={`url(#${uid}-nuc-glow)`} className={animated ? 'orias-avframe-pulse' : undefined} />

      {/* Dead-center spinning fissile containment ring STRICTLY OUTSIDE avatar face (r=64) */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64.5" fill="none" stroke="#4ADE80" strokeWidth="3" strokeDasharray="24 14" />
        <circle cx="74" cy="60.5" r="0" />
        <circle cx="74" cy="9.5" r="5.5" fill="#FACC15" stroke="#052E16" strokeWidth="1.6" />
        <circle cx="130" cy="106" r="5.5" fill="#4ADE80" stroke="#052E16" strokeWidth="1.6" />
        <circle cx="18" cy="106" r="5.5" fill="#BEF264" stroke="#052E16" strokeWidth="1.6" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-nuc-ring)`} outline="#051409" width={8.4} innerGleam="#ECFCCB" />

      {/* Hazard caution stripes flowing around inner rim */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#051409"
        strokeWidth="3.2"
        strokeDasharray="10 14"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Sculpted Nuclear Radiation Trefoil Crest at top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="74" cy="15" r="12" fill="#051409" stroke="#FACC15" strokeWidth="2.2" />
        <path d="M 74 15 L 68 6.5 A 10 10 0 0 1 80 6.5 Z" fill="#FACC15" />
        <path d="M 74 15 L 84 15 A 10 10 0 0 1 79 23.5 Z" fill="#4ADE80" />
        <path d="M 74 15 L 69 23.5 A 10 10 0 0 1 64 15 Z" fill="#4ADE80" />
        <circle cx="74" cy="15" r="3" fill="#051409" stroke="#ECFCCB" strokeWidth="1.2" />
      </g>
    </>
  );
}

export function VitalisArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-vit-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="38%" stopColor="#10B981" />
          <stop offset="72%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={`${uid}-vit-wing`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
      </defs>

      {/* Radiant seraphic emerald-gold healing wings left & right */}
      <g className={animated ? 'orias-fx-wing-l' : undefined}>
        <path
          d="M 28 104 C 8 92 2 66 10 40 C 17 48 21 50 18 36 C 26 42 30 56 30 78 Z"
          fill={`url(#${uid}-vit-wing)`}
          stroke="#064E3B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      <g className={animated ? 'orias-fx-wing-r' : undefined}>
        <path
          d="M 120 104 C 140 92 146 66 138 40 C 131 48 127 50 130 36 C 122 42 118 56 118 78 Z"
          fill={`url(#${uid}-vit-wing)`}
          stroke="#064E3B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-vit-ring)`} outline="#064E3B" width={8} innerGleam="#FEFCE8" />

      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="3"
        strokeDasharray="34 46"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Luminous sacred Emerald-Gold Life Crest at top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="74" cy="14" r="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.2" />
        <rect x="71" y="6.5" width="6" height="15" rx="2" fill="#059669" />
        <rect x="66.5" y="11" width="15" height="6" rx="2" fill="#059669" />
      </g>

      {/* Rising golden healing motes */}
      <Star4 cx={20} cy={38} r={6} fill="#FDE047" stroke="#065F46" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={128} cy={38} r={6} fill="#6EE7B7" stroke="#065F46" className={animated ? 'orias-fx-ember-2' : undefined} />
      <Star4 cx={74} cy={135} r={6.5} fill="#FEF08A" stroke="#065F46" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function GravityArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-grv-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.4" />
        </filter>
        <filter id={`${uid}-grv-lens`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
        <linearGradient id={`${uid}-grv-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={`${uid}-grv-arch`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#EA580C" stopOpacity="0" />
          <stop offset="22%" stopColor="#F59E0B" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FEF9C3" stopOpacity="1" />
          <stop offset="78%" stopColor="#F59E0B" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-grv-jet`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#F59E0B" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Colossal Interstellar Black-Hole Event Horizon Bloom */}
      <circle
        cx="74"
        cy="74"
        r="57"
        fill="none"
        stroke={`url(#${uid}-grv-halo)`}
        strokeWidth="15"
        opacity="0.72"
        filter={`url(#${uid}-grv-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Inward-collapsing spacetime warp gravity rings being pulled into the black hole */}
      <circle
        cx="74"
        cy="74"
        r="59"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.6"
        strokeDasharray="36 22 12 24"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-1' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="59"
        fill="none"
        stroke="#818CF8"
        strokeWidth="2.1"
        strokeDasharray="24 28 10 32"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-2' : undefined}
      />

      {/* Twin Blazing Relativistic Polar Quasar Jets shooting diagonally out of singularity */}
      <g filter={`url(#${uid}-grv-lens)`} className={animated ? 'orias-energy-breathe' : undefined}>
        <polygon points="108,34 114,40 146,6 142,2" fill={`url(#${uid}-grv-jet)`} />
        <polygon points="40,114 34,108 2,142 6,146" fill={`url(#${uid}-grv-jet)`} />
      </g>

      {/* Authentic Gargantua Bent Gravitational-Lensing Photon Arches (curving OVER top & UNDER bottom!) */}
      <g filter={`url(#${uid}-grv-lens)`}>
        <path
          d="M 16 66 C 18 24 44 6 74 6 C 104 6 130 24 132 66 C 122 32 100 18 74 18 C 48 18 26 32 16 66 Z"
          fill={`url(#${uid}-grv-arch)`}
        />
        <path
          d="M 16 82 C 18 124 44 142 74 142 C 104 142 130 124 132 82 C 122 116 100 130 74 130 C 48 130 26 116 16 82 Z"
          fill={`url(#${uid}-grv-arch)`}
        />
      </g>
      <path d="M 30 35 C 44 16 58 10 74 10 C 90 10 104 16 118 35" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.9" />
      <path d="M 30 113 C 44 132 58 138 74 138 C 90 138 104 132 118 113" fill="none" stroke="#FEF08A" strokeWidth="1.9" strokeLinecap="round" opacity="0.86" />

      {/* Pitch-Black Event Horizon Shell + Blinding White-Gold Photon Sphere Streams */}
      <circle cx="74" cy="74" r="53" fill="none" stroke="#03020A" strokeWidth="7.5" />
      <circle cx="74" cy="74" r="51.4" fill="none" stroke="#F59E0B" strokeWidth="2.8" />
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeDasharray="42 40 16 70"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke="#818CF8"
        strokeWidth="1.8"
        strokeDasharray="24 58 12 85"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Orbiting shattered dark-indigo asteroid debris rimmed in molten gold */}
      <g className={animated ? 'orias-energy-vortex-slow' : undefined}>
        <polygon points="18,46 25,40 28,49 20,53" fill="#09071A" stroke="#FBBF24" strokeWidth="1.3" />
        <polygon points="122,96 130,93 132,103 123,105" fill="#1E1B4B" stroke="#FEF08A" strokeWidth="1.3" />
        <polygon points="122,42 128,36 132,45 124,48" fill="#09071A" stroke="#818CF8" strokeWidth="1.2" />
        <polygon points="20,98 28,95 29,105 21,106" fill="#09071A" stroke="#F59E0B" strokeWidth="1.2" />
      </g>
    </>
  );
}

export function AetherArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-aet-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="35%" stopColor="#6366F1" />
          <stop offset="72%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      {/* Dead-center spinning telekinetic levitation rune ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#38BDF8" strokeWidth="2.6" strokeDasharray="28 16 8 16" strokeLinecap="round" />
        <circle cx="74" cy="74" r="60" fill="none" stroke="#A5B4FC" strokeWidth="1.4" strokeDasharray="10 18" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-aet-ring)`} outline="#1E1B4B" width={8} innerGleam="#F0F9FF" />

      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeDasharray="30 50"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* 4 massive floating arcane monolith obelisks with glowing rune cores */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        {[
          { x: 74, y: 12 },
          { x: 136, y: 74 },
          { x: 74, y: 136 },
          { x: 12, y: 74 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <polygon points="0,-11.5 8,0 0,11.5 -8,0" fill="#EFF6FF" stroke="#312E81" strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="0,-6 4,0 0,6 -4,0" fill="#38BDF8" />
            <circle r="2" fill="#FFFFFF" />
          </g>
        ))}
      </g>

      <Star4 cx={26} cy={26} r={5.5} fill="#BAE6FD" stroke="#312E81" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={122} cy={122} r={5.5} fill="#A5B4FC" stroke="#312E81" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
