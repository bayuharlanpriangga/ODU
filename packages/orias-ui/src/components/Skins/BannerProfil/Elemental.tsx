import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from './shared';

export function SylvanBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-forest`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#043B2E" />
          <stop offset="48%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id={`${uid}-glade`} cx="74%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#043B2E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-forest)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-glade)`} />

      {/* Enchanted moonbeams filtering through canopy */}
      <polygon points="620,0 740,0 560,320 420,320" fill="#A7F3D0" opacity="0.14" />
      <polygon points="860,0 990,0 820,320 680,320" fill="#FFFDF0" opacity="0.15" />

      {/* Layered rolling enchanted crystal forest hills */}
      <path d="M 0 320 L 0 212 Q 220 144 460 220 T 960 190 T 1200 172 L 1200 320 Z" fill="#065F46" opacity="0.78" />
      <path d="M 0 320 L 0 260 Q 300 198 620 262 T 1200 220 L 1200 320 Z" fill="#033326" opacity="0.88" />

      {/* Arching crystal vine canopy framing top-right & top-left */}
      <g>
        <path d="M 740 0 Q 920 96 1200 72" fill="none" stroke="#6EE7B7" strokeWidth="6" strokeLinecap="round" />
        {[
          [820, 38, -28], [905, 64, 18], [995, 80, -14], [1088, 78, 22], [1165, 68, -20],
        ].map(([x, y, rot], idx) => (
          <path
            key={idx}
            d="M 0 0 C 18 -26 48 -22 52 0 C 35 20 14 16 0 0 Z"
            fill={idx % 2 === 0 ? '#34D399' : '#67E8F9'}
            stroke="#064E3B"
            strokeWidth="2.4"
            transform={`translate(${x} ${y}) rotate(${rot})`}
          />
        ))}
      </g>

      {/* Luminous foreground crystal lotus blossom on right */}
      <g transform="translate(920 265)">
        <path d="M 0 0 C -26 -38 -42 -12 -18 8 Z" fill="#67E8F9" stroke="#064E3B" strokeWidth="2.4" />
        <path d="M 0 0 C 26 -38 42 -12 18 8 Z" fill="#67E8F9" stroke="#064E3B" strokeWidth="2.4" />
        <path d="M 0 0 C -14 -48 14 -48 0 0 Z" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2.4" />
        <circle cy="-12" r="7" fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* 6 Wandering glowing golden fireflies dancing across the glade */}
      <circle cx="235" cy="145" r="7.5" fill="#FFD426" className={animated ? 'orias-fx-firefly-1' : undefined} />
      <circle cx="465" cy="112" r="9" fill="#FFF7B8" className={animated ? 'orias-fx-firefly-2' : undefined} />
      <circle cx="670" cy="175" r="8" fill="#FFD426" className={animated ? 'orias-fx-firefly-3' : undefined} />
      <circle cx="845" cy="155" r="9.5" fill="#FFF7B8" className={animated ? 'orias-fx-firefly-1' : undefined} />
      <circle cx="1030" cy="185" r="7" fill="#A7F3D0" className={animated ? 'orias-fx-firefly-2' : undefined} />
      <Star4 cx={740} cy={104} r={14} fill="#FFD426" stroke="#064E3B" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

function BannerSakura({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M 0 -3 C -7.5 -12 -9 -22 0 -26 C 9 -22 7.5 -12 0 -3 Z"
          fill="#FCE7F3"
          stroke="#9D174D"
          strokeWidth="1.9"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle r="5.5" fill="#FFD426" stroke="#9D174D" strokeWidth="1.6" />
    </g>
  );
}

