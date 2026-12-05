import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const EclipseBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 84% 14%, rgba(255,212,38,0.26) 0%, transparent 44%), radial-gradient(circle at 16% 86%, rgba(139,92,246,0.28) 0%, transparent 48%), linear-gradient(145deg, #090818 0%, #1B133D 54%, #2C174E 100%)',
  rimGradient: 'linear-gradient(125deg, #FFD426 0%, #F97316 32%, #8B5CF6 68%, #FEF08A 100%)',
  innerBorder: 'rgba(255, 212, 38, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(255,212,38,0.46) 0%, rgba(109,40,217,0.48) 58%, transparent 82%)',
  text: '#F8FAFC',
  metaText: '#FDE047',
  shadow: '0 20px 44px -18px rgba(9,8,24,0.92), 0 0 26px -5px rgba(255,212,38,0.52), inset 0 1px 0 rgba(255,212,38,0.36)',
  dark: true,
  sheenColor: 'rgba(255, 212, 38, 0.3)',
  sparkA: '#FFD426',
  sparkB: '#C4B5FD',
};

export function EclipseBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Solar-eclipse blazing corona top-right */}
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${wingCls}`}>
          <circle cx="21" cy="21" r="14" stroke="#FFD426" strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="21" cy="21" r="10.5" fill="#090818" stroke="#FFD426" strokeWidth="2.4" />
          <path d="M24 12.5A8.5 8.5 0 1 0 29 24.5A6.8 6.8 0 1 1 24 12.5Z" fill="#C4B5FD" />
        </svg>
        {/* Crescent lunar filigree bottom-left */}
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20">
          <path d="M19 6C11 7 6 12 6 18C6 20.5 8 22.5 11 23C9 19 10.5 13.5 19 6Z" fill="#FFD426" stroke="#F97316" strokeWidth="1" />
        </svg>
      </>
    );
}
