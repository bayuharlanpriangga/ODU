import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const PhantomNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #0B1120 0%, #1E293B 50%, #1E1B4B 100%)',
  rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #E0F2FE 40%, #818CF8 72%, #7DD3FC 100%)',
  innerBorder: 'rgba(125, 211, 252, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.5) 0%, rgba(99, 102, 241, 0.36) 60%, transparent 82%)',
  shadow: '0 12px 28px -10px rgba(11, 17, 32, 0.88), 0 0 22px -4px rgba(56, 189, 248, 0.56), inset 0 1px 0 rgba(224,242,254,0.38)',
  textGradient: 'linear-gradient(92deg, #ECFEFF 0%, #7DD3FC 44%, #C7D2FE 76%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(125, 211, 252, 0.65))',
  sheenColor: 'rgba(186, 230, 253, 0.38)',
  sparkColorA: '#7DD3FC',
  sparkColorB: '#A5B4FC',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function PhantomNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const flameCls = animated ? 'orias-skin-flame' : '';

  return (
      <>
        <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${flameCls}`}>
          <path d="M4 18 C3 10 9 6 8 1 C15 7 17 14 12 21 C8 25 4 22 4 18 Z" fill="#7DD3FC" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
        <svg width="18" height="22" viewBox="0 0 20 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${flameCls}`}>
          <path d="M4 18 C3 10 9 6 8 1 C15 7 17 14 12 21 C8 25 4 22 4 18 Z" fill="#A5B4FC" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      </>
    );
}
