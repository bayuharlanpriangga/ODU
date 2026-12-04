import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const GeodeNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #1E0B3B 0%, #3F1678 52%, #6B21A8 100%)',
  rimGradient: 'linear-gradient(95deg, #A855F7 0%, #F0ABFC 40%, #7C3AED 72%, #E879F9 100%)',
  innerBorder: 'rgba(240, 171, 252, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(192, 132, 252, 0.56) 0%, rgba(126, 34, 206, 0.42) 60%, transparent 82%)',
  shadow: '0 12px 28px -10px rgba(88, 28, 135, 0.8), 0 0 22px -4px rgba(217, 70, 239, 0.5), inset 0 1px 0 rgba(245,208,254,0.38)',
  textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #F5D0FE 42%, #C084FC 72%, #FAF5FF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(217, 70, 239, 0.65))',
  sheenColor: 'rgba(245, 208, 254, 0.38)',
  sparkColorA: '#F0ABFC',
  sparkColorB: '#C084FC',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
};

export function GeodeNameArt({ scaleClass }: NameStyleArtProps): ReactNode {
  return (
      <>
        {/* Jagged protruding amethyst crystal clusters on left & right */}
        <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
          <path d="M18 6L6 13L12 22L4 27L16 39L22 22L18 6Z" fill="#C084FC" stroke="#F5D0FE" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M16 11L9 22L16 33" stroke="#581C87" strokeWidth="1.2" />
          <path d="M11 2L17 9L13 13L8 9L11 2Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>
        <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
          <path d="M18 6L6 13L12 22L4 27L16 39L22 22L18 6Z" fill="#C084FC" stroke="#F5D0FE" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M16 11L9 22L16 33" stroke="#581C87" strokeWidth="1.2" />
          <path d="M11 2L17 9L13 13L8 9L11 2Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>
      </>
    );
}
