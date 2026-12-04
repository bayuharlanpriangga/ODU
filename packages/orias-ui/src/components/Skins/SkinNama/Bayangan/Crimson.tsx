import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const CrimsonNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #1C030C 0%, #6B0724 52%, #9F1239 100%)',
  rimGradient: 'linear-gradient(95deg, #FB7185 0%, #E11D48 42%, #FFE4E6 70%, #9F1239 100%)',
  innerBorder: 'rgba(253, 164, 175, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(225, 29, 72, 0.56) 0%, rgba(136, 19, 55, 0.42) 60%, transparent 82%)',
  shadow: '0 12px 30px -8px rgba(76, 5, 25, 0.9), 0 0 22px -4px rgba(225, 29, 72, 0.58), inset 0 1px 0 rgba(255,228,230,0.38)',
  textGradient: 'linear-gradient(92deg, #FFF1F2 0%, #FDA4AF 46%, #F43F5E 76%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(225, 29, 72, 0.62))',
  sheenColor: 'rgba(255, 228, 230, 0.36)',
  sparkColorA: '#FDA4AF',
  sparkColorB: '#E11D48',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'crest',
};

export function CrimsonNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M9 2 C13 8 15 12 15 15 A6 6 0 0 1 3 15 C3 12 5 8 9 2 Z" fill="#E11D48" stroke="#FFE4E6" strokeWidth="1.2" />
        </svg>
        <svg width="16" height="20" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -top-2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M9 2 C13 8 15 12 15 15 A6 6 0 0 1 3 15 C3 12 5 8 9 2 Z" fill="#FB7185" stroke="#4C0519" strokeWidth="1.1" />
        </svg>
      </>
    );
}
