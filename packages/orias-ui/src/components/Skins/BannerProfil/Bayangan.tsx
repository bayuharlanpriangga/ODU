import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from './shared';

export function UmbraBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-umb-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <linearGradient id={`${uid}-umb-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#04020A" />
          <stop offset="48%" stopColor="#1B0A38" />
          <stop offset="82%" stopColor="#3B0D7A" />
          <stop offset="100%" stopColor="#080314" />
        </linearGradient>
        <radialGradient id={`${uid}-umb-rift`} cx="74%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.6" />
          <stop offset="42%" stopColor="#7C3AED" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#04020A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-umb-mist`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#070212" stopOpacity="0.96" />
          <stop offset="60%" stopColor="#4C1D95" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-umb-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-umb-rift)`} />

      {/* Atmospheric billowing royal-violet shadow mist waves */}
      <g filter={`url(#${uid}-umb-glow)`} className={animated ? 'orias-banner-drift' : undefined}>
        <path
          d="M -60 225 C 200 120, 460 270, 760 165 C 960 95, 1100 205, 1260 140 L 1260 320 L -60 320 Z"
          fill={`url(#${uid}-umb-mist)`}
        />
      </g>
      <path
        d="M 0 262 C 260 188, 520 296, 820 220 C 1000 175, 1120 245, 1200 208 L 1200 320 L 0 320 Z"
        fill="#06020E"
        opacity="0.92"
      />

      {/* Flowing lavender-violet void energy streams */}
      <path
        d="M 0 185 Q 320 96 640 175 T 1200 128"
        fill="none"
        stroke="#C4B5FD"
        strokeWidth="3.5"
        strokeDasharray="78 58"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Grand Royal-Purple Void Eclipse Singularity (100% synced with Umbra Border & BubbleChat — ZERO red!) */}
      <g transform="translate(885 160)">
        <circle r="126" fill="#7C3AED" opacity="0.24" filter={`url(#${uid}-umb-glow)`} />
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="118" fill="none" stroke="#8B5CF6" strokeWidth="4.8" strokeDasharray="72 28" opacity="0.9" />
          <circle r="96" fill="none" stroke="#DDD6FE" strokeWidth="2.8" strokeDasharray="44 26" opacity="0.86" />
        </g>
        <circle r="76" fill="#06020E" stroke="#C4B5FD" strokeWidth="3.2" />
        <path d="M 18 -64 A 66 66 0 1 0 58 34 A 52 52 0 1 1 18 -64 Z" fill="#7C3AED" opacity="0.92" />
      </g>

      {/* Rising glowing amethyst & lavender shadow embers */}
      <circle cx="240" cy="210" r="5" fill="#C4B5FD" className={animated ? 'orias-bn-ember-1' : undefined} />
      <circle cx="520" cy="195" r="6" fill="#A78BFA" className={animated ? 'orias-bn-ember-2' : undefined} />
      <circle cx="1095" cy="185" r="5.5" fill="#DDD6FE" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={210} cy={90} r={11} fill="#DDD6FE" stroke="#4C1D95" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={490} cy={145} r={9} fill="#A78BFA" stroke="#1B0A38" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function NightmareBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-nm-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-nm-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070109" />
          <stop offset="50%" stopColor="#450A0A" />
          <stop offset="85%" stopColor="#1E0626" />
          <stop offset="100%" stopColor="#070109" />
        </linearGradient>
        <radialGradient id={`${uid}-nm-aura`} cx="73%" cy="50%" r="44%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#070109" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-nm-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-nm-aura)`} />
      {/* Wicked barbed nightmare briars */}
      <path d="M0 58 C240 120, 480 20, 760 88 C940 130, 1080 50, 1200 72" stroke="#050106" strokeWidth="13" />
      <path d="M0 58 C240 120, 480 20, 760 88 C940 130, 1080 50, 1200 72" stroke="#EF4444" strokeWidth="2.8" opacity="0.82" />
      <path d="M0 268 C260 220, 520 300, 820 245 C1000 212, 1110 272, 1200 250" stroke="#050106" strokeWidth="11" />
      {/* Colossal menacing Crimson Abyssal Eye with smooth sinister glow breath (zero blinking!) */}
      <g transform="translate(880 162)">
        <ellipse rx="158" ry="86" fill="#DC2626" opacity="0.28" filter={`url(#${uid}-nm-glow)`} className={animated ? 'orias-energy-breathe' : undefined} />
        <path d="M-150 0 Q0 -102 150 0 Q0 102 -150 0 Z" fill="#070109" stroke="#EF4444" strokeWidth="4.4" />
        <circle r="50" fill="#DC2626" stroke="#7F1D1D" strokeWidth="4" />
        <circle r="34" fill="#F97316" opacity="0.55" />
        <ellipse rx="14" ry="44" fill="#050106" />
        <circle cx="16" cy="-16" r="10" fill="#FFFFFF" opacity="0.9" />
      </g>
      {/* Watching shadow eyes on left */}
      {[
        { x: 220, y: 155, s: 0.42 },
        { x: 460, y: 112, s: 0.34 },
      ].map((e, idx) => (
        <g key={idx} transform={`translate(${e.x} ${e.y}) scale(${e.s})`}>
          <path d="M-90 0 Q0 -56 90 0 Q0 56 -90 0 Z" fill="#070109" stroke="#EF4444" strokeWidth="4" />
          <circle r="28" fill="#EF4444" />
          <ellipse rx="8" ry="24" fill="#050106" />
        </g>
      ))}
    </>
  );
}

