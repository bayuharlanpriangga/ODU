import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const MonarchNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #F6EEFF 46%, #FEF9C3 88%, #FFFFFF 100%)',
  rimGradient: 'linear-gradient(95deg, #5227CC 0%, #F59E0B 38%, #FDE047 68%, #7C3AED 100%)',
  innerBorder: 'rgba(217, 119, 6, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(250, 204, 21, 0.5) 0%, rgba(124, 58, 237, 0.34) 58%, transparent 80%)',
  shadow: '0 10px 26px -10px rgba(82, 39, 204, 0.38), 0 0 20px -5px rgba(250, 204, 21, 0.55), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  textGradient: 'linear-gradient(92deg, #4C1D95 0%, #B45309 45%, #7C3AED 78%, #D97706 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
  sheenColor: 'rgba(255, 255, 255, 0.82)',
  sparkColorA: '#FFD426',
  sparkColorB: '#7C3AED',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'crest',
};

export function MonarchNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Royal golden jeweled crown perched majestically on top */}
        <svg width="36" height="22" viewBox="0 0 36 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M4 19L6.5 6.5L13 12L18 3L23 12L29.5 6.5L32 19H4Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="18" cy="13.5" r="2.2" fill="#5227CC" stroke="#FFFFFF" strokeWidth="0.9" />
          <circle cx="10.5" cy="15" r="1.4" fill="#38BDF8" />
          <circle cx="25.5" cy="15" r="1.4" fill="#38BDF8" />
        </svg>
        {/* Twin faceted crystal finials */}
        <svg width="16" height="30" viewBox="0 0 16 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
          <path d="M8 2L14 15L8 28L2 15L8 2Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.4" />
          <path d="M8 7L11 15L8 23L5 15L8 7Z" fill="#7C3AED" />
        </svg>
        <svg width="16" height="30" viewBox="0 0 16 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
          <path d="M8 2L14 15L8 28L2 15L8 2Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.4" />
          <path d="M8 7L11 15L8 23L5 15L8 7Z" fill="#7C3AED" />
        </svg>
      </>
    );
}
