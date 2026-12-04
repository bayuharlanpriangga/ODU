import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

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
