import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const EclipseNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #090817 0%, #1B133D 52%, #2B174D 100%)',
  rimGradient: 'linear-gradient(95deg, #FFD426 0%, #F97316 32%, #8B5CF6 68%, #FEF08A 100%)',
  innerBorder: 'rgba(255, 212, 38, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(255, 212, 38, 0.45) 0%, rgba(109, 40, 217, 0.48) 58%, transparent 82%)',
  shadow: '0 12px 30px -10px rgba(9, 8, 23, 0.9), 0 0 22px -4px rgba(255, 212, 38, 0.48), inset 0 1px 0 rgba(255,212,38,0.34)',
  textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #FEF08A 42%, #F59E0B 68%, #DDD6FE 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(255, 212, 38, 0.58))',
  sheenColor: 'rgba(255, 212, 38, 0.34)',
  sparkColorA: '#FFD426',
  sparkColorB: '#C4B5FD',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function EclipseNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Blazing eclipse crescent & solar corona embracing both sides */}
        <svg width="26" height="42" viewBox="0 0 26 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
          <path d="M21 5C10 8 4 14.5 4 21C4 27.5 10 34 21 37C14 33 10.5 27.5 10.5 21C10.5 14.5 14 9 21 5Z" fill="#FFD426" stroke="#F97316" strokeWidth="1" />
        </svg>
        <svg width="26" height="42" viewBox="0 0 26 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
          <path d="M21 5C10 8 4 14.5 4 21C4 27.5 10 34 21 37C14 33 10.5 27.5 10.5 21C10.5 14.5 14 9 21 5Z" fill="#C4B5FD" stroke="#FFD426" strokeWidth="1" />
        </svg>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 right-4 z-30 ${scaleClass} ${floatCls}`}>
          <circle cx="10" cy="10" r="6" fill="#090817" stroke="#FFD426" strokeWidth="1.8" />
          <path d="M11.5 5.2A4.8 4.8 0 1 0 14.5 12A3.8 3.8 0 1 1 11.5 5.2Z" fill="#A78BFA" />
        </svg>
      </>
    );
}
