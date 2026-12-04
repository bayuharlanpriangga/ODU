import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function CrimsonBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-crm-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#140106" />
          <stop offset="52%" stopColor="#6B071C" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <radialGradient id={`${uid}-crm-moon`} cx="74%" cy="48%" r="36%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#140106" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-crm-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-crm-moon)`} />
      {/* Towering Blood Moon behind gothic cathedral arches */}
      <circle cx="885" cy="152" r="98" fill="#DC2626" stroke="#FCA5A5" strokeWidth="3.5" opacity="0.88" />
      <path d="M90 320 Q90 85 255 55 Q420 85 420 320" stroke="#140106" strokeWidth="14" />
      <path d="M720 320 Q720 65 890 35 Q1060 65 1060 320" stroke="#140106" strokeWidth="16" />
      {/* Dripping glossy blood curtains from top */}
      {[150, 340, 560, 740, 1080].map((x, idx) => (
        <path
          key={x}
          d={`M${x - 16} 0 L${x + 16} 0 L${x + 11} ${75 + (idx % 3) * 35} A11 11 0 0 1 ${x - 11} ${75 + (idx % 3) * 35} Z`}
          fill="#DC2626"
          stroke="#450A0A"
          strokeWidth="2"
          opacity="0.88"
        />
      ))}
      <Star4 cx={255} cy={135} r={11} fill="#FCA5A5" stroke="#450A0A" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
