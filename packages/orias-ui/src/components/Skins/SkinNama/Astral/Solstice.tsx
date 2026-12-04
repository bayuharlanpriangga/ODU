import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const SolsticeNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFFBEB 0%, #FEF3C7 45%, #FDE68A 82%, #FFF7ED 100%)',
  rimGradient: 'linear-gradient(95deg, #EA580C 0%, #FACC15 40%, #F59E0B 72%, #FFF0A8 100%)',
  innerBorder: 'rgba(234, 88, 12, 0.32)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(250, 204, 21, 0.58) 0%, rgba(249, 115, 22, 0.34) 58%, transparent 80%)',
  shadow: '0 10px 26px -10px rgba(234, 88, 12, 0.5), 0 0 22px -4px rgba(250, 204, 21, 0.65), inset 0 1.5px 0 rgba(255,255,255,0.92)',
  textGradient: 'linear-gradient(92deg, #7C2D12 0%, #C2410C 42%, #B45309 74%, #9A3412 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.75))',
  sheenColor: 'rgba(255, 255, 255, 0.78)',
  sparkColorA: '#F59E0B',
  sparkColorB: '#EA580C',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function SolsticeNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Radiant golden sun flares fanning from left & right */}
        <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 6L10 13L16 18L3 22L16 26L10 31L22 38" fill="#FDE047" stroke="#EA580C" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="17" cy="22" r="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.3" />
        </svg>
        <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 6L10 13L16 18L3 22L16 26L10 31L22 38" fill="#FDE047" stroke="#EA580C" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="17" cy="22" r="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.3" />
        </svg>
      </>
    );
}
