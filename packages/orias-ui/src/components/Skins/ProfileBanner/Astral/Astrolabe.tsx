import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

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
