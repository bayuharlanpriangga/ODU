import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const NekoNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFF5FB 0%, #FCE7F3 45%, #F3E8FF 84%, #EFF6FF 100%)',
  rimGradient: 'linear-gradient(95deg, #8B5CF6 0%, #F472B6 44%, #38BDF8 78%, #C084FC 100%)',
  innerBorder: 'rgba(236, 72, 153, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(244, 114, 182, 0.5) 0%, rgba(139, 92, 246, 0.36) 60%, transparent 80%)',
  shadow: '0 10px 26px -10px rgba(147, 51, 234, 0.4), 0 0 20px -5px rgba(244, 114, 182, 0.52), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  textGradient: 'linear-gradient(92deg, #581C87 0%, #DB2777 48%, #2563EB 84%, #7C3AED 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
  sheenColor: 'rgba(255, 255, 255, 0.84)',
  sparkColorA: '#F472B6',
  sparkColorB: '#A78BFA',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function NekoNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Twin adorable crystal cat ears perched atop left & right */}
        <svg width="22" height="19" viewBox="0 0 22 19" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3 left-3 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M2 18L5 2L19 15.5L2 18Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5.5 14.5L7.2 6.8L14 14L5.5 14.5Z" fill="#F472B6" />
        </svg>
        <svg width="22" height="19" viewBox="0 0 22 19" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3 right-3 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M2 18L5 2L19 15.5L2 18Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5.5 14.5L7.2 6.8L14 14L5.5 14.5Z" fill="#F472B6" />
        </svg>
        {/* Cute jingle bell charm at bottom center */}
        <svg width="16" height="14" viewBox="0 0 16 14" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 z-30 ${scaleClass}`}>
          <circle cx="8" cy="7" r="4.5" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
          <path d="M5.5 8.5H10.5" stroke="#B45309" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      </>
    );
}