export function SakuraBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dusk`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B1278" />
          <stop offset="42%" stopColor="#BE185D" />
          <stop offset="78%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <radialGradient id={`${uid}-moonglow`} cx="70%" cy="44%" r="36%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#BE185D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-dusk)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-moonglow)`} />

      {/* Warm luminous full dusk moon */}
      <circle cx="842" cy="134" r="78" fill="#FFFDF0" opacity="0.92" />

      {/* Distant misty hills + stylized shrine torii/pagoda silhouette */}
      <path d="M 0 320 L 0 242 Q 280 176 580 245 T 1200 206 L 1200 320 Z" fill="#500724" opacity="0.52" />
      <g fill="#3B0726" opacity="0.78">
        <path d="M 655 210 L 735 210 L 725 198 L 665 198 Z" />
        <rect x="676" y="210" width="8" height="44" />
        <rect x="706" y="210" width="8" height="44" />
        <rect x="668" y="220" width="54" height="6" />
      </g>
      <path d="M 0 320 L 0 278 Q 340 232 690 282 T 1200 252 L 1200 320 Z" fill="#3B0764" opacity="0.72" />

      {/* Dramatic gnarled sakura branches overhanging right & top-left */}
      <path d="M 1200 54 Q 1030 86 905 144 Q 825 178 730 166" fill="none" stroke="#3B0726" strokeWidth="11" strokeLinecap="round" />
      <path d="M 1035 90 Q 975 40 885 30" fill="none" stroke="#3B0726" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 0 42 Q 115 62 215 114" fill="none" stroke="#3B0726" strokeWidth="8.5" strokeLinecap="round" />

      {/* Lush 5-petal sakura blossom clusters */}
      <BannerSakura cx={1124} cy={74} scale={1.32} />
      <BannerSakura cx={1025} cy={96} scale={1.15} />
      <BannerSakura cx={936} cy={42} scale={1.0} />
      <BannerSakura cx={908} cy={146} scale={1.2} />
      <BannerSakura cx={822} cy={172} scale={0.9} />
      <BannerSakura cx={1162} cy={156} scale={0.95} />
      <BannerSakura cx={135} cy={72} scale={0.95} />
      <BannerSakura cx={210} cy={112} scale={0.78} />

      {/* 8 Live tumbling, falling sakura petals drifting across the banner */}
      {[
        [240, 72, 'orias-bn-petal-1'],
        [395, 118, 'orias-bn-petal-2'],
        [545, 58, 'orias-bn-petal-3'],
        [680, 140, 'orias-bn-petal-1'],
        [790, 76, 'orias-bn-petal-2'],
        [485, 185, 'orias-bn-petal-3'],
        [995, 175, 'orias-bn-petal-1'],
        [165, 155, 'orias-bn-petal-2'],
      ].map(([x, y, cls], idx) => (
        <path
          key={idx}
          d={`M ${x} ${y} C ${(x as number) - 10} ${(y as number) - 7} ${(x as number) - 13} ${(y as number) + 8} ${(x as number) - 2} ${(y as number) + 14} C ${(x as number) + 7} ${(y as number) + 12} ${(x as number) + 9} ${(y as number) + 4} ${x} ${y} Z`}
          fill={idx % 2 === 0 ? '#FBCFE8' : '#FCE7F3'}
          stroke="#9D174D"
          strokeWidth="1.5"
          className={animated ? (cls as string) : undefined}
        />
      ))}
    </>
  );
}

