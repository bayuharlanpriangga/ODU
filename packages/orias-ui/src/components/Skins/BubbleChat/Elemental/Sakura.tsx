import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const SakuraBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 85% 12%, rgba(244,114,182,0.3) 0%, transparent 48%), radial-gradient(circle at 12% 88%, rgba(192,132,252,0.2) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #FDF2F8 52%, #F5E8FF 100%)',
  rimGradient: 'linear-gradient(125deg, #DB2777 0%, #F472B6 38%, #FBCFE8 68%, #A855F7 100%)',
  innerBorder: 'rgba(236, 72, 153, 0.3)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(244,114,182,0.52) 0%, rgba(192,132,252,0.34) 58%, transparent 80%)',
  text: '#500724',
  metaText: '#BE185D',
  shadow: '0 18px 38px -18px rgba(219,39,119,0.44), 0 0 24px -6px rgba(244,114,182,0.52), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.85)',
  sparkA: '#F472B6',
  sparkB: '#FFD426',
};

export function SakuraBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Flowering sakura cluster top-right */}
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${wingCls}`}>
          <circle cx="21" cy="11" r="6" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.2" />
          <circle cx="30" cy="17.5" r="6" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.2" />
          <circle cx="26.5" cy="28" r="6" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.2" />
          <circle cx="15.5" cy="28" r="6" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.2" />
          <circle cx="12" cy="17.5" r="6" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="4" fill="#FFD426" />
        </svg>
        {/* Secondary blossom bottom-left */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
          <circle cx="14" cy="7.5" r="4.2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="20" cy="12" r="4.2" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
          <circle cx="17.8" cy="19" r="4.2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="10.2" cy="19" r="4.2" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
          <circle cx="8" cy="12" r="4.2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="14" cy="14" r="2.6" fill="#FFD426" />
        </svg>
      </>
    );
}
