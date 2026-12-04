import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const TideNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #062244 0%, #0B4B7A 48%, #0E7490 100%)',
  rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #67E8F9 40%, #2DD4BF 72%, #60A5FA 100%)',
  innerBorder: 'rgba(125, 211, 252, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(14, 165, 233, 0.56) 0%, rgba(45, 212, 191, 0.36) 60%, transparent 82%)',
  shadow: '0 12px 28px -10px rgba(8, 47, 73, 0.8), 0 0 20px -4px rgba(56, 189, 248, 0.55), inset 0 1px 0 rgba(186,230,253,0.42)',
  textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #BAE6FD 40%, #99F6E4 74%, #E0F2FE 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(56, 189, 248, 0.65))',
  sheenColor: 'rgba(186, 230, 253, 0.42)',
  sparkColorA: '#7DD3FC',
  sparkColorB: '#5EEAD4',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'pill',
};

export function TideNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Sculpted curling ocean wave crests framing left & right */}
        <svg width="28" height="42" viewBox="0 0 28 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 36C11 36 4 29 5 19C6 11 12 6 19 8C14 11 12 16 14 21C16 26 20 29 24 29" fill="#38BDF8" fillOpacity="0.35" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10" cy="11" r="2.2" fill="#E0F2FE" />
          <circle cx="6" cy="24" r="1.6" fill="#5EEAD4" />
        </svg>
        <svg width="28" height="42" viewBox="0 0 28 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 36C11 36 4 29 5 19C6 11 12 6 19 8C14 11 12 16 14 21C16 26 20 29 24 29" fill="#38BDF8" fillOpacity="0.35" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10" cy="11" r="2.2" fill="#E0F2FE" />
          <circle cx="6" cy="24" r="1.6" fill="#5EEAD4" />
        </svg>
      </>
    );
}
