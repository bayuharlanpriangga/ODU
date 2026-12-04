import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const ZephyrBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 16%, rgba(45,212,191,0.28) 0%, transparent 48%), linear-gradient(145deg, #F0FDFA 0%, #CCFBF1 52%, #E0F2FE 100%)',
  rimGradient: 'linear-gradient(125deg, #0D9488 0%, #2DD4BF 42%, #38BDF8 74%, #99F6E4 100%)',
  innerBorder: 'rgba(13, 148, 136, 0.28)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(45,212,191,0.46) 0%, rgba(56,189,248,0.34) 58%, transparent 82%)',
  text: '#134E4A',
  metaText: '#0D9488',
  shadow: '0 18px 36px -18px rgba(15,118,110,0.44), 0 0 22px -6px rgba(45,212,191,0.5), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.78)',
  sparkA: '#2DD4BF',
  sparkB: '#38BDF8',
};

export function ZephyrBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="42" height="28" viewBox="0 0 42 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <path d="M4 14 C14 4, 26 4, 34 12 C28 16, 22 14, 20 10" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 21 C18 17, 28 20, 36 22" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
          <path d="M5 19 Q19 16 20 4 Q9 6 5 19 Z" fill="#5EEAD4" stroke="#0F766E" strokeWidth="1.4" />
        </svg>
      </>
    );
}
