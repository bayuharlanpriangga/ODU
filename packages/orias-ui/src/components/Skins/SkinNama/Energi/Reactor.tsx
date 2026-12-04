import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const ReactorNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #052E16 0%, #14532D 52%, #090D16 100%)',
  rimGradient: 'linear-gradient(95deg, #4ADE80 0%, #FACC15 48%, #22C55E 78%, #FEF08A 100%)',
  innerBorder: 'rgba(74, 222, 128, 0.48)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(74, 222, 128, 0.56) 0%, rgba(250, 204, 21, 0.36) 58%, transparent 82%)',
  shadow: '0 12px 28px -8px rgba(5, 46, 22, 0.9), 0 0 24px -4px rgba(74, 222, 128, 0.62), inset 0 1px 0 rgba(220,252,231,0.4)',
  textGradient: 'linear-gradient(92deg, #ECFCCB 0%, #4ADE80 42%, #FDE047 76%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(74, 222, 128, 0.68))',
  sheenColor: 'rgba(134, 239, 172, 0.42)',
  sparkColorA: '#4ADE80',
  sparkColorB: '#FACC15',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
  mono: true,
};

export function ReactorNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${spinCls}`}>
          <ellipse cx="13" cy="13" rx="10" ry="4" stroke="#4ADE80" strokeWidth="1.4" />
          <ellipse cx="13" cy="13" rx="10" ry="4" transform="rotate(60 13 13)" stroke="#FACC15" strokeWidth="1.4" />
          <ellipse cx="13" cy="13" rx="10" ry="4" transform="rotate(120 13 13)" stroke="#86EFAC" strokeWidth="1.4" />
          <circle cx="13" cy="13" r="2.6" fill="#FEF08A" />
        </svg>
      </>
    );
}
