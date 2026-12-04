import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const NimbusNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #E0F2FE 48%, #EEF2FF 86%, #FEFCE8 100%)',
  rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #818CF8 46%, #FFD426 80%, #7DD3FC 100%)',
  innerBorder: 'rgba(96, 165, 250, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(125, 211, 252, 0.56) 0%, rgba(165, 180, 252, 0.4) 60%, transparent 82%)',
  shadow: '0 10px 26px -10px rgba(37, 99, 235, 0.36), 0 0 20px -4px rgba(125, 211, 252, 0.58), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  textGradient: 'linear-gradient(92deg, #1E3A8A 0%, #2563EB 44%, #4F46E5 78%, #0284C7 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.9))',
  sheenColor: 'rgba(255, 255, 255, 0.88)',
  sparkColorA: '#FFD426',
  sparkColorB: '#38BDF8',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function NimbusNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Fluffy glowing starlight clouds cradling left & right */}
        <svg width="32" height="26" viewBox="0 0 32 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 -bottom-2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M5 22H25C28 22 30 20 30 17.5C30 15.2 28.2 13.4 26 13.2C25.2 9.5 22 7 18 7C14.8 7 12.2 8.8 11 11.4C10 10.8 8.8 10.5 7.5 10.5C4.5 10.5 2 12.8 2 15.8C2 19.2 3.2 22 5 22Z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
        </svg>
        <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 -top-2.5 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M5 22H27C30 22 32 20 32 17.5C32 15.2 30.2 13.4 28 13.2C27.2 9.5 24 7 20 7C16.8 7 14.2 8.8 13 11.4C12 10.8 10.8 10.5 9.5 10.5C6.5 10.5 4 12.8 4 15.8C4 19.2 3.5 22 5 22Z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
          <path d="M20 10.5L21 13.5L24 14.5L21 15.5L20 18.5L19 15.5L16 14.5L19 13.5L20 10.5Z" fill="#FFD426" />
        </svg>
      </>
    );
}
