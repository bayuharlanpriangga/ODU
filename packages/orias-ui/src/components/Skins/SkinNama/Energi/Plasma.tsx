import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const PlasmaNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #09071C 0%, #3B0764 52%, #0E7490 100%)',
  rimGradient: 'linear-gradient(95deg, #22D3EE 0%, #E879F9 48%, #6366F1 78%, #67E8F9 100%)',
  innerBorder: 'rgba(34, 211, 238, 0.48)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(34, 211, 238, 0.56) 0%, rgba(232, 121, 249, 0.42) 58%, transparent 82%)',
  shadow: '0 12px 28px -8px rgba(14, 116, 144, 0.85), 0 0 24px -4px rgba(34, 211, 238, 0.6), inset 0 1px 0 rgba(207,250,254,0.4)',
  textGradient: 'linear-gradient(92deg, #ECFEFF 0%, #22D3EE 42%, #F0ABFC 76%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.68))',
  sheenColor: 'rgba(34, 211, 238, 0.42)',
  sparkColorA: '#22D3EE',
  sparkColorB: '#E879F9',
  animClass: 'orias-name-volt',
  dark: true,
  shape: 'bevel',
};

export function PlasmaNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const voltCls = animated ? 'orias-skin-volt' : '';

  return (
      <>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${voltCls}`}>
          <path d="M14 2L6 13H12L10 22L18 11H12L14 2Z" fill="#22D3EE" stroke="#E879F9" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${voltCls}`}>
          <circle cx="11" cy="11" r="6" fill="#E879F9" fillOpacity="0.35" stroke="#22D3EE" strokeWidth="1.6" />
          <circle cx="11" cy="11" r="2.5" fill="#FFFFFF" />
        </svg>
      </>
    );
}
