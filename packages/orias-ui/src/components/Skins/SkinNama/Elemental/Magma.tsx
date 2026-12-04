import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const MagmaNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #14090A 0%, #450A0A 50%, #7C2D12 100%)',
  rimGradient: 'linear-gradient(95deg, #DC2626 0%, #F97316 42%, #FEF08A 72%, #9A3412 100%)',
  innerBorder: 'rgba(249, 115, 22, 0.48)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.58) 0%, rgba(220, 38, 38, 0.42) 60%, transparent 82%)',
  shadow: '0 12px 30px -8px rgba(28, 25, 23, 0.94), 0 0 24px -4px rgba(249, 115, 22, 0.62), inset 0 1px 0 rgba(254,240,138,0.4)',
  textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FACC15 38%, #FB923C 72%, #FCA5A5 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.7))',
  sheenColor: 'rgba(254, 240, 138, 0.38)',
  sparkColorA: '#FEF08A',
  sparkColorB: '#F97316',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
};

export function MagmaNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const flameCls = animated ? 'orias-skin-flame' : '';

  return (
      <>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -bottom-2 z-30 ${scaleClass} ${flameCls}`}>
          <polygon points="12,2 21,18 3,18" fill="#1C1917" stroke="#F97316" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 6 L15 16 L9 16 Z" fill="#FEF08A" />
        </svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -top-2 z-30 ${scaleClass} ${flameCls}`}>
          <polygon points="12,2 21,18 3,18" fill="#DC2626" stroke="#FEF08A" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      </>
    );
}
