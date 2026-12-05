import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const DemonNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #09090B 0%, #450A0A 52%, #3B0764 100%)',
  rimGradient: 'linear-gradient(95deg, #F97316 0%, #E11D48 42%, #9333EA 74%, #FDE047 100%)',
  innerBorder: 'rgba(249, 115, 22, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(225, 29, 72, 0.58) 0%, rgba(249, 115, 22, 0.38) 60%, transparent 82%)',
  shadow: '0 12px 30px -8px rgba(9, 9, 11, 0.94), 0 0 22px -4px rgba(249, 115, 22, 0.55), inset 0 1px 0 rgba(251,113,133,0.36)',
  textGradient: 'linear-gradient(92deg, #FEF08A 0%, #FB923C 40%, #FB7185 74%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.65))',
  sheenColor: 'rgba(251, 146, 60, 0.36)',
  sparkColorA: '#F97316',
  sparkColorB: '#F43F5E',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'crest',
};

export function DemonNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 left-1.5 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 21 C12 18 3 11 6 2 C11 8 17 11 25 16 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 right-1.5 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 21 C12 18 3 11 6 2 C11 8 17 11 25 16 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </>
    );
}
