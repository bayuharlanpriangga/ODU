import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from './shared';

export function NekoBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-neko`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#260A63" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-neko)`} />

      {/* Giant pastel crescent moon */}
      <path d="M 885 40 A 72 72 0 1 0 966 146 A 54 54 0 1 1 885 40 Z" fill="#FFF7B8" stroke="#1E1148" strokeWidth="3.5" />

      {/* Hanging swinging golden jingle-bell lanterns from top */}
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="650" y1="0" x2="650" y2="62" stroke="#1E1148" strokeWidth="2.5" />
        <circle cx="650" cy="76" r="16" fill="#FFD426" stroke="#1E1148" strokeWidth="2.6" />
        <line x1="636" y1="79" x2="664" y2="79" stroke="#1E1148" strokeWidth="2" />
      </g>
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="1080" y1="0" x2="1080" y2="48" stroke="#1E1148" strokeWidth="2.5" />
        <circle cx="1080" cy="60" r="13" fill="#93D2FF" stroke="#1E1148" strokeWidth="2.4" />
      </g>

      {/* Cozy starlit pastel rooftop town with lit warm windows */}
      <path d="M 0 320 L 0 248 L 145 198 L 285 248 L 285 218 L 438 176 L 585 218 L 585 256 L 765 206 L 945 256 L 1068 192 L 1200 242 L 1200 320 Z" fill="#1C0E45" opacity="0.78" />
      <rect x="415" y="232" width="18" height="22" rx="4" fill="#FFD426" opacity="0.88" />
      <rect x="444" y="232" width="18" height="22" rx="4" fill="#FFD426" opacity="0.88" />
      <rect x="1062" y="240" width="18" height="24" rx="4" fill="#FBCFE8" opacity="0.88" />

      {/* Cute rooftop cat silhouette with twitching ears & golden bell */}
      <g transform="translate(882 184)">
        <g className={animated ? 'orias-fx-ear-l' : undefined}>
          <polygon points="-30,12 -40,-26 -10,-6" fill="#2B0E63" stroke="#F9A8D4" strokeWidth="2.8" strokeLinejoin="round" />
        </g>
        <g className={animated ? 'orias-fx-ear-r' : undefined}>
          <polygon points="30,12 40,-26 10,-6" fill="#2B0E63" stroke="#F9A8D4" strokeWidth="2.8" strokeLinejoin="round" />
        </g>
        <circle cy="20" r="34" fill="#2B0E63" stroke="#F9A8D4" strokeWidth="2.8" />
        <circle cx="-12" cy="18" r="4.8" fill="#FFD426" />
        <circle cx="12" cy="18" r="4.8" fill="#FFD426" />
        <circle cx="0" cy="54" r="11" fill="#FFD426" stroke="#1E1148" strokeWidth="2.4" />
      </g>

      {/* Cute paw-print constellation & rising sparkles */}
      <g fill="#FBCFE8" opacity="0.62">
        <circle cx="465" cy="108" r="14" />
        <circle cx="447" cy="88" r="5.5" />
        <circle cx="465" cy="82" r="5.5" />
        <circle cx="483" cy="88" r="5.5" />
      </g>
      <Star4 cx={215} cy={84} r={13} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={735} cy={128} r={11} fill="#93D2FF" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={1125} cy={104} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function SeraphBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="44%" stopColor="#49A6F2" />
          <stop offset="80%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-sky)`} />

      {/* Radiant volumetric diagonal heavenly sunbeams */}
      <polygon points="310,0 485,0 260,320 75,320" fill="#FFFFFF" opacity="0.2" />
      <polygon points="610,0 810,0 580,320 385,320" fill="#FFFDF0" opacity="0.24" />
      <polygon points="900,0 1085,0 865,320 695,320" fill="#FFFFFF" opacity="0.2" />

      {/* Monumental Gently Flapping 4-Tier Angelic Wings & Radiant Golden Halo */}
      <g transform="translate(882 152)">
        <g className={animated ? 'orias-fx-wing-l' : undefined}>
          <g transform="scale(-1 1)">
            <path d="M 28 -14 C 90 -82 174 -84 182 -36 C 162 -4 114 14 42 22 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M 36 16 C 104 4 158 18 148 50 C 126 68 78 62 34 46 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M 30 44 C 84 48 118 68 100 88 C 80 98 46 80 24 62 Z" fill="#BAE6FD" stroke="#3B159E" strokeWidth="2.6" strokeLinejoin="round" />
          </g>
        </g>
        <g className={animated ? 'orias-fx-wing-r' : undefined}>
          <path d="M 28 -14 C 90 -82 174 -84 182 -36 C 162 -4 114 14 42 22 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 36 16 C 104 4 158 18 148 50 C 126 68 78 62 34 46 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M 30 44 C 84 48 118 68 100 88 C 80 98 46 80 24 62 Z" fill="#BAE6FD" stroke="#3B159E" strokeWidth="2.6" strokeLinejoin="round" />
        </g>
        <g className={animated ? 'orias-banner-rise' : undefined}>
          <ellipse cx="0" cy="-72" rx="60" ry="16" fill="none" stroke="#3B2100" strokeWidth="11" />
          <ellipse cx="0" cy="-72" rx="60" ry="16" fill="none" stroke="#FFD426" strokeWidth="7" />
        </g>
        <Star4 cx={0} cy={18} r={24} fill="#FFD426" stroke="#3B159E" strokeWidth={2.2} className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Drifting luminous angel feathers floating across sky */}
      {[
        [240, 72, 'orias-bn-petal-1'],
        [495, 92, 'orias-bn-petal-2'],
        [680, 62, 'orias-bn-petal-3'],
        [1065, 112, 'orias-bn-petal-1'],
      ].map(([x, y, cls], i) => (
        <path
          key={i}
          d={`M ${x} ${y} C ${(x as number) - 12} ${(y as number) - 5} ${(x as number) - 14} ${(y as number) + 8} ${(x as number) - 2} ${(y as number) + 12} C ${(x as number) + 8} ${(y as number) + 10} ${(x as number) + 10} ${(y as number) + 2} ${x} ${y} Z`}
          fill="#FFFFFF"
          stroke="#3B159E"
          strokeWidth="1.5"
          className={animated ? (cls as string) : undefined}
        />
      ))}

      {/* Soft pearlescent cloud terrace */}
      <path d="M 0 320 L 0 274 Q 140 222 290 274 Q 440 218 600 272 Q 770 220 940 274 Q 1080 232 1200 268 L 1200 320 Z" fill="#FFFFFF" opacity="0.68" />
    </>
  );
}

