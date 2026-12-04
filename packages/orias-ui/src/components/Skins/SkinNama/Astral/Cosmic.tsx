import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const CosmicNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #0B0524 0%, #3B0764 46%, #831843 78%, #1E3A8A 100%)',
  rimGradient: 'linear-gradient(95deg, #EC4899 0%, #A855F7 36%, #38BDF8 68%, #FDE047 100%)',
  innerBorder: 'rgba(244, 114, 182, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(236, 72, 153, 0.52) 0%, rgba(56, 189, 248, 0.36) 58%, transparent 82%)',
  shadow: '0 12px 30px -10px rgba(46, 16, 101, 0.88), 0 0 22px -4px rgba(236, 72, 153, 0.52), inset 0 1px 0 rgba(252,231,243,0.36)',
  textGradient: 'linear-gradient(92deg, #FCE7F3 0%, #F472B6 36%, #7DD3FC 70%, #FEF08A 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(244, 114, 182, 0.6))',
  sheenColor: 'rgba(244, 114, 182, 0.38)',
  sparkColorA: '#F472B6',
  sparkColorB: '#38BDF8',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function CosmicNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${floatCls}`}>
          <ellipse cx="14" cy="12" rx="12" ry="4.5" transform="rotate(-18 14 12)" stroke="#38BDF8" strokeWidth="1.4" />
          <path d="M14 4L15.8 10.2L22 12L15.8 13.8L14 20L12.2 13.8L6 12L12.2 10.2L14 4Z" fill="#FEF08A" stroke="#7E22CE" strokeWidth="0.9" />
        </svg>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M10 2L11.8 8.2L18 10L11.8 11.8L10 18L8.2 11.8L2 10L8.2 8.2L10 2Z" fill="#F472B6" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>
      </>
    );
}
