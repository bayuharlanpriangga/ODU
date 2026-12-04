import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const DemonBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 16%, rgba(249,115,22,0.32) 0%, transparent 48%), linear-gradient(145deg, #09090B 0%, #450A0A 52%, #3B0764 100%)',
  rimGradient: 'linear-gradient(125deg, #F97316 0%, #E11D48 42%, #9333EA 74%, #FDE047 100%)',
  innerBorder: 'rgba(249, 115, 22, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(225,29,72,0.56) 0%, rgba(249,115,22,0.38) 60%, transparent 82%)',
  text: '#FEF2F2',
  metaText: '#FB923C',
  shadow: '0 20px 44px -18px rgba(9,9,11,0.95), 0 0 26px -5px rgba(249,115,22,0.54), inset 0 1px 0 rgba(251,113,133,0.36)',
  dark: true,
  sheenColor: 'rgba(251, 146, 60, 0.34)',
  sparkA: '#F97316',
  sparkB: '#F43F5E',
};

export function DemonBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 left-2 z-20 ${wingCls}`}>
          <path d="M26 26 C14 22 4 14 7 2 C14 10 21 14 30 20 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 right-2 -scale-x-100 z-20 ${wingCls}`}>
          <path d="M26 26 C14 22 4 14 7 2 C14 10 21 14 30 20 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </>
    );
}
