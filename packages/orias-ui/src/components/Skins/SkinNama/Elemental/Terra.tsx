import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const TerraNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #291D12 0%, #5C3A1B 52%, #064E3B 100%)',
  rimGradient: 'linear-gradient(95deg, #D97706 0%, #FBBF24 38%, #10B981 74%, #92400E 100%)',
  innerBorder: 'rgba(251, 191, 36, 0.4)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(217, 119, 6, 0.48) 0%, rgba(16, 185, 129, 0.36) 58%, transparent 82%)',
  shadow: '0 12px 28px -10px rgba(41, 29, 18, 0.88), 0 0 20px -4px rgba(16, 185, 129, 0.48), inset 0 1px 0 rgba(254,243,199,0.36)',
  textGradient: 'linear-gradient(92deg, #FEF3C7 0%, #FBBF24 44%, #6EE7B7 78%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.5))',
  sheenColor: 'rgba(254, 243, 199, 0.34)',
  sparkColorA: '#FBBF24',
  sparkColorB: '#34D399',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
};

export function TerraNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <polygon points="9,2 16,12 9,22 2,12" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.3" />
        </svg>
        <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <polygon points="9,2 16,12 9,22 2,12" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.3" />
        </svg>
      </>
    );
}
