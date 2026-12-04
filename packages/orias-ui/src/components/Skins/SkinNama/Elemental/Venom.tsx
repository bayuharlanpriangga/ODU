import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const VenomNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #0A140E 0%, #1A2E05 52%, #3B0764 100%)',
  rimGradient: 'linear-gradient(95deg, #84CC16 0%, #BEF264 40%, #A855F7 74%, #22C55E 100%)',
  innerBorder: 'rgba(163, 230, 53, 0.46)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(132, 204, 22, 0.56) 0%, rgba(168, 85, 247, 0.4) 60%, transparent 82%)',
  shadow: '0 12px 28px -8px rgba(20, 83, 45, 0.9), 0 0 22px -4px rgba(163, 230, 53, 0.58), inset 0 1px 0 rgba(217,249,157,0.4)',
  textGradient: 'linear-gradient(92deg, #ECFCCB 0%, #A3E635 44%, #D8B4FE 78%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(163, 230, 53, 0.66))',
  sheenColor: 'rgba(190, 242, 100, 0.38)',
  sparkColorA: '#A3E635',
  sparkColorB: '#C084FC',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function VenomNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <circle cx="9" cy="12" r="6" fill="#A3E635" stroke="#14532D" strokeWidth="1.3" />
          <circle cx="13" cy="5" r="2.5" fill="#C084FC" />
        </svg>
        <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -bottom-2 z-30 ${scaleClass}`}>
          <path d="M8 2 C11 7 13 10 13 13 A5 5 0 0 1 3 13 C3 10 5 7 8 2 Z" fill="#84CC16" stroke="#14532D" strokeWidth="1.1" />
        </svg>
      </>
    );
}
