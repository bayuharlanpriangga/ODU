import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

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