export function IgnisBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ign-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${uid}-ign-soft`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <linearGradient id={`${uid}-fire`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#140306" />
          <stop offset="42%" stopColor="#5C0D0C" />
          <stop offset="78%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <radialGradient id={`${uid}-inferno-core`} cx="74%" cy="76%" r="58%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
          <stop offset="35%" stopColor="#F97316" stopOpacity="0.6" />
          <stop offset="72%" stopColor="#DC2626" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#140306" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-flame-veil`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#F97316" stopOpacity="0.72" />
          <stop offset="86%" stopColor="#FDE047" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-flame-hot`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#FACC15" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FEF08A" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-fire)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-inferno-core)`} />

      {/* Atmospheric layered roaring plasma-flame curtains (ZERO cartoon outlines, ZERO twitching!) */}
      <g filter={`url(#${uid}-ign-glow)`} className={animated ? 'orias-banner-drift' : undefined}>
        <path
          d="M -60 320 C 90 190, 210 250, 340 155 C 470 70, 610 195, 760 88 C 885 5, 1020 130, 1260 45 L 1260 320 Z"
          fill={`url(#${uid}-flame-veil)`}
        />
      </g>
      <g filter={`url(#${uid}-ign-soft)`} className={animated ? 'orias-energy-breathe' : undefined}>
        <path
          d="M 160 320 C 310 215, 450 265, 620 175 C 760 95, 890 190, 1025 85 C 1105 30, 1170 95, 1240 60 L 1240 320 Z"
          fill={`url(#${uid}-flame-hot)`}
          opacity="0.76"
        />
      </g>

      {/* Incandescent racing solar-fire wind streams */}
      <path
        d="M 0 212 Q 290 108 610 176 T 1200 92"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="4.2"
        strokeDasharray="84 56"
        strokeLinecap="round"
        opacity="0.82"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />
      <path
        d="M 0 258 Q 340 178 700 226 T 1200 154"
        fill="none"
        stroke="#FB923C"
        strokeWidth="3"
        strokeDasharray="56 68"
        strokeLinecap="round"
        opacity="0.75"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Deep charred smoky floor anchor */}
      <path d="M 0 320 L 0 282 Q 320 245 640 284 T 1200 252 L 1200 320 Z" fill="#180406" opacity="0.72" />

      {/* Smooth soaring incandescent fire embers */}
      {[
        [185, 225, 5.5, 'orias-bn-ember-1'],
        [355, 200, 7, 'orias-bn-ember-2'],
        [530, 232, 6, 'orias-bn-ember-3'],
        [690, 188, 7.5, 'orias-bn-ember-1'],
        [835, 172, 6.5, 'orias-bn-ember-2'],
        [960, 155, 8, 'orias-bn-ember-3'],
        [1095, 170, 6.5, 'orias-bn-ember-1'],
      ].map(([x, y, r, cls], i) => (
        <circle
          key={i}
          cx={x as number}
          cy={y as number}
          r={r as number}
          fill={i % 2 === 0 ? '#FEF08A' : '#FB923C'}
          className={animated ? (cls as string) : undefined}
        />
      ))}
      <Star4 cx={945} cy={90} r={14} fill="#FEF9C3" stroke="#EA580C" strokeWidth={1.2} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={505} cy={112} r={11} fill="#FACC15" stroke="#B91C1C" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function TideBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-sea-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-sea`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#051836" />
          <stop offset="48%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
        <linearGradient id={`${uid}-crest`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#075985" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-sea)`} />

      {/* Luminous Moon Reflecting Shimmering Ripples Over Ocean */}
      <circle cx="945" cy="92" r="88" fill="#BAE6FD" opacity="0.28" filter={`url(#${uid}-sea-glow)`} />
      <circle cx="945" cy="92" r="58" fill="#F0F9FF" opacity="0.94" />
      <rect x="895" y="168" width="100" height="6" rx="3" fill="#E0F2FE" opacity="0.52" />
      <rect x="912" y="186" width="66" height="5" rx="2.5" fill="#E0F2FE" opacity="0.38" />

      {/* Smooth Flowing Aqua Current Streams */}
      <path
        d="M 0 198 Q 300 128 600 198 T 1200 175"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="4.2"
        strokeDasharray="76 54"
        strokeLinecap="round"
        opacity="0.78"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Smooth Drifting Layered Ocean Swells (ZERO twitching!) */}
      <g className={animated ? 'orias-banner-drift' : undefined}>
        <path
          d="M -60 320 L -60 226 C 140 142, 320 236, 540 182 C 740 132, 920 228, 1260 165 L 1260 320 Z"
          fill={`url(#${uid}-crest)`}
        />
        <path
          d="M -40 320 L -40 264 Q 200 212 440 266 T 900 256 T 1240 238 L 1240 320 Z"
          fill="#062142"
          opacity="0.82"
        />
      </g>

      {/* Rising Translucent Ocean Bubbles */}
      {[
        [210, 175, 9, 'orias-bn-bubble-1'],
        [370, 155, 11, 'orias-bn-bubble-2'],
        [595, 172, 10, 'orias-bn-bubble-3'],
        [755, 142, 8, 'orias-bn-bubble-1'],
        [1065, 165, 11, 'orias-bn-bubble-2'],
      ].map(([x, y, r, cls], i) => (
        <g key={i} className={animated ? (cls as string) : undefined}>
          <circle cx={x as number} cy={y as number} r={r as number} fill="#E0F2FE" fillOpacity="0.38" stroke="#E0F2FE" strokeWidth="1.8" />
          <circle cx={(x as number) - (r as number) * 0.3} cy={(y as number) - (r as number) * 0.3} r={(r as number) * 0.25} fill="#FFFFFF" />
        </g>
      ))}
      <Star4 cx={1092} cy={68} r={12} fill="#BAE6FD" stroke="#0369A1" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function VoltBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vlt-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="6.5" />
        </filter>
        <filter id={`${uid}-vlt-bolt`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="2.8" />
        </filter>
        <linearGradient id={`${uid}-storm`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#050A1F" />
          <stop offset="48%" stopColor="#122052" />
          <stop offset="100%" stopColor="#0C4A6E" />
        </linearGradient>
        <radialGradient id={`${uid}-charge`} cx="75%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.52" />
          <stop offset="48%" stopColor="#FACC15" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#050A1F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-charge2`} cx="24%" cy="34%" r="38%">
          <stop offset="0%" stopColor="#FACC15" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#050A1F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-storm)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-charge)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-charge2)`} />

      {/* Atmospheric storm-cloud silhouette banks */}
      <path d="M 0 0 L 1200 0 L 1200 84 Q 960 128 720 74 Q 460 122 210 68 Q 95 96 0 72 Z" fill="#070E29" opacity="0.72" />

      {/* High-Speed Glowing Plasma Lightning Conduits Racing Across Storm Sky */}
      <path
        d="M 0 198 L 165 152 L 235 186 L 415 112 L 505 158 L 740 86 L 830 138 L 1020 82 L 1200 112"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="8"
        strokeLinejoin="round"
        opacity="0.45"
        filter={`url(#${uid}-vlt-glow)`}
      />
      <path
        d="M 0 198 L 165 152 L 235 186 L 415 112 L 505 158 L 740 86 L 830 138 L 1020 82 L 1200 112"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2.8"
        strokeLinejoin="round"
        opacity="0.78"
      />
      <path
        d="M 0 198 L 165 152 L 235 186 L 415 112 L 505 158 L 740 86 L 830 138 L 1020 82 L 1200 112"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="4.2"
        strokeDasharray="72 96"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />

      {/* Razor-Sharp Glowing Branching Fractal Lightning Bolts (ZERO cartoon black-outline triangles!) */}
      <g filter={`url(#${uid}-vlt-bolt)`}>
        {/* Primary golden-white branching thunderbolt on right */}
        <path
          d="M 918 0 L 868 88 L 908 98 L 838 205 L 876 214 L 810 318 M 868 88 L 802 128 L 775 168 M 908 98 L 962 146 L 995 162"
          fill="none"
          stroke="#FACC15"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Secondary electric-cyan branching discharge */}
        <path
          d="M 1072 0 L 1034 78 L 1068 90 L 1012 186 L 1042 198 L 992 276 M 1034 78 L 986 112"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Left distant storm fork */}
        <path
          d="M 358 0 L 328 66 L 352 76 L 306 164 M 328 66 L 284 102"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.86"
        />
      </g>
      {/* Crisp white-hot lightning inner filament cores */}
      <path
        d="M 918 0 L 868 88 L 908 98 L 838 205 L 876 214 L 810 318"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 1072 0 L 1034 78 L 1068 90 L 1012 186 L 1042 198 L 992 276"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 358 0 L 328 66 L 352 76 L 306 164"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Luminous electrical ion sparks */}
      <Star4 cx={652} cy={132} r={12} fill="#FEF08A" stroke="#38BDF8" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={1128} cy={74} r={11} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function ZephyrBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-zph-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="50%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-zph-sky)`} />
      {/* Sweeping aero wind currents */}
      <g className={animated ? 'orias-banner-drift' : ''}>
        <path d="M-40 90 C 200 20, 420 150, 720 80 C 920 30, 1080 95, 1240 60" stroke="#ECFEFF" strokeWidth="6" strokeLinecap="round" opacity="0.72" />
        <path d="M-40 180 C 240 120, 480 250, 820 165 C 980 125, 1100 185, 1240 150" stroke="#99F6E4" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="110 34" opacity="0.82" />
        <path d="M-40 255 C 280 215, 560 290, 920 235 C 1060 215, 1140 250, 1240 230" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.6" />
      </g>
      {[210, 490, 760, 980].map((x, idx) => (
        <path
          key={x}
          d={`M${x} ${95 + (idx % 2) * 90} Q${x + 28} ${75 + (idx % 2) * 90} ${x + 22} ${112 + (idx % 2) * 90} Q${x} ${118 + (idx % 2) * 90} ${x} ${95 + (idx % 2) * 90} Z`}
          fill="#CCFBF1"
          stroke="#0F766E"
          strokeWidth="1.5"
          className={animated ? 'orias-bn-ember-2' : ''}
        />
      ))}
    </>
  );
}

