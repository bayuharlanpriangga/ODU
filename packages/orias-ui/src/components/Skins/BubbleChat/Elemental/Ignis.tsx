import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const IgnisBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 50% 100%, rgba(249,115,22,0.42) 0%, transparent 56%), radial-gradient(circle at 88% 12%, rgba(250,204,21,0.24) 0%, transparent 44%), linear-gradient(145deg, #1E0604 0%, #581209 54%, #86260B 100%)',
  rimGradient: 'linear-gradient(125deg, #EF4444 0%, #F97316 36%, #FDE047 68%, #DC2626 100%)',
  innerBorder: 'rgba(251, 146, 60, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(249,115,22,0.65) 0%, rgba(220,38,38,0.46) 58%, transparent 82%)',
  text: '#FFF7ED',
  metaText: '#FDBA74',
  shadow: '0 20px 44px -18px rgba(185,28,28,0.9), 0 0 28px -5px rgba(249,115,22,0.68), inset 0 1px 0 rgba(254,240,138,0.38)',
  dark: true,
  sheenColor: 'rgba(254, 240, 138, 0.34)',
  sparkA: '#FDE047',
  sparkB: '#F97316',
};

export function IgnisBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const flameCls = animated ? 'orias-skin-flame' : '';

  return (
      <>
        {/* Roaring flame plume top-right */}
        <svg width="40" height="44" viewBox="0 0 40 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-5 -right-3 z-20 ${flameCls}`}>
          <path d="M21 2C21 11 32 15 32 26C32 33.5 26.5 39 20 39C13.5 39 8 33.5 8 26C8 19.5 13 14 15.8 9.5C15.8 14.5 19 16 19 16C19 11 21 6 21 2Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M20 22C23.5 25 25 29 23.5 32.5C22.2 34.8 17.8 34.8 16.5 32.5C15 29 16.5 25 20 22Z" fill="#FEF08A" />
        </svg>
        {/* Secondary licking flame plume bottom-left */}
        <svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${flameCls}`}>
          <path d="M14 3C14 9 22 12 22 20C22 25 18.5 29 14 29C9.5 29 6 25 6 20C6 15.5 9.5 11.5 11.5 8.5C11.5 12 13.5 13 13.5 13C13.5 9.5 14 6 14 3Z" fill="#EF4444" stroke="#FDBA74" strokeWidth="1.3" />
          <path d="M14 17C16.2 19 17 21.5 16 23.8C15.2 25.2 12.8 25.2 12 23.8C11 21.5 11.8 19 14 17Z" fill="#FEF08A" />
        </svg>
      </>
    );
}
