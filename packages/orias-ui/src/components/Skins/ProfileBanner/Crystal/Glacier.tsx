import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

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
