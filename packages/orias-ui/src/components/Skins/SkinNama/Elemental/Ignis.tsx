import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const IgnisNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #210705 0%, #5C130A 48%, #8A2B0E 100%)',
  rimGradient: 'linear-gradient(95deg, #EF4444 0%, #F97316 36%, #FDE047 68%, #DC2626 100%)',
  innerBorder: 'rgba(251, 146, 60, 0.48)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.64) 0%, rgba(220, 38, 38, 0.44) 60%, transparent 82%)',
  shadow: '0 12px 30px -10px rgba(185, 28, 28, 0.85), 0 0 24px -4px rgba(249, 115, 22, 0.65), inset 0 1px 0 rgba(254,240,138,0.4)',
  textGradient: 'linear-gradient(92deg, #FFF7ED 0%, #FDE047 40%, #FB923C 72%, #FEF08A 100%)',
  textGlow: 'drop-shadow(0 0 12px rgba(249, 115, 22, 0.85))',
  sheenColor: 'rgba(254, 240, 138, 0.38)',
  sparkColorA: '#FDE047',
  sparkColorB: '#F97316',
  animClass: 'orias-name-ignis',
  dark: true,
  shape: 'bevel',
};

export function IgnisNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const flameCls = animated ? 'orias-skin-flame' : '';

  return (
      <>
        {/* Blazing flame tongues wrapping both left & right flanks */}
        <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${flameCls}`}>
          <path d="M21 40C10 38 4 31 5 21C6 14 11 10 13 3C15 10 19 13 21 20C17 20 15 24 16 28C18 32 21 35 21 40Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M16 34C11 32 9 27 11 21C13 24 16 27 16 34Z" fill="#FEF08A" />
        </svg>
        <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${flameCls}`}>
          <path d="M21 40C10 38 4 31 5 21C6 14 11 10 13 3C15 10 19 13 21 20C17 20 15 24 16 28C18 32 21 35 21 40Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M16 34C11 32 9 27 11 21C13 24 16 27 16 34Z" fill="#FEF08A" />
        </svg>
      </>
    );
}