export function TerraBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ter-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#291D12" />
          <stop offset="55%" stopColor="#5C3A1B" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ter-bg)`} />
      {/* Layered canyon monolith ridges */}
      <polygon points="0,320 0,210 180,145 340,215 540,120 760,210 960,115 1200,195 1200,320" fill="#3B2410" opacity="0.88" />
      <polygon points="0,320 120,235 320,185 520,248 740,175 980,240 1200,190 1200,320" fill="#1F150B" opacity="0.92" />
      {/* Floating jade & amber monolith crystals */}
      <g className={animated ? 'orias-banner-rise' : ''}>
        <polygon points="880,68 925,130 880,196 835,130" fill="#10B981" stroke="#A7F3D0" strokeWidth="3" />
        <polygon points="780,124 806,162 780,198 754,162" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2.5" />
        <polygon points="995,110 1020,148 995,184 970,148" fill="#34D399" stroke="#ECFDF5" strokeWidth="2.5" />
      </g>
      <Star4 cx={260} cy={96} r={10} fill="#FDE047" stroke="#451A03" className={animated ? 'orias-avframe-twinkle' : ''} />
      <Star4 cx={640} cy={84} r={9} fill="#6EE7B7" stroke="#064E3B" className={animated ? 'orias-avframe-twinkle-alt' : ''} />
    </>
  );
}

export function MagmaBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-mag-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-mag-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0D0607" />
          <stop offset="48%" stopColor="#3B0A0A" />
          <stop offset="100%" stopColor="#8A2A0B" />
        </linearGradient>
        <radialGradient id={`${uid}-mag-eruption`} cx="68%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.72" />
          <stop offset="38%" stopColor="#F97316" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0D0607" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-mag-vein`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="50%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-mag-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-mag-eruption)`} className={animated ? 'orias-energy-magma-pulse' : undefined} />
      {/* Volcanic jagged obsidian caldera peaks */}
      <polygon points="0,320 0,220 220,128 410,218 640,92 880,206 1060,120 1200,196 1200,320" fill="#120B0A" />
      <polygon points="0,320 110,256 320,210 530,275 760,188 990,265 1200,224 1200,320" fill="#090606" opacity="0.88" />
      {/* Blazing glowing molten lava rivers cracking through obsidian */}
      <g filter={`url(#${uid}-mag-glow)`} className={animated ? 'orias-energy-magma-pulse' : undefined}>
        <path d="M120 320 L220 208 L290 245 L410 178 L540 240 L640 125 L760 225 L940 162 L1120 262" fill="none" stroke="#F97316" strokeWidth="12" strokeLinejoin="round" />
      </g>
      <path d="M120 320 L220 208 L290 245 L410 178 L540 240 L640 125 L760 225 L940 162 L1120 262" fill="none" stroke={`url(#${uid}-mag-vein)`} strokeWidth="5.5" strokeLinejoin="round" />
      <path
        d="M120 320 L220 208 L290 245 L410 178 L540 240 L640 125 L760 225 L940 162 L1120 262"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="2.8"
        strokeDasharray="74 88"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path d="M640 125 L680 230 L620 320" fill="none" stroke="#FEF08A" strokeWidth="3.5" />
      {/* Rising lava cinders */}
      {[180, 360, 560, 740, 920, 1080].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={230 - (idx % 3) * 55}
          r={4 + (idx % 2) * 2.5}
          fill={idx % 2 === 0 ? '#FEF08A' : '#FB923C'}
          className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}
        />
      ))}
    </>
  );
}

