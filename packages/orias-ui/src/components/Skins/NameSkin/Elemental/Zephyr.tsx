import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const ZephyrNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #F0FDFA 0%, #CCFBF1 52%, #E0F2FE 100%)',
  rimGradient: 'linear-gradient(95deg, #0D9488 0%, #2DD4BF 45%, #38BDF8 78%, #99F6E4 100%)',
  innerBorder: 'rgba(13, 148, 136, 0.32)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(45, 212, 191, 0.48) 0%, rgba(56, 189, 248, 0.32) 58%, transparent 82%)',
  shadow: '0 10px 26px -10px rgba(15, 118, 110, 0.4), 0 0 20px -4px rgba(45, 212, 191, 0.52), inset 0 1.5px 0 rgba(255,255,255,0.92)',
  textGradient: 'linear-gradient(92deg, #115E59 0%, #0D9488 46%, #0284C7 80%, #134E4A 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.8))',
  sheenColor: 'rgba(255, 255, 255, 0.8)',
  sparkColorA: '#2DD4BF',
  sparkColorB: '#38BDF8',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function ZephyrNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M2 10 C8 4, 16 4, 22 10 C18 13, 14 11, 13 8" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 15 C10 12, 16 14, 21 16" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -top-2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M4 14 Q14 12 15 3 Q7 4 4 14 Z" fill="#5EEAD4" stroke="#0F766E" strokeWidth="1.2" />
        </svg>
      </>
    );
}