export function NimbusBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dream`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="46%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id={`${uid}-arc`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="48%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-dream)`} />

      {/* Vibrant Flowing Orias 4-Color Rainbow Bridge */}
      <path d="M 280 315 A 470 305 0 0 1 1140 315" fill="none" stroke={`url(#${uid}-arc)`} strokeWidth="32" opacity="0.62" />
      <path
        d="M 318 315 A 432 272 0 0 1 1102 315"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9"
        strokeDasharray="84 68"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Swinging Golden Moon & Star Mobile */}
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="935" y1="0" x2="935" y2="74" stroke="#1E1148" strokeWidth="2.8" />
        <path d="M 948 64 A 36 36 0 1 0 910 118 A 27 27 0 1 1 948 64 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="2.8" />
      </g>
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="745" y1="0" x2="745" y2="56" stroke="#1E1148" strokeWidth="2.2" />
        <Star4 cx={745} cy={68} r={14} fill="#FFD426" />
      </g>

      {/* Stacked Billowy Drifting Cloud Banks */}
      <g className={animated ? 'orias-fx-cloud-sway' : undefined}>
        <path
          d="M -60 320 L -60 228 Q 75 156 205 220 Q 325 144 465 212 Q 595 148 735 218 Q 870 142 1015 212 Q 1125 156 1260 218 L 1260 320 Z"
          fill="#E0F2FE"
          opacity="0.65"
        />
        <path
          d="M -40 320 L -40 250 Q 60 184 175 238 Q 280 170 405 232 Q 520 176 645 238 Q 765 168 895 228 Q 1020 174 1130 232 Q 1190 202 1240 234 L 1240 320 Z"
          fill="#FFFFFF"
          stroke="#5B21B6"
          strokeWidth="3.2"
          opacity="0.96"
        />
      </g>

      <Star4 cx={225} cy={82} r={15} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={565} cy={76} r={13} fill="#FFFFFF" stroke="#5227CC" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={1095} cy={78} r={12} fill="#FFD426" />
    </>
  );
}