export function VenomBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ven-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-ven-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#07150C" />
          <stop offset="52%" stopColor="#143616" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <radialGradient id={`${uid}-ven-aura`} cx="70%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#84CC16" stopOpacity="0.54" />
          <stop offset="55%" stopColor="#7E22CE" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#07150C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ven-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-ven-aura)`} />
      {/* Glowing bio-toxic emerald-acid & purple mutagen fume streams */}
      <g filter={`url(#${uid}-ven-glow)`} className={animated ? 'orias-banner-drift' : undefined}>
        <path d="M-40 245 C180 185, 380 278, 620 220 C820 170, 990 265, 1240 215 L1240 320 L-40 320 Z" fill="#22C55E" opacity="0.52" />
      </g>
      <path d="M0 262 C220 230, 440 296, 700 256 C920 225, 1080 278, 1200 252 L1200 320 L0 320 Z" fill="#15803D" opacity="0.82" />
      <path
        d="M 0 215 Q 320 148 640 212 T 1200 184"
        fill="none"
        stroke="#BEF264"
        strokeWidth="3.2"
        strokeDasharray="76 62"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path
        d="M 0 258 Q 360 198 720 245 T 1200 218"
        fill="none"
        stroke="#C084FC"
        strokeWidth="2.8"
        strokeDasharray="58 72"
        strokeLinecap="round"
        opacity="0.7"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />
      {/* Rising glossy toxic green & royal purple bubbles */}
      {[160, 320, 520, 740, 890, 1040].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={215 - (idx % 3) * 48}
          r={9 + (idx % 3) * 5}
          fill={idx % 3 === 2 ? '#A855F7' : '#84CC16'}
          fillOpacity="0.34"
          stroke={idx % 3 === 2 ? '#E9D5FF' : '#D9F99D'}
          strokeWidth="2"
          className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-3') : undefined}
        />
      ))}
    </>
  );
}