export function PhantomBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ph-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#040812" />
          <stop offset="52%" stopColor="#0F2937" />
          <stop offset="100%" stopColor="#0B1120" />
        </linearGradient>
        <radialGradient id={`${uid}-ph-mist`} cx="70%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#0E7490" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#040812" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ph-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-ph-mist)`} />
      <path d="M0 198 C220 112, 460 270, 760 155 C940 88, 1080 190, 1200 135" stroke="#5EEAD4" strokeWidth="7" opacity="0.45" className={animated ? 'orias-banner-drift' : undefined} />
      {/* Properly nested outer translate + inner floating Hitodama spirit wisps */}
      {[
        { x: 240, y: 155, s: 1.0 },
        { x: 540, y: 115, s: 0.85 },
        { x: 875, y: 156, s: 1.45 },
        { x: 1065, y: 120, s: 0.95 },
      ].map((w, idx) => (
        <g key={idx} transform={`translate(${w.x} ${w.y}) scale(${w.s})`}>
          <g className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}>
            <path d="M-24 18 C-26 -14 0 -32 -4 -56 C24 -30 30 2 15 30 C4 44 -22 38 -24 18 Z" fill="#2DD4BF" fillOpacity="0.78" stroke="#ECFEFF" strokeWidth="2.6" />
            <circle cx="0" cy="8" r="10" fill="#ECFEFF" opacity="0.92" />
          </g>
        </g>
      ))}
    </>
  );
}

export function CrimsonBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-crm-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#140106" />
          <stop offset="52%" stopColor="#6B071C" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <radialGradient id={`${uid}-crm-moon`} cx="74%" cy="48%" r="36%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#140106" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-crm-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-crm-moon)`} />
      {/* Towering Blood Moon behind gothic cathedral arches */}
      <circle cx="885" cy="152" r="98" fill="#DC2626" stroke="#FCA5A5" strokeWidth="3.5" opacity="0.88" />
      <path d="M90 320 Q90 85 255 55 Q420 85 420 320" stroke="#140106" strokeWidth="14" />
      <path d="M720 320 Q720 65 890 35 Q1060 65 1060 320" stroke="#140106" strokeWidth="16" />
      {/* Dripping glossy blood curtains from top */}
      {[150, 340, 560, 740, 1080].map((x, idx) => (
        <path
          key={x}
          d={`M${x - 16} 0 L${x + 16} 0 L${x + 11} ${75 + (idx % 3) * 35} A11 11 0 0 1 ${x - 11} ${75 + (idx % 3) * 35} Z`}
          fill="#DC2626"
          stroke="#450A0A"
          strokeWidth="2"
          opacity="0.88"
        />
      ))}
      <Star4 cx={255} cy={135} r={11} fill="#FCA5A5" stroke="#450A0A" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function MirageBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-mrg-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09061C" />
          <stop offset="35%" stopColor="#5B21B6" />
          <stop offset="68%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-mrg-bg)`} />
      <g className={animated ? 'orias-banner-drift' : undefined}>
        <polygon points="120,35 310,95 215,265 85,180" fill="#FFFFFF" fillOpacity="0.18" stroke="#E0F2FE" strokeWidth="2.8" />
        <polygon points="470,25 690,120 545,280 400,165" fill="#F472B6" fillOpacity="0.22" stroke="#FCE7F3" strokeWidth="2.8" />
        <polygon points="810,40 1055,95 940,275 750,190" fill="#22D3EE" fillOpacity="0.26" stroke="#FFFFFF" strokeWidth="3.2" />
      </g>
      <Star4 cx={260} cy={110} r={14} fill="#FFFFFF" stroke="#8B5CF6" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={920} cy={145} r={16} fill="#FDE047" stroke="#EC4899" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function DemonBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dem-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070507" />
          <stop offset="48%" stopColor="#450A0A" />
          <stop offset="82%" stopColor="#7F1D1D" />
          <stop offset="100%" stopColor="#09050A" />
        </linearGradient>
        <radialGradient id={`${uid}-dem-hell`} cx="73%" cy="55%" r="44%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#DC2626" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#070507" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-dem-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-dem-hell)`} />
      {/* Blazing forged abyssal chains */}
      <line x1="0" y1="55" x2="1200" y2="265" stroke="#09090B" strokeWidth="14" />
      <line x1="0" y1="55" x2="1200" y2="265" stroke="#F97316" strokeWidth="4.5" strokeDasharray="24 14" opacity="0.88" />
      <line x1="0" y1="265" x2="1200" y2="55" stroke="#09090B" strokeWidth="14" />
      <line x1="0" y1="265" x2="1200" y2="55" stroke="#EF4444" strokeWidth="4.5" strokeDasharray="24 14" opacity="0.88" />
      {/* Monumental twin Oni horns & hellfire seal */}
      <g transform="translate(880 175)">
        <path d="M-34 45 C-135 22 -185 -62 -145 -135 C-102 -68 -58 -42 0 -10 Z" fill="#09090B" stroke="#F97316" strokeWidth="4" />
        <path d="M34 45 C135 22 185 -62 145 -135 C102 -68 58 -42 0 -10 Z" fill="#09090B" stroke="#F97316" strokeWidth="4" />
        <polygon points="0,-32 38,14 0,60 -38,14" fill="#DC2626" stroke="#FEF08A" strokeWidth="3.5" />
        <polygon points="0,-14 18,14 0,40 -18,14" fill="#FEF08A" />
      </g>
      {[160, 360, 560, 1080].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={245 - (idx % 2) * 85}
          r={5.5}
          fill={idx % 2 === 0 ? '#FEF08A' : '#F97316'}
          className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}
        />
      ))}
    </>
  );
}
