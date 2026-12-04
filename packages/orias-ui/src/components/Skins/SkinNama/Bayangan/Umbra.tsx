import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const UmbraNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #04020A 0%, #1B0A38 55%, #2E1065 100%)',
  rimGradient: 'linear-gradient(95deg, #4C1D95 0%, #A78BFA 45%, #1E103C 75%, #C4B5FD 100%)',
  innerBorder: 'rgba(167, 139, 250, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.56) 0%, rgba(15, 5, 32, 0.62) 60%, transparent 82%)',
  shadow: '0 12px 30px -8px rgba(4, 2, 10, 0.94), 0 0 22px -4px rgba(124, 58, 237, 0.58), inset 0 1px 0 rgba(196,181,253,0.3)',
  textGradient: 'linear-gradient(92deg, #F5F3FF 0%, #C4B5FD 45%, #A78BFA 78%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(167, 139, 250, 0.65))',
  sheenColor: 'rgba(167, 139, 250, 0.32)',
  sparkColorA: '#A78BFA',
  sparkColorB: '#DDD6FE',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function UmbraNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <circle cx="12" cy="12" r="7.5" fill="#04020A" stroke="#A78BFA" strokeWidth="1.8" />
          <path d="M13 5.5 A6.5 6.5 0 1 0 17.5 14 A5 5 0 1 1 13 5.5 Z" fill="#7C3AED" />
        </svg>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -top-2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M9 2L10.6 7.4L16 9L10.6 10.6L9 16L7.4 10.6L2 9L7.4 7.4L9 2Z" fill="#C4B5FD" stroke="#090714" strokeWidth="1" />
        </svg>
      </>
    );
}
