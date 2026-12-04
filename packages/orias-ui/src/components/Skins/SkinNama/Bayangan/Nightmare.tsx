import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const NightmareNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #12061E 0%, #4C0519 54%, #2E1065 100%)',
  rimGradient: 'linear-gradient(95deg, #E11D48 0%, #FB7185 38%, #7E22CE 72%, #FDA4AF 100%)',
  innerBorder: 'rgba(251, 113, 133, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(225, 29, 72, 0.54) 0%, rgba(88, 28, 135, 0.46) 60%, transparent 82%)',
  shadow: '0 12px 30px -8px rgba(76, 5, 25, 0.92), 0 0 22px -4px rgba(244, 63, 94, 0.55), inset 0 1px 0 rgba(253,164,175,0.34)',
  textGradient: 'linear-gradient(92deg, #FFE4E6 0%, #FB7185 42%, #D8B4FE 74%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(244, 63, 94, 0.62))',
  sheenColor: 'rgba(251, 113, 133, 0.34)',
  sparkColorA: '#FB7185',
  sparkColorB: '#C084FC',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
};

export function NightmareNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="28" height="18" viewBox="0 0 28 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M2 9 Q14 1 26 9 Q14 17 2 9 Z" fill="#12061E" stroke="#FB7185" strokeWidth="1.5" />
          <circle cx="14" cy="9" r="3.5" fill="#F43F5E" />
          <ellipse cx="14" cy="9" rx="1.1" ry="3" fill="#0F051D" />
        </svg>
      </>
    );
}