export function BlizzardBanner({ uid, animated }: BannerArtProps): ReactNode {
  const flakes = [
    { x: 180, y: 90, r: 22 },
    { x: 430, y: 180, r: 16 },
    { x: 690, y: 86, r: 24 },
    { x: 920, y: 155, r: 30 },
    { x: 1090, y: 88, r: 18 },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-blz-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3A5F" />
          <stop offset="52%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-blz-bg)`} />
      {/* Rolling snowdrifts */}
      <path d="M0 245 Q300 180 620 235 T1200 215 L1200 320 L0 320 Z" fill="#E0F2FE" opacity="0.75" />
      <path d="M0 278 Q380 230 780 275 T1200 258 L1200 320 L0 320 Z" fill="#FFFFFF" opacity="0.9" />
      {/* Sculpted geometric snowflakes (outer translate + inner twinkle) */}
      {flakes.map((f, idx) => (
        <g key={idx} transform={`translate(${f.x} ${f.y})`}>
          <g className={animated ? (idx % 2 === 0 ? 'orias-avframe-twinkle' : 'orias-avframe-twinkle-alt') : undefined}>
            <line x1={-f.r} y1="0" x2={f.r} y2="0" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1={-f.r} x2="0" y2={f.r} stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
            <line x1={-f.r * 0.7} y1={-f.r * 0.7} x2={f.r * 0.7} y2={f.r * 0.7} stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
            <line x1={f.r * 0.7} y1={-f.r * 0.7} x2={-f.r * 0.7} y2={f.r * 0.7} stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
            <circle r="4.8" fill="#FFFFFF" />
          </g>
        </g>
      ))}
    </>
  );
}
