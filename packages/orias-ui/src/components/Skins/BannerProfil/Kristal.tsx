import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from './shared';

export function MonarchBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-royal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D0B54" />
          <stop offset="48%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FFF5B8" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-royal)`} />

      {/* Flowing royal gold & sapphire tapestry energy ribbons */}
      <path d="M 0 228 Q 300 108 620 205 T 1200 118" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="6" opacity="0.52" />
      <path
        d="M 0 228 Q 300 108 620 205 T 1200 118"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="3"
        strokeDasharray="72 88"
        strokeLinecap="round"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path d="M 0 256 Q 320 144 640 232 T 1200 152" fill="none" stroke="#93D2FF" strokeWidth="3" opacity="0.48" />

      {/* Illuminated Floating Amethyst Royal Citadel Skyline */}
      <g>
        <polygon points="110,320 145,155 180,320" fill="#1A0B4D" stroke="#7C5CFF" strokeWidth="1.8" />
        <polygon points="185,320 230,104 275,320" fill="#231063" stroke="#93D2FF" strokeWidth="2" />
        <rect x="224" y="185" width="12" height="22" rx="6" fill="#FFD426" opacity="0.88" />
        <polygon points="282,320 315,176 348,320" fill="#1A0B4D" stroke="#7C5CFF" strokeWidth="1.8" />
        <polygon points="1010,320 1052,135 1094,320" fill="#231063" stroke="#93D2FF" strokeWidth="2" />
        <rect x="1046" y="205" width="12" height="24" rx="6" fill="#FFD426" opacity="0.88" />
        <polygon points="1095,320 1142,88 1190,320" fill="#1A0B4D" stroke="#FFD426" strokeWidth="2" />
      </g>

      {/* Grand Levitating 5-Spire Monarch Crystal Crown Emblem */}
      <g transform="translate(862 152)" className={animated ? 'orias-banner-rise' : undefined}>
        <circle r="108" fill="#FFD426" opacity="0.12" />
        <circle r="92" fill="none" stroke="#FFE566" strokeWidth="2.5" strokeDasharray="24 18" className={animated ? 'orias-avframe-spin' : undefined} />
        <polygon points="-92,24 -118,-44 -60,-10" fill="#93D2FF" stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="92,24 118,-44 60,-10" fill="#93D2FF" stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="-62,18 -78,-72 -24,-12" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="62,18 78,-72 24,-12" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="-40,20 0,-94 40,20 0,34" fill="#7C5CFF" stroke="#1E1148" strokeWidth="3.6" strokeLinejoin="round" />
        <polygon points="0,-90 0,30 -28,15" fill="#FFFFFF" opacity="0.32" />
        <path d="M -88 20 Q 0 -8 88 20 L 78 46 Q 0 24 -78 46 Z" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <Star4 cx={0} cy={-18} r={18} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Rising royal diamond sparkles */}
      <Star4 cx={415} cy={185} r={12} fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <Star4 cx={650} cy={210} r={11} fill="#93D2FF" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={1020} cy={175} r={13} fill="#FFF7B8" className={animated ? 'orias-bn-ember-3' : undefined} />
    </>
  );
}

export function GlacierBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-arctic`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#081E42" />
          <stop offset="45%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-aurora`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0" />
          <stop offset="22%" stopColor="#34D399" stopOpacity="0.58" />
          <stop offset="52%" stopColor="#67E8F9" stopOpacity="0.78" />
          <stop offset="78%" stopColor="#A78BFA" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-arctic)`} />

      {/* Lush Multi-Layered Undulating Aurora Borealis Curtains */}
      <g className={animated ? 'orias-banner-drift' : undefined}>
        <path d="M -60 148 Q 220 18 540 124 T 1260 68 L 1260 202 Q 920 132 540 212 T -60 228 Z" fill={`url(#${uid}-aurora)`} />
        <path d="M 40 82 Q 360 4 700 94 T 1240 38 L 1240 134 Q 880 78 520 148 T 40 142 Z" fill={`url(#${uid}-aurora)`} opacity="0.72" />
      </g>

      {/* Razor-faceted crystalline glacier mountains with specular snow slopes */}
      <polygon points="0,320 0,242 145,142 285,256 470,118 655,252 835,126 1015,244 1155,144 1200,192 1200,320" fill="#0D336B" opacity="0.84" />
      <polygon points="145,142 205,256 285,256" fill="#7DD3FC" opacity="0.34" />
      <polygon points="470,118 552,252 655,252" fill="#BAE6FD" opacity="0.42" />
      <polygon points="835,126 920,244 1015,244" fill="#E0F2FE" opacity="0.45" />
      <polyline points="0,242 145,142 285,256 470,118 655,252 835,126 1015,244 1155,144 1200,192" fill="none" stroke="#E0F2FE" strokeWidth="2.4" opacity="0.82" />

      {/* Ornate Rotating Crystal Snowflake Mandala */}
      <g transform="translate(925 130)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          {[0, 60, 120].map((deg) => (
            <line key={deg} x1="-74" y1="0" x2="74" y2="0" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" transform={`rotate(${deg})`} opacity="0.85" />
          ))}
          <polygon points="0,-48 42,-24 42,24 0,48 -42,24 -42,-24" fill="#BAE6FD" fillOpacity="0.28" stroke="#FFFFFF" strokeWidth="2.8" />
        </g>
        <Star4 cx={0} cy={0} r={18} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={2} />
      </g>

      {/* Live falling crystalline snow across the entire banner */}
      <Star4 cx={190} cy={62} r={10} fill="#FFFFFF" stroke="#1D4ED8" className={animated ? 'orias-bn-snow-1' : undefined} />
      <Star4 cx={410} cy={42} r={12} fill="#E0F2FE" stroke="#1D4ED8" className={animated ? 'orias-bn-snow-2' : undefined} />
      <Star4 cx={650} cy={56} r={11} fill="#FFFFFF" stroke="#2563EB" className={animated ? 'orias-bn-snow-3' : undefined} />
      <Star4 cx={810} cy={38} r={9} fill="#BAE6FD" stroke="#1D4ED8" className={animated ? 'orias-bn-snow-1' : undefined} />
      <Star4 cx={1095} cy={52} r={12} fill="#FFFFFF" stroke="#5227CC" className={animated ? 'orias-bn-snow-2' : undefined} />
      <circle cx="310" cy="82" r="4.5" fill="#FFFFFF" className={animated ? 'orias-bn-snow-3' : undefined} />
      <circle cx="740" cy="76" r="5" fill="#E0F2FE" className={animated ? 'orias-bn-snow-2' : undefined} />
    </>
  );
}

