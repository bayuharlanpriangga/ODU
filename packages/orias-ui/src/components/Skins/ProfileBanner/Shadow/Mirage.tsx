import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function MirageBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-mrg-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09061C" />
          <stop offset="35%" stopColor="#5B21B6" />
          <stop offset="68%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-mrg-bg)`} />
      <g className={animated ? 'orias-banner-drift' : undefined}>
        <polygon points="120,35 310,95 215,265 85,180" fill="#FFFFFF" fillOpacity="0.18" stroke="#E0F2FE" strokeWidth="2.8" />
        <polygon points="470,25 690,120 545,280 400,165" fill="#F472B6" fillOpacity="0.22" stroke="#FCE7F3" strokeWidth="2.8" />
        <polygon points="810,40 1055,95 940,275 750,190" fill="#22D3EE" fillOpacity="0.26" stroke="#FFFFFF" strokeWidth="3.2" />
      </g>
      <Star4 cx={260} cy={110} r={14} fill="#FFFFFF" stroke="#8B5CF6" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={920} cy={145} r={16} fill="#FDE047" stroke="#EC4899" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
