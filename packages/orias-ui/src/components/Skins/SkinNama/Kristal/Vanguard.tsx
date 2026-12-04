import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const VanguardNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #070E20 0%, #101F42 52%, #23144A 100%)',
  rimGradient: 'linear-gradient(95deg, #06B6D4 0%, #38BDF8 32%, #EC4899 68%, #8B5CF6 100%)',
  innerBorder: 'rgba(34, 211, 238, 0.45)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.56) 0%, rgba(236, 72, 153, 0.38) 60%, transparent 82%)',
  shadow: '0 12px 28px -10px rgba(6, 182, 212, 0.6), 0 0 20px -4px rgba(236, 72, 153, 0.45), inset 0 1px 0 rgba(103,232,249,0.4)',
  textGradient: 'linear-gradient(92deg, #ECFEFF 0%, #67E8F9 36%, #F9A8D4 70%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.72))',
  sheenColor: 'rgba(34, 211, 238, 0.4)',
  sparkColorA: '#22D3EE',
  sparkColorB: '#F472B6',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
};

export function VanguardNameArt({ scaleClass }: NameStyleArtProps): ReactNode {
  return (
      <>
        {/* 4-corner Sci-Fi HUD Holo Brackets */}
        <svg width="20" height="42" viewBox="0 0 20 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
          <path d="M16 2H5L2 6V36L5 40H16" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="square" />
          <rect x="6" y="17" width="3" height="8" fill="#EC4899" />
        </svg>
        <svg width="20" height="42" viewBox="0 0 20 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
          <path d="M16 2H5L2 6V36L5 40H16" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="square" />
          <rect x="6" y="17" width="3" height="8" fill="#EC4899" />
        </svg>
      </>
    );
}
