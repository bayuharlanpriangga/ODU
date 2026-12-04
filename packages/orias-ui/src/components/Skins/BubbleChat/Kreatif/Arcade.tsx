import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const ArcadeBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 14% 14%, rgba(236,72,153,0.24) 0%, transparent 46%), radial-gradient(circle at 88% 88%, rgba(6,182,212,0.24) 0%, transparent 46%), linear-gradient(145deg, #0D0A22 0%, #1F1349 54%, #122346 100%)',
  rimGradient: 'linear-gradient(90deg, #EC4899 0%, #FACC15 33%, #06B6D4 66%, #10B981 100%)',
  innerBorder: 'rgba(6, 182, 212, 0.48)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(236,72,153,0.52) 0%, rgba(6,182,212,0.46) 58%, transparent 82%)',
  text: '#F8FAFC',
  metaText: '#67E8F9',
  shadow: '4px 4px 0px #EC4899, 8px 8px 0px rgba(6,182,212,0.38), 0 18px 38px -16px rgba(13,10,34,0.9)',
  dark: true,
  sheenColor: 'rgba(103, 232, 249, 0.3)',
  sparkA: '#FACC15',
  sparkB: '#06B6D4',
  pixel: true,
};

export function ArcadeBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* 8-Bit pixel star top-right */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
          <rect x="11" y="2" width="6" height="6" fill="#FACC15" />
          <rect x="11" y="20" width="6" height="6" fill="#06B6D4" />
          <rect x="2" y="11" width="6" height="6" fill="#EC4899" />
          <rect x="20" y="11" width="6" height="6" fill="#10B981" />
          <rect x="8" y="8" width="12" height="12" fill="#8B5CF6" />
          <rect x="11" y="11" width="6" height="6" fill="#FFFFFF" />
        </svg>
        {/* 8-Bit pixel heart bottom-left */}
        <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
          <rect x="4" y="3" width="6" height="5" fill="#EC4899" />
          <rect x="14" y="3" width="6" height="5" fill="#EC4899" />
          <rect x="2" y="7" width="20" height="5" fill="#F472B6" />
          <rect x="5" y="12" width="14" height="4" fill="#EC4899" />
          <rect x="9" y="16" width="6" height="4" fill="#EC4899" />
        </svg>
      </>
    );
}
