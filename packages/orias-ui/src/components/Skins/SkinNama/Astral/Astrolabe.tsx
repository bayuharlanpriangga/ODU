import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const AstrolabeNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #12102E 0%, #231D56 50%, #352550 100%)',
  rimGradient: 'linear-gradient(95deg, #F59E0B 0%, #FEF08A 42%, #D97706 72%, #818CF8 100%)',
  innerBorder: 'rgba(253, 224, 71, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.48) 0%, rgba(67, 56, 202, 0.36) 58%, transparent 80%)',
  shadow: '0 12px 28px -10px rgba(18, 16, 46, 0.8), 0 0 18px -5px rgba(245, 158, 11, 0.5), inset 0 1px 0 rgba(254,240,138,0.38)',
  textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FBBF24 45%, #FFFFFF 72%, #FDE047 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.52))',
  sheenColor: 'rgba(254, 240, 138, 0.36)',
  sparkColorA: '#FDE047',
  sparkColorB: '#A5B4FC',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'crest',
};

export function AstrolabeNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        {/* Symmetrical golden brass astrolabe arcs hugging left & right */}
        <svg width="22" height="44" viewBox="0 0 22 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
          <path d="M18 4C7 9 4 16 4 22C4 28 7 35 18 40" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 9C9 13 8 18 8 22C8 26 9 31 15 35" stroke="#FEF08A" strokeWidth="1.2" strokeDasharray="2 2.5" />
          <circle cx="4" cy="22" r="3" fill="#FDE047" stroke="#92400E" strokeWidth="1.2" />
        </svg>
        <svg width="22" height="44" viewBox="0 0 22 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
          <path d="M18 4C7 9 4 16 4 22C4 28 7 35 18 40" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 9C9 13 8 18 8 22C8 26 9 31 15 35" stroke="#FEF08A" strokeWidth="1.2" strokeDasharray="2 2.5" />
          <circle cx="4" cy="22" r="3" fill="#FDE047" stroke="#92400E" strokeWidth="1.2" />
        </svg>
        {/* Rotating astrolabe compass crest on top */}
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${spinCls}`}>
          <circle cx="11" cy="11" r="7.5" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="3 2" />
          <path d="M11 2V20M2 11H20" stroke="#FEF08A" strokeWidth="1.2" />
          <circle cx="11" cy="11" r="2.2" fill="#FDE047" />
        </svg>
      </>
    );
}
