import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const UmbraBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 14%, rgba(124,58,237,0.34) 0%, transparent 48%), linear-gradient(145deg, #04020A 0%, #1B0A38 56%, #2E1065 100%)',
  rimGradient: 'linear-gradient(125deg, #4C1D95 0%, #A78BFA 42%, #1E103C 74%, #C4B5FD 100%)',
  innerBorder: 'rgba(167, 139, 250, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(124,58,237,0.54) 0%, rgba(15,5,32,0.58) 60%, transparent 82%)',
  text: '#F5F3FF',
  metaText: '#C4B5FD',
  shadow: '0 20px 44px -18px rgba(4,2,10,0.95), 0 0 26px -5px rgba(124,58,237,0.54), inset 0 1px 0 rgba(196,181,253,0.3)',
  dark: true,
  sheenColor: 'rgba(167, 139, 250, 0.3)',
  sparkA: '#A78BFA',
  sparkB: '#DDD6FE',
};

export function UmbraBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${wingCls}`}>
          <circle cx="19" cy="19" r="12" fill="#04020A" stroke="#A78BFA" strokeWidth="2.2" />
          <path d="M21 9 A10 10 0 1 0 27 23 A8 8 0 1 1 21 9 Z" fill="#7C3AED" />
        </svg>
      </>
    );
}
