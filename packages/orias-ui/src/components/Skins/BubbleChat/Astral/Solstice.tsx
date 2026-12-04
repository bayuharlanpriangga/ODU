import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const SolsticeBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 85% 12%, rgba(250,204,21,0.42) 0%, transparent 48%), radial-gradient(circle at 12% 88%, rgba(249,115,22,0.2) 0%, transparent 45%), linear-gradient(145deg, #FFFDF2 0%, #FEF3C7 52%, #FDE68A 100%)',
  rimGradient: 'linear-gradient(125deg, #EA580C 0%, #FACC15 38%, #F59E0B 72%, #FFF0A8 100%)',
  innerBorder: 'rgba(234, 88, 12, 0.28)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(250,204,21,0.56) 0%, rgba(249,115,22,0.34) 58%, transparent 80%)',
  text: '#451A03',
  metaText: '#B45309',
  shadow: '0 18px 38px -18px rgba(234,88,12,0.52), 0 0 26px -6px rgba(250,204,21,0.62), inset 0 1.5px 0 rgba(255,255,255,0.94)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.8)',
  sparkA: '#F59E0B',
  sparkB: '#EA580C',
};

export function SolsticeBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        {/* Grand blazing sun emblem top-right */}
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-4 z-20 ${spinCls}`}>
          <circle cx="22" cy="22" r="8" fill="#FFD426" stroke="#EA580C" strokeWidth="1.6" />
          <path d="M22 2L24.5 11H19.5L22 2ZM22 42L24.5 33H19.5L22 42ZM2 22L11 19.5V24.5L2 22ZM42 22L33 19.5V24.5L42 22ZM7.8 7.8L15 12L12 15L7.8 7.8ZM36.2 36.2L29 32L32 29L36.2 36.2ZM36.2 7.8L32 15L29 12L36.2 7.8ZM7.8 36.2L12 29L15 32L7.8 36.2Z" fill="#F59E0B" />
        </svg>
        {/* Radiant golden flare bracket bottom-left */}
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 z-20">
          <path d="M5 6V19C5 22.8 8.2 25 12 25H24" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 17L11.5 20.5L15 22L11.5 23.5L10 27L8.5 23.5L5 22L8.5 20.5L10 17Z" fill="#FFD426" />
        </svg>
      </>
    );
}