export function ChampionBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-arena`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#190B3D" />
          <stop offset="50%" stopColor="#431BA8" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="48%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#B47200" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-arena)`} />

      {/* Sweeping grand stadium spotlight beams */}
      <polygon points="120,320 390,0 530,0 230,320" fill="#FFD426" opacity="0.14" />
      <polygon points="560,320 790,0 950,0 710,320" fill="#FFFDF0" opacity="0.16" />
      <polygon points="920,320 1090,0 1200,0 1060,320" fill="#93D2FF" opacity="0.13" />

      {/* Royal horizon podium silhouette */}
      <path d="M 0 320 L 0 264 Q 320 228 640 268 T 1200 242 L 1200 320 Z" fill="#160836" opacity="0.72" />

      {/* Grand Double Golden Laurel Emblem & 3 Champion Stars */}
      <g transform="translate(882 158)" className={animated ? 'orias-banner-rise' : undefined}>
        <circle r="112" fill="#FFD426" opacity="0.12" />
        <circle
          r="102"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="7"
          strokeDasharray="24 14"
          className={animated ? 'orias-bn-dash-wide' : undefined}
        />
        <circle r="76" fill="#2E1065" fillOpacity="0.72" stroke="#FFD426" strokeWidth="4.2" />
        <Star4 cx={0} cy={-10} r={34} fill="#FFD426" stroke="#3B2100" strokeWidth={2.8} className={animated ? 'orias-avframe-twinkle' : undefined} />
        <Star4 cx={-54} cy={14} r={18} fill="#FFE566" stroke="#3B2100" strokeWidth={2} />
        <Star4 cx={54} cy={14} r={18} fill="#FFE566" stroke="#3B2100" strokeWidth={2} />
        <path d="M -78 62 L -46 44 L 46 44 L 78 62 L 62 86 L 0 70 L -62 86 Z" fill={`url(#${uid}-gold)`} stroke="#3B2100" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* Rising golden confetti & celebration stars */}
      <Star4 cx={210} cy={220} r={12} fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <Star4 cx={445} cy={235} r={14} fill="#FFE566" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={650} cy={210} r={11} fill="#93D2FF" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={1085} cy={225} r={13} fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <rect x="330" y="210" width="10" height="6" rx="2" fill="#FFD426" transform="rotate(24 330 210)" className={animated ? 'orias-bn-ember-2' : undefined} />
      <rect x="575" y="195" width="10" height="6" rx="2" fill="#93D2FF" transform="rotate(-18 575 195)" className={animated ? 'orias-bn-ember-3' : undefined} />
    </>
  );
}

