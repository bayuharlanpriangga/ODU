import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const GravityNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #03020A 0%, #1E1B4B 52%, #451A03 100%)',
  rimGradient: 'linear-gradient(95deg, #F59E0B 0%, #FEF08A 38%, #6366F1 72%, #D97706 100%)',
  innerBorder: 'rgba(251, 191, 36, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.52) 0%, rgba(67, 56, 202, 0.46) 60%, transparent 82%)',
  shadow: '0 12px 30px -8px rgba(3, 2, 10, 0.94), 0 0 24px -4px rgba(245, 158, 11, 0.55), inset 0 1px 0 rgba(254,240,138,0.38)',
  textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FBBF24 46%, #A5B4FC 78%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.62))',
  sheenColor: 'rgba(251, 191, 36, 0.36)',
  sparkColorA: '#FBBF24',
  sparkColorB: '#818CF8',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function GravityNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <ellipse cx="14" cy="11" rx="12" ry="4" transform="rotate(-14 14 11)" stroke="#FBBF24" strokeWidth="1.8" />
          <circle cx="14" cy="11" r="5" fill="#03020A" stroke="#F59E0B" strokeWidth="1.3" />
        </svg>
      </>
    );
}
