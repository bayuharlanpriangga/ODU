import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const GrimoireNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #160C33 0%, #2F156C 48%, #16285A 100%)',
  rimGradient: 'linear-gradient(95deg, #C084FC 0%, #38BDF8 48%, #A855F7 78%, #F0ABFC 100%)',
  innerBorder: 'rgba(192, 132, 252, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.55) 0%, rgba(56, 189, 248, 0.35) 58%, transparent 80%)',
  shadow: '0 12px 28px -10px rgba(76, 29, 149, 0.8), 0 0 20px -4px rgba(168, 85, 247, 0.55), inset 0 1px 0 rgba(233,213,255,0.34)',
  textGradient: 'linear-gradient(92deg, #F5F3FF 0%, #D8B4FE 40%, #7DD3FC 72%, #FFFFFF 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(192, 132, 252, 0.65))',
  sheenColor: 'rgba(192, 132, 252, 0.4)',
  sparkColorA: '#38BDF8',
  sparkColorB: '#E879F9',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
};

export function GrimoireNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Sculpted mystic runic brackets flanking left & right */}
        <svg width="24" height="44" viewBox="0 0 24 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M18 3L6 14V30L18 41" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 10L4 22L12 34L17 22L12 10Z" fill="#2E1065" stroke="#38BDF8" strokeWidth="1.4" />
          <circle cx="11" cy="22" r="2.2" fill="#38BDF8" />
        </svg>
        <svg width="24" height="44" viewBox="0 0 24 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M18 3L6 14V30L18 41" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 10L4 22L12 34L17 22L12 10Z" fill="#2E1065" stroke="#38BDF8" strokeWidth="1.4" />
          <circle cx="11" cy="22" r="2.2" fill="#38BDF8" />
        </svg>
      </>
    );
}