export function VanguardBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vg-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${uid}-tech`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#040818" />
          <stop offset="48%" stopColor="#0B1330" />
          <stop offset="100%" stopColor="#260A36" />
        </linearGradient>
        <radialGradient id={`${uid}-hudcyan`} cx="24%" cy="40%" r="44%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#040818" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-hudpink`} cx="76%" cy="54%" r="44%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.44" />
          <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#040818" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-tech)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-hudcyan)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-hudpink)`} />

      {/* Cyberpunk Neon Cyan & Hot Magenta Perspective Horizon Grid */}
      <line x1="0" y1="198" x2="1200" y2="198" stroke="#22D3EE" strokeWidth="5" opacity="0.5" filter={`url(#${uid}-vg-glow)`} />
      <line x1="0" y1="198" x2="1200" y2="198" stroke="#67E8F9" strokeWidth="2.4" opacity="0.88" />
      <g stroke="#22D3EE" strokeOpacity="0.32" strokeWidth="1.6">
        {[224, 254, 288].map((y) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} />
        ))}
        {[-200, 0, 180, 360, 540, 720, 900, 1080, 1260].map((x) => (
          <line key={x} x1={600 + (x - 600) * 0.45} y1="198" x2={x} y2="320" stroke={x > 600 ? '#EC4899' : '#22D3EE'} />
        ))}
      </g>

      {/* Smooth Live Dual-Color Laser Telemetry Streams */}
      <polyline
        points="60,148 220,148 265,92 315,178 368,116 425,148 680,148"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.36"
      />
      <polyline
        points="60,148 220,148 265,92 315,178 368,116 425,148 680,148"
        fill="none"
        stroke="#EC4899"
        strokeWidth="3.8"
        strokeDasharray="74 118"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />

      {/* Grand Holographic Cyan & Magenta Targeting Reticle */}
      <g transform="translate(886 154)">
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="114" fill="none" stroke="#22D3EE" strokeWidth="4" strokeDasharray="48 18 12 18" />
        </g>
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <circle r="84" fill="none" stroke="#EC4899" strokeWidth="4.2" strokeDasharray="34 16" />
        </g>
        <polygon points="0,-56 48,-28 48,28 0,56 -48,28 -48,-28" fill="#050C1F" fillOpacity="0.65" stroke="#22D3EE" strokeWidth="3" />
        <polygon points="0,-34 29,-17 29,17 0,34 -29,17 -29,-17" fill="#EC4899" fillOpacity="0.22" stroke="#EC4899" strokeWidth="2.2" />
        <circle r="10" fill="#22D3EE" />
        <circle r="4.5" fill="#FFFFFF" />
      </g>

      {/* Sleek Cyberpunk Corner Laser Brackets */}
      <path d="M 44 74 L 44 38 L 80 38" fill="none" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 1156 246 L 1156 282 L 1120 282" fill="none" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="64" y="48" width="120" height="7" rx="3.5" fill="#22D3EE" opacity="0.82" />
      <rect x="64" y="63" width="72" height="5.5" rx="2.75" fill="#EC4899" opacity="0.85" />
    </>
  );
}

export function GeodeBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-cave`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#12062E" />
          <stop offset="50%" stopColor="#3B159E" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-quartz`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="38%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B159E" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-cave)`} />

      {/* Glowing flowing molten-gold mineral veins */}
      <path d="M 0 192 L 210 138 L 415 212 L 685 124 L 930 200 L 1200 132" fill="none" stroke="#FFD426" strokeWidth="4" opacity="0.38" />
      <path
        d="M 0 192 L 210 138 L 415 212 L 685 124 L 930 200 L 1200 132"
        fill="none"
        stroke="#FFF7B8"
        strokeWidth="3.2"
        strokeDasharray="65 95"
        strokeLinecap="round"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Left flank amethyst crystal spires */}
      <g>
        <polygon points="-10,320 42,145 104,195 92,320" fill={`url(#${uid}-quartz)`} stroke="#1E1148" strokeWidth="3.2" />
        <polygon points="42,145 48,320 -10,320" fill="#FFFFFF" opacity="0.24" />
        <polygon points="95,320 155,196 215,235 190,320" fill="#38BDF8" stroke="#1E1148" strokeWidth="2.8" />
      </g>

      {/* Right flank towering faceted crystal cathedral */}
      <g>
        <polygon points="695,320 755,95 825,138 808,320" fill={`url(#${uid}-quartz)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="755,95 764,320 695,320" fill="#FFFFFF" opacity="0.26" />
        <polygon points="818,320 895,36 974,104 946,320" fill={`url(#${uid}-quartz)`} stroke="#1E1148" strokeWidth="3.8" strokeLinejoin="round" />
        <polygon points="895,36 895,320 818,320" fill="#FFFFFF" opacity="0.32" />
        <polygon points="942,320 1032,102 1112,158 1074,320" fill="#38BDF8" stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="1032,102 1020,320 942,320" fill="#E0F2FE" opacity="0.36" />
        <polygon points="1075,320 1158,74 1218,136 1200,320" fill="#FFD426" stroke="#1E1148" strokeWidth="3.2" />
      </g>

      {/* Rising prismatic crystal dust & floating shards */}
      <polygon points="340,185 362,158 376,196 348,214" fill="#7DD3FC" stroke="#1E1148" strokeWidth="2.4" className={animated ? 'orias-bn-ember-1' : undefined} />
      <polygon points="565,205 588,184 598,218 570,228" fill="#FFD426" stroke="#1E1148" strokeWidth="2.4" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={485} cy={135} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={825} cy={64} r={15} fill="#FFFFFF" stroke="#5227CC" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
