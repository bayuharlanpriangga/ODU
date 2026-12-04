import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const GlacierNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #F0F9FF 0%, #D8F3FF 42%, #E0E7FF 78%, #F0FDFA 100%)',
  rimGradient: 'linear-gradient(95deg, #0284C7 0%, #38BDF8 35%, #2DD4BF 65%, #818CF8 100%)',
  innerBorder: 'rgba(14, 165, 233, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.54) 0%, rgba(45, 212, 191, 0.34) 58%, transparent 80%)',
  shadow: '0 10px 26px -10px rgba(2, 132, 199, 0.44), 0 0 20px -4px rgba(56, 189, 248, 0.55), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  textGradient: 'linear-gradient(92deg, #0C4A6E 0%, #0284C7 42%, #4338CA 74%, #0F766E 100%)',
  textGlow: 'drop-shadow(0 1px 6px rgba(56, 189, 248, 0.34))',
  sheenColor: 'rgba(255, 255, 255, 0.88)',
  sparkColorA: '#38BDF8',
  sparkColorB: '#2DD4BF',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'bevel',
};

export function GlacierNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        {/* Glacial crystalline shards framing left & right */}
        <svg width="24" height="42" viewBox="0 0 24 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M18 4L8 12L14 17L2 21L14 25L8 30L18 38L20 21L18 4Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M16 11L9 21L16 31" stroke="#38BDF8" strokeWidth="1.2" />
        </svg>
        <svg width="24" height="42" viewBox="0 0 24 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M18 4L8 12L14 17L2 21L14 25L8 30L18 38L20 21L18 4Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M16 11L9 21L16 31" stroke="#38BDF8" strokeWidth="1.2" />
        </svg>
        {/* Floating frost snowflake crest */}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 right-3 z-30 ${scaleClass} ${spinCls}`}>
          <path d="M10 2V18M2 10H18M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" stroke="#0EA5E9" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="10" cy="10" r="2.2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.1" />
        </svg>
      </>
    );
}
