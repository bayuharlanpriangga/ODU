import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const SakuraNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFF5F9 0%, #FCE7F3 48%, #F3E8FF 100%)',
  rimGradient: 'linear-gradient(95deg, #DB2777 0%, #F472B6 38%, #FBCFE8 68%, #A855F7 100%)',
  innerBorder: 'rgba(236, 72, 153, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(244, 114, 182, 0.5) 0%, rgba(192, 132, 252, 0.32) 60%, transparent 80%)',
  shadow: '0 10px 26px -10px rgba(219, 39, 119, 0.4), 0 0 20px -5px rgba(244, 114, 182, 0.5), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  textGradient: 'linear-gradient(92deg, #831843 0%, #DB2777 45%, #9333EA 82%, #BE185D 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
  sheenColor: 'rgba(255, 255, 255, 0.84)',
  sparkColorA: '#F472B6',
  sparkColorB: '#FFD426',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function SakuraNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Blooming sakura clusters on opposing corners */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 -left-2.5 z-30 ${scaleClass} ${floatCls}`}>
          <circle cx="14" cy="7.5" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
          <circle cx="20" cy="12" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="17.8" cy="19" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
          <circle cx="10.2" cy="19" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="8" cy="12" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
          <circle cx="14" cy="14" r="2.6" fill="#FFD426" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2 -right-2 z-30 ${scaleClass} ${floatCls}`}>
          <circle cx="14" cy="7.5" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="20" cy="12" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
          <circle cx="17.8" cy="19" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="10.2" cy="19" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
          <circle cx="8" cy="12" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <circle cx="14" cy="14" r="2.4" fill="#FFD426" />
        </svg>
      </>
    );
}
