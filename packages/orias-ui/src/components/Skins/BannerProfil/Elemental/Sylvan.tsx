import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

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