export function ImpBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-goth`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E0424" />
          <stop offset="48%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        <radialGradient id={`${uid}-moon`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7B8" />
          <stop offset="62%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#C026D3" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-goth)`} />

      {/* Giant Glowing Crimson-Gold Harvest Moon + Arcane Ring */}
      <g transform="translate(885 144)">
        <circle r="118" fill="none" stroke="#F472B6" strokeWidth="2.8" strokeDasharray="34 24" className={animated ? 'orias-avframe-spin' : undefined} />
        <circle r="94" fill={`url(#${uid}-moon)`} stroke="#14082E" strokeWidth="4" />
      </g>

      {/* Whimsical Twisted Gothic Crystal Spires with Glowing Windows */}
      <path d="M 0 320 L 0 245 L 112 178 L 185 262 L 298 148 L 392 268 L 560 226 L 712 274 L 1018 228 L 1128 134 L 1200 220 L 1200 320 Z" fill="#14082E" opacity="0.88" />
      <rect x="292" y="218" width="12" height="22" rx="6" fill="#FFD426" opacity="0.9" />
      <rect x="1122" y="206" width="12" height="24" rx="6" fill="#F472B6" opacity="0.9" />

      {/* Fluttering Playful Bat Swarm */}
      <g className={animated ? 'orias-fx-bat-r' : undefined} fill="#14082E">
        <path d="M 815 128 Q 842 98 872 124 Q 902 98 928 128 Q 898 126 872 146 Q 842 126 815 128 Z" />
        <path d="M 915 84 Q 934 64 952 84 Q 970 64 988 84 Q 968 82 952 96 Q 934 82 915 84 Z" />
      </g>
      <g className={animated ? 'orias-fx-bat-l' : undefined} fill="#14082E">
        <path d="M 635 108 Q 656 84 678 108 Q 700 84 720 108 Q 696 106 678 122 Q 656 106 635 108 Z" />
      </g>

      {/* Rising dark-magic magenta & citrine sparks */}
      <circle cx="245" cy="215" r="6" fill="#F472B6" className={animated ? 'orias-bn-ember-1' : undefined} />
      <circle cx="545" cy="220" r="7" fill="#FFD426" className={animated ? 'orias-bn-ember-2' : undefined} />
      <circle cx="1045" cy="205" r="6" fill="#F472B6" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={215} cy={88} r={13} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={520} cy={76} r={15} fill="#F9A8D4" stroke="#14082E" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function ArcadeBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-arc-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id={`${uid}-retro`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09051A" />
          <stop offset="52%" stopColor="#12173D" />
          <stop offset="100%" stopColor="#260A36" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="52%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <radialGradient id={`${uid}-glow-c`} cx="73%" cy="46%" r="44%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#09051A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-retro)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-glow-c)`} />

      {/* Iconic Glowing Synthwave Neon Striped Sunset */}
      <g transform="translate(882 140)">
        <circle r="106" fill="#EC4899" opacity="0.22" filter={`url(#${uid}-arc-glow)`} />
        <circle r="84" fill={`url(#${uid}-sun)`} />
        <rect x="-88" y="4" width="176" height="9" fill="#12173D" />
        <rect x="-88" y="22" width="176" height="11" fill="#12173D" />
        <rect x="-88" y="44" width="176" height="13" fill="#12173D" />
      </g>

      {/* Stepped 8-Bit Pixel Skyline & Glowing Neon Teal/Pink Perspective Laser Grid */}
      <path d="M 0 206 L 125 206 L 125 174 L 195 174 L 195 148 L 285 148 L 285 180 L 375 180 L 375 206 L 570 206 L 570 168 L 655 168 L 655 206 L 1050 206 L 1050 174 L 1135 174 L 1135 206 L 1200 206 L 1200 320 L 0 320 Z" fill="#0B0722" />
      <line x1="0" y1="206" x2="1200" y2="206" stroke="#2DD4BF" strokeWidth="6" opacity="0.45" filter={`url(#${uid}-arc-glow)`} />
      <line x1="0" y1="206" x2="1200" y2="206" stroke="#2DD4BF" strokeWidth="2.8" />
      <g stroke="#EC4899" strokeWidth="2" strokeOpacity="0.62">
        <line x1="0" y1="240" x2="1200" y2="240" />
        <line x1="0" y1="278" x2="1200" y2="278" />
        {[0, 150, 300, 450, 600, 750, 900, 1050, 1200].map((x) => (
          <line key={x} x1={600 + (x - 600) * 0.5} y1="206" x2={x} y2="320" stroke={x % 300 === 0 ? '#2DD4BF' : '#EC4899'} />
        ))}
      </g>

      {/* Smooth Levitating 8-Bit Pixel Cross Stars (1:1 match with Arcade BubbleChat emblem!) */}
      <g className={animated ? 'orias-banner-rise' : undefined}>
        <g transform="translate(500 96)">
          <rect x="-7" y="-21" width="14" height="14" fill="#FACC15" />
          <rect x="-7" y="-7" width="14" height="14" fill="#FFFFFF" />
          <rect x="-7" y="7" width="14" height="14" fill="#2DD4BF" />
          <rect x="-21" y="-7" width="14" height="14" fill="#EC4899" />
          <rect x="7" y="-7" width="14" height="14" fill="#22C55E" />
        </g>
        <g transform="translate(220 112) scale(0.75)">
          <rect x="-7" y="-21" width="14" height="14" fill="#2DD4BF" />
          <rect x="-7" y="-7" width="14" height="14" fill="#FFFFFF" />
          <rect x="-7" y="7" width="14" height="14" fill="#EC4899" />
          <rect x="-21" y="-7" width="14" height="14" fill="#FACC15" />
          <rect x="7" y="-7" width="14" height="14" fill="#2DD4BF" />
        </g>
      </g>

      {/* Smooth rising neon 8-bit pixel sparkles */}
      <rect x="355" y="138" width="14" height="14" fill="#EC4899" className={animated ? 'orias-bn-ember-1' : undefined} />
      <rect x="685" y="130" width="16" height="16" fill="#2DD4BF" className={animated ? 'orias-bn-ember-2' : undefined} />
      <rect x="1068" y="128" width="14" height="14" fill="#FACC15" className={animated ? 'orias-bn-ember-3' : undefined} />

      {/* Retro Neon Arcade Power Bar Top-Left */}
      <rect x="64" y="38" width="116" height="18" fill="#0B0722" stroke="#2DD4BF" strokeWidth="2.4" />
      <rect x="70" y="43" width="22" height="8" fill="#2DD4BF" />
      <rect x="96" y="43" width="22" height="8" fill="#38BDF8" />
      <rect x="122" y="43" width="22" height="8" fill="#EC4899" />
      <rect x="148" y="43" width="26" height="8" fill="#FACC15" />
    </>
  );
}
