import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const PulseNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #0F172A 0%, #312E81 52%, #831843 100%)',
  rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #A855F7 48%, #EC4899 78%, #38BDF8 100%)',
  innerBorder: 'rgba(168, 85, 247, 0.45)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.54) 0%, rgba(236, 72, 153, 0.4) 58%, transparent 82%)',
  shadow: '0 12px 28px -8px rgba(49, 46, 129, 0.88), 0 0 22px -4px rgba(236, 72, 153, 0.54), inset 0 1px 0 rgba(224,242,254,0.38)',
  textGradient: 'linear-gradient(92deg, #E0F2FE 0%, #38BDF8 38%, #F472B6 74%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.62))',
  sheenColor: 'rgba(244, 114, 182, 0.36)',
  sparkColorA: '#38BDF8',
  sparkColorB: '#EC4899',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function PulseNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <rect x="2" y="8" width="3" height="6" rx="1.5" fill="#38BDF8" />
          <rect x="7" y="4" width="3" height="14" rx="1.5" fill="#A855F7" />
          <rect x="12" y="6" width="3" height="10" rx="1.5" fill="#EC4899" />
          <rect x="17" y="9" width="3" height="4" rx="1.5" fill="#38BDF8" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <rect x="2" y="8" width="3" height="6" rx="1.5" fill="#38BDF8" />
          <rect x="7" y="4" width="3" height="14" rx="1.5" fill="#A855F7" />
          <rect x="12" y="6" width="3" height="10" rx="1.5" fill="#EC4899" />
          <rect x="17" y="9" width="3" height="4" rx="1.5" fill="#38BDF8" />
        </svg>
      </>
    );
}
