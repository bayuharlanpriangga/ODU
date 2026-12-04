import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const ImpBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 14% 12%, rgba(244,63,94,0.3) 0%, transparent 48%), radial-gradient(circle at 88% 88%, rgba(147,51,234,0.3) 0%, transparent 48%), linear-gradient(145deg, #1E0715 0%, #4E061F 54%, #3B0764 100%)',
  rimGradient: 'linear-gradient(125deg, #F43F5E 0%, #FB7185 36%, #A855F7 70%, #E11D48 100%)',
  innerBorder: 'rgba(251, 113, 133, 0.4)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(244,63,94,0.58) 0%, rgba(124,58,237,0.44) 58%, transparent 82%)',
  text: '#FFF1F2',
  metaText: '#FDA4AF',
  shadow: '0 20px 44px -18px rgba(136,19,55,0.9), 0 0 26px -5px rgba(244,63,94,0.58), inset 0 1px 0 rgba(253,164,175,0.36)',
  dark: true,
  sheenColor: 'rgba(251, 113, 133, 0.34)',
  sparkA: '#FB7185',
  sparkB: '#C084FC',
};

export function ImpBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Bold curved crimson devil horns atop left & right */}
        <svg width="28" height="26" viewBox="0 0 28 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 left-4 z-20 ${wingCls}`}>
          <path d="M20 24C12 20 5 13 6 2C12 8 17 12 22 18.5L20 24Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <svg width="28" height="26" viewBox="0 0 28 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 right-4 -scale-x-100 z-20 ${wingCls}`}>
          <path d="M20 24C12 20 5 13 6 2C12 8 17 12 22 18.5L20 24Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        {/* Pointed imp tail flourish bottom-right */}
        <svg width="30" height="24" viewBox="0 0 30 24" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-3.5 z-20">
          <path d="M3 13C10 19 18 17 22 9" stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20 3L28 7L20 14L22 8.5L20 3Z" fill="#F43F5E" stroke="#FDA4AF" strokeWidth="1.1" />
        </svg>
      </>
    );
}
