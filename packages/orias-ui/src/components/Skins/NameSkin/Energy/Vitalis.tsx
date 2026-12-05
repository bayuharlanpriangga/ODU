import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const VitalisNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #ECFDF5 0%, #D1FAE5 48%, #FEF9C3 100%)',
  rimGradient: 'linear-gradient(95deg, #059669 0%, #34D399 44%, #FACC15 76%, #10B981 100%)',
  innerBorder: 'rgba(16, 185, 129, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(52, 211, 153, 0.52) 0%, rgba(250, 204, 21, 0.36) 58%, transparent 82%)',
  shadow: '0 10px 26px -10px rgba(5, 150, 105, 0.45), 0 0 22px -4px rgba(52, 211, 153, 0.58), inset 0 1.5px 0 rgba(255,255,255,0.92)',
  textGradient: 'linear-gradient(92deg, #064E3B 0%, #059669 48%, #B45309 80%, #065F46 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.8))',
  sheenColor: 'rgba(255, 255, 255, 0.78)',
  sparkColorA: '#10B981',
  sparkColorB: '#FACC15',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function VitalisNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${floatCls}`}>
          <circle cx="11" cy="11" r="8.5" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <rect x="9" y="6" width="4" height="10" rx="1.4" fill="#10B981" />
          <rect x="6" y="9" width="10" height="4" rx="1.4" fill="#10B981" />
        </svg>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -bottom-1.5 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z" fill="#FACC15" stroke="#059669" strokeWidth="0.9" />
        </svg>
      </>
    );
}
