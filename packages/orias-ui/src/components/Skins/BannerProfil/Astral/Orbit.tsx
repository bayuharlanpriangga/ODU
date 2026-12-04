import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function OrbitBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#120833" />
          <stop offset="42%" stopColor="#351694" />
          <stop offset="78%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#60B8FF" />
        </linearGradient>
        <radialGradient id={`${uid}-nebula`} cx="74%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FFD426" stopOpacity="0.52" />
          <stop offset="38%" stopColor="#93D2FF" stopOpacity="0.28" />
          <stop offset="72%" stopColor="#7C5CFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#120833" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-nebula-l`} cx="22%" cy="35%" r="36%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#120833" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-planet`} x1="18%" y1="10%" x2="88%" y2="90%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor="#93D2FF" />
          <stop offset="58%" stopColor="#6D4AFF" />
          <stop offset="100%" stopColor="#1E1148" />
        </linearGradient>
        <linearGradient id={`${uid}-ring`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="35%" stopColor="#93D2FF" />
          <stop offset="70%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-sky)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-nebula)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-nebula-l)`} />

      {/* Grand planetary cosmic rings with live flowing light */}
      <ellipse cx="885" cy="158" rx="480" ry="136" fill="none" stroke="#93D2FF" strokeWidth="2" strokeOpacity="0.24" transform="rotate(-14 885 158)" />
      <ellipse
        cx="885"
        cy="158"
        rx="370"
        ry="104"
        fill="none"
        stroke="#FFD426"
        strokeWidth="2.4"
        strokeDasharray="48 64 16 64"
        strokeLinecap="round"
        strokeOpacity="0.65"
        transform="rotate(-14 885 158)"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Shooting prism comets streaking across sky */}
      <g className={animated ? 'orias-bn-comet' : undefined}>
        <line x1="120" y1="68" x2="290" y2="128" stroke={`url(#${uid}-ring)`} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="180" y1="89" x2="290" y2="128" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="290" cy="128" r="8" fill="#FFD426" stroke="#1E1148" strokeWidth="2" />
      </g>
      <g className={animated ? 'orias-bn-comet-alt' : undefined}>
        <line x1="410" y1="36" x2="545" y2="84" stroke="#93D2FF" strokeWidth="4" strokeLinecap="round" />
        <circle cx="545" cy="84" r="6" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.8" />
      </g>

      {/* Distant faceted crystal mountain vista */}
      <polygon points="0,320 0,248 160,192 310,256 490,178 650,262 840,210 1020,254 1200,198 1200,320" fill="#180C3D" opacity="0.68" />
      <polygon points="490,178 565,262 650,262" fill="#7C5CFF" opacity="0.22" />
      <path d="M 0 320 L 0 284 Q 300 248 610 286 T 1200 258 L 1200 320 Z" fill="#0E0728" opacity="0.86" />

      {/* Majestic Saturn-Prism Hero Planet + Twin Rings */}
      <g className={animated ? 'orias-banner-drift' : undefined}>
        <path d="M 690 212 A 220 54 -18 0 1 1080 104" fill="none" stroke={`url(#${uid}-ring)`} strokeWidth="14" strokeLinecap="round" opacity="0.5" />
        <circle cx="885" cy="158" r="88" fill={`url(#${uid}-planet)`} stroke="#1E1148" strokeWidth="3.8" />
        {/* Crescent planet specular rim */}
        <path d="M 816 116 A 78 78 0 0 1 942 96" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.55" />
        <path d="M 822 192 Q 890 210 956 174" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
        {/* Foreground ring */}
        <path d="M 690 212 A 220 54 -18 0 1 1080 104" fill="none" stroke="#1E1148" strokeWidth="22" strokeLinecap="round" />
        <path d="M 690 212 A 220 54 -18 0 1 1080 104" fill="none" stroke={`url(#${uid}-ring)`} strokeWidth="15" strokeLinecap="round" />
        <path
          d="M 716 204 A 192 46 -18 0 1 1054 112"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeDasharray="64 46"
          strokeLinecap="round"
          className={animated ? 'orias-bn-dash-wide' : undefined}
        />
        {/* Twin moons */}
        <circle cx="726" cy="94" r="18" fill="#FFD426" stroke="#1E1148" strokeWidth="3" />
        <circle cx="720" cy="88" r="5" fill="#FFFDF0" />
        <circle cx="1055" cy="212" r="12" fill="#93D2FF" stroke="#1E1148" strokeWidth="2.5" />
      </g>

      {/* Rich twinkling starfield */}
      <Star4 cx={98} cy={62} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={455} cy={72} r={15} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={625} cy={222} r={11} fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <Star4 cx={1125} cy={64} r={14} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={312} cy={196} r={9} fill="#FFFFFF" stroke="#5227CC" />
      <circle cx="565" cy="148" r="3.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="780" cy="42" r="3" fill="#FFD426" opacity="0.9" />
      <circle cx="1015" cy="256" r="4" fill="#93D2FF" opacity="0.85" />
    </>
  );
}
