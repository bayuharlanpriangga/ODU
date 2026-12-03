import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from './shared';

export function PlasmaBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-pls-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#050314" />
          <stop offset="50%" stopColor="#3B0764" />
          <stop offset="100%" stopColor="#083344" />
        </linearGradient>
        <radialGradient id={`${uid}-pls-orb`} cx="74%" cy="50%" r="38%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#E879F9" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#050314" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-pls-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-pls-orb)`} />
      {/* High-voltage crackling plasma arcs */}
      <polyline points="0,160 180,98 290,205 470,88 620,218 810,78 960,192 1200,115" stroke="#22D3EE" strokeWidth="6" strokeLinejoin="round" />
      <polyline points="0,185 160,228 330,122 510,242 690,118 870,232 1040,108 1200,178" stroke="#E879F9" strokeWidth="4.5" strokeLinejoin="round" opacity="0.9" />
      {/* Properly nested outer translate + inner fast spinning containment rings */}
      <g transform="translate(880 158)">
        <g className={animated ? 'orias-avframe-spin-fast' : undefined}>
          <circle r="92" fill="none" stroke="#22D3EE" strokeWidth="4.5" strokeDasharray="48 22" />
          <circle r="68" fill="none" stroke="#E879F9" strokeWidth="3.5" strokeDasharray="30 24" />
        </g>
        <circle r="42" fill="#22D3EE" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="3.5" />
      </g>
    </>
  );
}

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

export function ReactorBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-nuc-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#03140A" />
          <stop offset="52%" stopColor="#14532D" />
          <stop offset="100%" stopColor="#05080D" />
        </linearGradient>
        <radialGradient id={`${uid}-nuc-core`} cx="74%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.65" />
          <stop offset="52%" stopColor="#FACC15" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#03140A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-nuc-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-nuc-core)`} />
      {/* Properly nested outer translate + inner spinning atomic reactor */}
      <g transform="translate(880 160)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <ellipse rx="156" ry="56" fill="none" stroke="#4ADE80" strokeWidth="4.5" />
          <ellipse rx="156" ry="56" transform="rotate(60)" fill="none" stroke="#FACC15" strokeWidth="4.5" />
          <ellipse rx="156" ry="56" transform="rotate(120)" fill="none" stroke="#86EFAC" strokeWidth="4.5" />
        </g>
        {/* Radiation trefoil core */}
        <circle r="38" fill="#051409" stroke="#FACC15" strokeWidth="4" />
        <path d="M 0 0 L -18 -26 A 32 32 0 0 1 18 -26 Z" fill="#FACC15" />
        <path d="M 0 0 L 32 0 A 32 32 0 0 1 16 27 Z" fill="#4ADE80" />
        <path d="M 0 0 L -16 27 A 32 32 0 0 1 -32 0 Z" fill="#4ADE80" />
        <circle r="9" fill="#051409" stroke="#ECFCCB" strokeWidth="2.5" />
      </g>
      <Star4 cx={220} cy={115} r={11} fill="#4ADE80" stroke="#052E16" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={460} cy={210} r={9} fill="#FACC15" stroke="#052E16" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function VitalisBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-vit-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="52%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-vit-bg)`} />
      <circle cx="880" cy="160" r="136" fill="#FEF08A" fillOpacity="0.24" />
      <g transform="translate(880 160)">
        <circle r="68" fill="#ECFDF5" fillOpacity="0.3" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="-13" y="-40" width="26" height="80" rx="9" fill="#FFFFFF" />
        <rect x="-40" y="-13" width="80" height="26" rx="9" fill="#FFFFFF" />
      </g>
      {[180, 360, 560, 1080].map((x, idx) => (
        <g key={x} transform={`translate(${x} ${110 + (idx % 2) * 95})`}>
          <g className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}>
            <rect x="-4" y="-14" width="8" height="28" rx="3" fill="#FEF08A" />
            <rect x="-14" y="-4" width="28" height="8" rx="3" fill="#FEF08A" />
          </g>
        </g>
      ))}
    </>
  );
}

export function GravityBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-grv-blur`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-grv-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#020108" />
          <stop offset="52%" stopColor="#16133B" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <radialGradient id={`${uid}-grv-glow`} cx="73%" cy="50%" r="46%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.72" />
          <stop offset="44%" stopColor="#6366F1" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#020108" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-grv-jet`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#FEF9C3" stopOpacity="0.96" />
          <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-grv-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-grv-glow)`} />

      {/* Warped spacetime stream lines curving inward toward singularity */}
      <path
        d="M 0 112 Q 420 135 880 160"
        fill="none"
        stroke="#818CF8"
        strokeWidth="2.4"
        strokeDasharray="64 56"
        opacity="0.6"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path
        d="M 0 228 Q 420 198 880 160"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.8"
        strokeDasharray="72 54"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />

      {/* Colossal Gargantua Black-Hole Gravitational Lensing Singularity */}
      <g transform="translate(880 160)">
        {/* Relativistic polar quasar jet */}
        <line x1="-180" y1="180" x2="180" y2="-180" stroke={`url(#${uid}-grv-jet)`} strokeWidth="14" filter={`url(#${uid}-grv-blur)`} />
        {/* Upper & lower gravitationally lensed photon arches */}
        <circle r="102" fill="none" stroke="#F59E0B" strokeWidth="18" opacity="0.58" filter={`url(#${uid}-grv-blur)`} className={animated ? 'orias-energy-breathe' : undefined} />
        <ellipse rx="116" ry="96" fill="none" stroke="#FEF08A" strokeWidth="3.2" opacity="0.88" />
        <g transform="rotate(-10)">
          <ellipse rx="240" ry="44" fill="none" stroke="#F59E0B" strokeWidth="14" opacity="0.45" filter={`url(#${uid}-grv-blur)`} />
          <ellipse rx="235" ry="42" fill="none" stroke="#FBBF24" strokeWidth="7" opacity="0.92" />
          <ellipse rx="188" ry="30" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        </g>
        <circle r="76" fill="#020108" stroke="#FEF08A" strokeWidth="3.5" />
      </g>

      {/* Drifting shattered asteroid shards pulled toward event horizon */}
      {[160, 340, 520].map((x, idx) => (
        <polygon
          key={x}
          points={`${x},${110 + idx * 35} ${x + 26},${125 + idx * 35} ${x + 10},${154 + idx * 35}`}
          fill="#1E1B4B"
          stroke="#FBBF24"
          strokeWidth="2.2"
          className={animated ? 'orias-banner-drift' : undefined}
        />
      ))}
    </>
  );
}

export function AetherBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-aet-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14123D" />
          <stop offset="52%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-aet-bg)`} />
      {[
        { x: 240, y: 155, s: 0.9 },
        { x: 560, y: 125, s: 0.78 },
        { x: 880, y: 150, s: 1.28 },
      ].map((m, idx) => (
        <g key={idx} transform={`translate(${m.x} ${m.y}) scale(${m.s})`}>
          <g className={animated ? 'orias-banner-rise' : undefined}>
            <ellipse cx="0" cy="54" rx="58" ry="14" fill="none" stroke="#E0F2FE" strokeWidth="2.8" opacity="0.75" />
            <polygon points="0,-64 38,0 0,64 -38,0" fill="#EFF6FF" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="3.2" />
            <polygon points="0,-34 18,0 0,34 -18,0" fill="#4F46E5" />
          </g>
        </g>
      ))}
      <Star4 cx={1080} cy={88} r={12} fill="#FFFFFF" stroke="#4F46E5" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
