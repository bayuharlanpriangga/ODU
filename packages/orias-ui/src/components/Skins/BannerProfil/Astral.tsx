import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from './shared';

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

export function AstrolabeBanner({ uid, animated }: BannerArtProps): ReactNode {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0D0824" />
          <stop offset="48%" stopColor="#261768" />
          <stop offset="100%" stopColor="#1B3E7A" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="73%" cy="52%" r="44%">
          <stop offset="0%" stopColor="#FFD426" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#49A6F2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0D0824" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-brass`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="48%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-sky)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-glow)`} />

      {/* Illuminated flowing zodiacal constellation map across left & center */}
      <g stroke="#93D2FF" strokeWidth="1.8" strokeOpacity="0.48" fill="none">
        <polyline points="82,92 195,54 308,128 438,76 555,152 430,228 308,128" />
        <polyline points="195,54 265,212 140,248" />
        <polyline points="555,152 670,96" strokeDasharray="6 6" />
      </g>
      <polyline
        points="82,92 195,54 308,128 438,76 555,152 670,96"
        fill="none"
        stroke="#FFD426"
        strokeWidth="2.8"
        strokeDasharray="48 140"
        strokeLinecap="round"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      {[
        [82, 92], [195, 54], [308, 128], [438, 76], [555, 152], [430, 228], [265, 212],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i % 2 === 0 ? 6 : 4.2} fill={i % 2 === 0 ? '#FFD426' : '#93D2FF'} stroke="#1E1148" strokeWidth="1.4" />
        </g>
      ))}

      {/* Grand Multi-Tiered Rotating Brass & Sapphire Astrolabe Observatory */}
      <g transform="translate(880 162)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <circle r="146" fill="none" stroke="#1E1148" strokeWidth="10" />
          <circle r="146" fill="none" stroke={`url(#${uid}-brass)`} strokeWidth="6" />
          <circle r="126" fill="none" stroke="#93D2FF" strokeWidth="2" strokeDasharray="8 6" opacity="0.72" />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="0"
              y1={deg % 30 === 0 ? -146 : -140}
              x2="0"
              y2="-128"
              stroke={deg % 30 === 0 ? '#FFD426' : '#93D2FF'}
              strokeWidth={deg % 30 === 0 ? 3 : 1.4}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="96" fill="#1E1148" fillOpacity="0.32" stroke={`url(#${uid}-brass)`} strokeWidth="5" />
          <polygon points="0,-96 68,0 0,96 -68,0" fill="none" stroke="#FFD426" strokeWidth="2.2" opacity="0.72" />
          <polygon points="0,-96 68,0 0,96 -68,0" fill="none" stroke="#93D2FF" strokeWidth="1.8" opacity="0.6" transform="rotate(45)" />
          <circle cx="28" cy="-24" r="52" fill="none" stroke="#93D2FF" strokeWidth="2.4" opacity="0.78" />
        </g>
        {/* Cardinal compass diamonds */}
        {[0, 90, 180, 270].map((deg) => (
          <polygon key={deg} points="0,-162 10,-144 0,-130 -10,-144" fill="#FFD426" stroke="#1E1148" strokeWidth="2" transform={`rotate(${deg})`} />
        ))}
        <Star4 cx={0} cy={0} r={26} fill="#FFD426" stroke="#1E1148" strokeWidth={2.4} className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Sculpted golden crescent moon with rising stardust */}
      <g className={animated ? 'orias-banner-rise' : undefined}>
        <path d="M 642 46 A 40 40 0 1 0 688 106 A 29 29 0 1 1 642 46 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="2.8" />
        <Star4 cx={664} cy={76} r={11} fill="#FFFFFF" stroke="#5227CC" />
      </g>

      <Star4 cx={1112} cy={70} r={13} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={308} cy={128} r={13} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function GrimoireBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#140836" />
          <stop offset="48%" stopColor="#3F17A6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <radialGradient id={`${uid}-magic`} cx="74%" cy="50%" r="44%">
          <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#7C5CFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#140836" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-magic)`} />

      {/* Sweeping magical mana ribbons flowing horizontally */}
      <path
        d="M 0 185 Q 280 90 560 175 T 1200 135"
        fill="none"
        stroke="#93D2FF"
        strokeWidth="3.5"
        strokeDasharray="65 55"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Massive Counter-Rotating Sacred Octagram Spell Circle */}
      <g transform="translate(882 160)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <circle r="144" fill="none" stroke="#93D2FF" strokeWidth="4.5" opacity="0.9" />
          <circle r="128" fill="none" stroke="#FFD426" strokeWidth="2.6" strokeDasharray="10 10" />
          <polygon points="0,-142 100,-100 142,0 100,100 0,142 -100,100 -142,0 -100,-100" fill="#7C5CFF" fillOpacity="0.14" stroke="#C4B5FD" strokeWidth="3" />
          <polygon points="0,-142 100,-100 142,0 100,100 0,142 -100,100 -142,0 -100,-100" fill="none" stroke="#93D2FF" strokeWidth="2.4" transform="rotate(22.5)" />
        </g>
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="80" fill="#1E1148" fillOpacity="0.35" stroke="#FFD426" strokeWidth="3.6" />
          <polygon points="0,-78 68,39 -68,39" fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.82" />
          <polygon points="0,78 68,-39 -68,-39" fill="none" stroke="#93D2FF" strokeWidth="2.4" opacity="0.82" />
        </g>
        <Star4 cx={0} cy={0} r={24} fill="#FFD426" stroke="#1E1148" strokeWidth={2.2} className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Levitating faceted crystal rune monoliths */}
      <g className={animated ? 'orias-banner-rise' : undefined}>
        <polygon points="215,52 246,120 215,196 184,120" fill="#7C5CFF" stroke="#1E1148" strokeWidth="3" />
        <polygon points="215,58 215,190 190,120" fill="#E9E0FF" opacity="0.35" />
        <Star4 cx={215} cy={120} r={10} fill="#FFD426" />

        <polygon points="485,88 510,142 485,202 460,142" fill="#38BDF8" stroke="#1E1148" strokeWidth="2.6" />
        <polygon points="485,94 485,196 465,142" fill="#FFFFFF" opacity="0.35" />

        <polygon points="1106,94 1132,152 1106,214 1080,152" fill="#7C5CFF" stroke="#1E1148" strokeWidth="2.8" />
        <polygon points="1106,100 1106,208 1086,152" fill="#E9E0FF" opacity="0.3" />
      </g>

      {/* Rising golden spell embers */}
      <circle cx="345" cy="215" r="5" fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <circle cx="645" cy="240" r="6" fill="#93D2FF" className={animated ? 'orias-bn-ember-2' : undefined} />
      <circle cx="1025" cy="235" r="5.5" fill="#FFD426" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={126} cy={78} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={395} cy={62} r={14} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function SolsticeBanner({ uid, animated }: BannerArtProps): ReactNode {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dawn`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="32%" stopColor="#C2410C" />
          <stop offset="68%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="74%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.92" />
          <stop offset="40%" stopColor="#FFD426" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sun`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="55%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-dawn)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-halo)`} />

      {/* Majestic Rotating Sunburst Corona */}
      <g transform="translate(882 172)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          {rays.map((deg) => (
            <polygon
              key={deg}
              points="0,-290 26,-92 -26,-92"
              fill="#FFFDF0"
              opacity={deg % 45 === 0 ? 0.42 : 0.2}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        <circle r="118" fill="none" stroke="#FFF7B8" strokeWidth="3" strokeDasharray="36 28" className={animated ? 'orias-bn-dash-wide' : undefined} />
        <circle r="92" fill={`url(#${uid}-sun)`} stroke="#78350F" strokeWidth="4" />
        <circle r="72" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeDasharray="12 10" opacity="0.9" />
      </g>

      {/* Multi-layered faceted sunlit crystal mountain ranges */}
      <polygon points="0,320 0,235 165,155 320,248 515,136 705,252 930,172 1100,232 1200,175 1200,320" fill="#4C1D95" opacity="0.58" />
      <polygon points="515,136 595,252 705,252" fill="#FFD426" opacity="0.34" />
      <polygon points="165,155 235,248 320,248" fill="#FBBF24" opacity="0.28" />
      <polygon points="0,320 110,224 270,278 455,198 635,282 860,214 1055,274 1200,218 1200,320" fill="#2A0E5C" opacity="0.82" />
      <polyline points="0,235 165,155 320,248 515,136 705,252 930,172 1100,232 1200,175" fill="none" stroke="#FFE566" strokeWidth="2.4" opacity="0.7" />

      {/* Rising sunlit sparks */}
      <Star4 cx={220} cy={180} r={10} fill="#FFF7B8" stroke="#78350F" className={animated ? 'orias-bn-ember-1' : undefined} />
      <Star4 cx={585} cy={165} r={12} fill="#FFD426" stroke="#78350F" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={1095} cy={170} r={11} fill="#FFFFFF" stroke="#B45309" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={415} cy={64} r={12} fill="#FFF7B8" stroke="#78350F" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function EclipseBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-void`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070414" />
          <stop offset="50%" stopColor="#1B0E42" />
          <stop offset="100%" stopColor="#3B159E" />
        </linearGradient>
        <radialGradient id={`${uid}-corona`} cx="74%" cy="48%" r="44%">
          <stop offset="0%" stopColor="#FFD426" stopOpacity="1" />
          <stop offset="32%" stopColor="#F59E0B" stopOpacity="0.58" />
          <stop offset="68%" stopColor="#7C3AED" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#070414" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-void)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-corona)`} />

      {/* Dramatic Total Solar Eclipse + Spinning Plasma Corona */}
      <g transform="translate(882 154)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <path d="M -195 -20 Q -76 -138 118 -96 Q 218 -46 205 42 Q 112 -58 -62 -56 Z" fill="#F59E0B" opacity="0.55" />
          <path d="M 185 28 Q 68 142 -124 98 Q -208 50 -186 -32 Q -95 62 76 60 Z" fill="#FFD426" opacity="0.45" />
        </g>
        <circle
          r="102"
          fill="none"
          stroke="#FFD426"
          strokeWidth="5"
          strokeDasharray="68 42 22 42"
          strokeLinecap="round"
          className={animated ? 'orias-bn-dash-wide' : undefined}
        />
        <circle r="86" fill="none" stroke="#FFD426" strokeWidth="10" />
        <circle r="81" fill="#090417" stroke="#FFFDF0" strokeWidth="2.8" />
        {/* Blinding Diamond Ring Burst */}
        <g className={animated ? 'orias-avframe-twinkle' : undefined}>
          <Star4 cx={59} cy={-57} r={42} fill="#FFFDF0" stroke="#F59E0B" strokeWidth={2.2} />
          <circle cx="59" cy="-57" r="12" fill="#FFD426" />
        </g>
      </g>

      {/* Jagged obsidian horizon silhouette rimmed in molten gold */}
      <polygon points="0,320 0,256 190,214 380,268 580,224 760,276 980,228 1200,258 1200,320" fill="#060312" opacity="0.92" />
      <polyline points="0,256 190,214 380,268 580,224 760,276 980,228 1200,258" fill="none" stroke="#F59E0B" strokeWidth="2.2" opacity="0.65" />

      {/* Rising solar embers */}
      <circle cx="240" cy="220" r="5" fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <circle cx="540" cy="230" r="6" fill="#F59E0B" className={animated ? 'orias-bn-ember-2' : undefined} />
      <circle cx="1095" cy="225" r="5.5" fill="#FFF7B8" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={175} cy={76} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={465} cy={112} r={10} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function YinYangBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-yy-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-yy-bg`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#020205" />
          <stop offset="48%" stopColor="#0B0B14" />
          <stop offset="52%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-yy-bg)`} />
      {/* Stark S-curve jet-black & pure-white calligraphic divide */}
      <path d="M 600 0 C 470 95, 730 225, 600 320 L 0 320 L 0 0 Z" fill="#04040A" />
      <path d="M 600 0 C 470 95, 730 225, 600 320 L 1200 320 L 1200 0 Z" fill="#FFFFFF" />
      <path d="M 600 0 C 470 95, 730 225, 600 320" fill="none" stroke="#94A3B8" strokeWidth="6" opacity="0.45" filter={`url(#${uid}-yy-glow)`} />
      <path d="M 600 0 C 470 95, 730 225, 600 320" fill="none" stroke="#CBD5E1" strokeWidth="2.6" opacity="0.85" />
      {/* Flowing calligraphic Yin & Yang chi streams */}
      <path
        d="M 0 110 Q 280 42 560 148 T 1200 105"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeDasharray="76 62"
        strokeLinecap="round"
        opacity="0.42"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path
        d="M 0 225 Q 310 155 620 220 T 1200 205"
        fill="none"
        stroke="#020205"
        strokeWidth="3.2"
        strokeDasharray="64 58"
        strokeLinecap="round"
        opacity="0.24"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      {/* Grand rotating monochrome Taiji crest with flowing dual chi halo */}
      <g transform="translate(860 160)">
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="134" fill="none" stroke="#020205" strokeWidth="3.5" strokeDasharray="64 36" opacity="0.72" />
          <circle r="122" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeDasharray="38 30" opacity="0.65" />
        </g>
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <circle r="104" fill="#FFFFFF" stroke="#020205" strokeWidth="5.5" />
          <path d="M 0 -104 A 104 104 0 0 1 0 104 A 52 52 0 0 1 0 0 A 52 52 0 0 0 0 -104 Z" fill="#020205" />
          <circle cx="0" cy="-52" r="17" fill="#020205" />
          <circle cx="0" cy="52" r="17" fill="#FFFFFF" />
        </g>
      </g>
      <Star4 cx={200} cy={84} r={12} fill="#FFFFFF" stroke="#020205" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={370} cy={224} r={9} fill="#E2E8F0" stroke="#020205" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={1080} cy={96} r={11} fill="#020205" stroke="#CBD5E1" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function ChronoBanner({ uid, animated }: BannerArtProps): ReactNode {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ch-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0C1430" />
          <stop offset="55%" stopColor="#1E2952" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <radialGradient id={`${uid}-ch-glow`} cx="72%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0C1430" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ch-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-ch-glow)`} />
      {/* Giant astronomical clockwork dial (outer translate + inner spin) */}
      <g transform="translate(860 160)">
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="136" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="16 10" opacity="0.78" />
          <circle r="104" fill="none" stroke="#93C5FD" strokeWidth="2.8" opacity="0.72" />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-118"
              x2="0"
              y2="-134"
              stroke="#FDE047"
              strokeWidth="3.8"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      </g>
      {/* Glowing golden Hourglass silhouette */}
      <g transform="translate(860 160)">
        <rect x="-48" y="-76" width="96" height="10" rx="4" fill="#FBBF24" />
        <rect x="-48" y="66" width="96" height="10" rx="4" fill="#FBBF24" />
        <path d="M-38 -66 L38 -66 L10 0 L38 66 L-38 66 L-10 0 Z" fill="#EFF6FF" fillOpacity="0.18" stroke="#FDE047" strokeWidth="3.5" />
        <path d="M-24 -54 L24 -54 L0 -12 Z" fill="#FBBF24" opacity="0.85" />
        <path d="M0 18 L28 58 L-28 58 Z" fill="#60A5FA" opacity="0.8" />
      </g>
      {/* Drifting sand motes */}
      {[160, 310, 480, 650, 1080].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={80 + (idx % 3) * 75}
          r={4 + (idx % 2) * 2}
          fill="#FDE047"
          className={animated ? 'orias-bn-ember-1' : ''}
        />
      ))}
    </>
  );
}

export function CosmicBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-cos-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B0524" />
          <stop offset="45%" stopColor="#2E1065" />
          <stop offset="78%" stopColor="#831843" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <radialGradient id={`${uid}-cos-cloud1`} cx="30%" cy="45%" r="44%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0B0524" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-cos-cloud2`} cx="76%" cy="52%" r="42%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#A855F7" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0B0524" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-cos-sky)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-cos-cloud1)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-cos-cloud2)`} />
      {/* Spiral galaxy core (outer translate + inner spin) */}
      <g transform="translate(880 156)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <ellipse rx="190" ry="62" transform="rotate(-16)" fill="none" stroke="#F472B6" strokeWidth="4.5" strokeDasharray="80 32" opacity="0.82" />
          <ellipse rx="140" ry="44" transform="rotate(-16)" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeDasharray="55 24" opacity="0.88" />
        </g>
        <circle r="24" fill="#FEF08A" opacity="0.95" />
      </g>
      {/* Constellation lines */}
      <polyline points="120,210 240,120 380,165 510,88 640,145" stroke="#E9D5FF" strokeWidth="1.6" strokeDasharray="5 6" opacity="0.55" />
      {[
        { x: 120, y: 210, r: 9, c: '#FDE047' },
        { x: 240, y: 120, r: 12, c: '#F472B6' },
        { x: 380, y: 165, r: 8, c: '#38BDF8' },
        { x: 510, y: 88, r: 11, c: '#FFFFFF' },
        { x: 1085, y: 92, r: 10, c: '#FDE047' },
      ].map((s, idx) => (
        <Star4
          key={idx}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill={s.c}
          stroke="#1E103C"
          className={animated ? (idx % 2 === 0 ? 'orias-avframe-twinkle' : 'orias-avframe-twinkle-alt') : ''}
        />
      ))}
    </>
  );
}
