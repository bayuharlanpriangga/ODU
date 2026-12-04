import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const CosmicBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 18% 16%, rgba(236,72,153,0.3) 0%, transparent 48%), radial-gradient(circle at 86% 86%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #0B0524 0%, #3B0764 48%, #831843 80%, #1E3A8A 100%)',
  rimGradient: 'linear-gradient(125deg, #EC4899 0%, #A855F7 36%, #38BDF8 68%, #FDE047 100%)',
  innerBorder: 'rgba(244, 114, 182, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(236,72,153,0.5) 0%, rgba(56,189,248,0.4) 58%, transparent 82%)',
  text: '#FDF4FF',
  metaText: '#F472B6',
  shadow: '0 20px 44px -18px rgba(46,16,101,0.9), 0 0 26px -5px rgba(236,72,153,0.5), inset 0 1px 0 rgba(252,231,243,0.36)',
  dark: true,
  sheenColor: 'rgba(244, 114, 182, 0.34)',
  sparkA: '#F472B6',
  sparkB: '#38BDF8',
};

export function CosmicBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="46" height="34" viewBox="0 0 46 34" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
          <ellipse cx="23" cy="17" rx="19" ry="6.5" transform="rotate(-18 23 17)" stroke="#F472B6" strokeWidth="1.8" />
          <ellipse cx="23" cy="17" rx="14" ry="4.5" transform="rotate(24 23 17)" stroke="#38BDF8" strokeWidth="1.3" />
          <path d="M23 5L25.5 14.5L35 17L25.5 19.5L23 29L20.5 19.5L11 17L20.5 14.5L23 5Z" fill="#FEF08A" stroke="#7E22CE" strokeWidth="1" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
          <path d="M11 2L13.2 8.8L20 11L13.2 13.2L11 20L8.8 13.2L2 11L8.8 8.8L11 2Z" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </>
    );
}
