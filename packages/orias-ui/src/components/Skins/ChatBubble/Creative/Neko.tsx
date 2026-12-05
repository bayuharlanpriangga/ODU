import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const NekoBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 14% 12%, rgba(244,114,182,0.28) 0%, transparent 48%), radial-gradient(circle at 88% 88%, rgba(167,139,250,0.28) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #FDF2F8 48%, #F3E8FF 100%)',
  rimGradient: 'linear-gradient(125deg, #8B5CF6 0%, #F472B6 44%, #38BDF8 78%, #C084FC 100%)',
  innerBorder: 'rgba(236, 72, 153, 0.32)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(244,114,182,0.5) 0%, rgba(139,92,246,0.38) 58%, transparent 80%)',
  text: '#2E1065',
  metaText: '#9333EA',
  shadow: '0 18px 38px -18px rgba(147,51,234,0.48), 0 0 24px -6px rgba(244,114,182,0.54), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.84)',
  sparkA: '#F472B6',
  sparkB: '#A78BFA',
};

export function NekoBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Sculpted translucent crystal cat ears perched atop */}
        <svg width="28" height="23" viewBox="0 0 28 23" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 left-4 z-20 ${wingCls}`}>
          <path d="M2 21L6.5 2L24 19L2 21Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6.8 17.5L9 7.5L18.5 17L6.8 17.5Z" fill="#F472B6" />
        </svg>
        <svg width="28" height="23" viewBox="0 0 28 23" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 right-4 -scale-x-100 z-20 ${wingCls}`}>
          <path d="M2 21L6.5 2L24 19L2 21Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6.8 17.5L9 7.5L18.5 17L6.8 17.5Z" fill="#F472B6" />
        </svg>
        {/* Dangling golden bell & ribbon bottom-right */}
        <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -right-2 z-20">
          <path d="M6 7L12 10L18 7L16 12L12 10L8 12L6 7Z" fill="#F472B6" stroke="#9333EA" strokeWidth="1" />
          <circle cx="12" cy="14" r="5" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
          <path d="M9.5 15.5H14.5" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </>
    );
}
