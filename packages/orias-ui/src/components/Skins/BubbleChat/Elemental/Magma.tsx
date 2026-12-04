import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const MagmaBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 18%, rgba(249,115,22,0.34) 0%, transparent 46%), linear-gradient(145deg, #14090A 0%, #450A0A 52%, #7C2D12 100%)',
  rimGradient: 'linear-gradient(125deg, #DC2626 0%, #F97316 42%, #FEF08A 72%, #9A3412 100%)',
  innerBorder: 'rgba(249, 115, 22, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(249,115,22,0.56) 0%, rgba(220,38,38,0.42) 60%, transparent 82%)',
  text: '#FEF9C3',
  metaText: '#FB923C',
  shadow: '0 20px 44px -18px rgba(28,25,23,0.94), 0 0 26px -5px rgba(249,115,22,0.6), inset 0 1px 0 rgba(254,240,138,0.38)',
  dark: true,
  sheenColor: 'rgba(254, 240, 138, 0.34)',
  sparkA: '#FEF08A',
  sparkB: '#F97316',
};

export function MagmaBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const flameCls = animated ? 'orias-skin-flame' : '';

  return (
      <>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${flameCls}`}>
          <polygon points="18,3 31,29 5,29" fill="#1C1917" stroke="#F97316" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 10 L23 26 L13 26 Z" fill="#FEF08A" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${flameCls}`}>
          <polygon points="12,2 21,19 3,19" fill="#DC2626" stroke="#FEF08A" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </>
    );
}
