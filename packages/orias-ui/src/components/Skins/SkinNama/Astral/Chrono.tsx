import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const ChronoNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #0C1430 0%, #1E2952 52%, #451A03 100%)',
  rimGradient: 'linear-gradient(95deg, #F59E0B 0%, #FEF08A 40%, #60A5FA 72%, #D97706 100%)',
  innerBorder: 'rgba(251, 191, 36, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.52) 0%, rgba(59, 130, 246, 0.35) 58%, transparent 80%)',
  shadow: '0 12px 28px -10px rgba(12, 20, 48, 0.84), 0 0 20px -4px rgba(251, 191, 36, 0.54), inset 0 1px 0 rgba(254,240,138,0.42)',
  textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FBBF24 44%, #93C5FD 76%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.55))',
  sheenColor: 'rgba(254, 240, 138, 0.36)',
  sparkColorA: '#FDE047',
  sparkColorB: '#60A5FA',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'crest',
};

export function ChronoNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <rect x="4" y="3" width="16" height="2.6" rx="1" fill="#FBBF24" stroke="#451A03" strokeWidth="0.9" />
          <rect x="4" y="22.4" width="16" height="2.6" rx="1" fill="#FBBF24" stroke="#451A03" strokeWidth="0.9" />
          <path d="M6 6 L18 6 L13.5 14 L18 22 L6 22 L10.5 14 Z" fill="#EFF6FF" stroke="#D97706" strokeWidth="1.3" />
          <path d="M8 8 L16 8 L12 13 Z" fill="#FBBF24" />
          <path d="M12 16 L16 21 L8 21 Z" fill="#60A5FA" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${spinCls}`}>
          <circle cx="11" cy="11" r="7.5" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="3.5 2.5" />
          <circle cx="11" cy="11" r="3" fill="#60A5FA" stroke="#FEF08A" strokeWidth="1.2" />
        </svg>
      </>
    );
}
