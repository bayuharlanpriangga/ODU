import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const BlizzardNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #F0F9FF 48%, #E0F2FE 100%)',
  rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #FFFFFF 42%, #94A3B8 74%, #7DD3FC 100%)',
  innerBorder: 'rgba(56, 189, 248, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(186, 230, 253, 0.68) 0%, rgba(56, 189, 248, 0.32) 58%, transparent 82%)',
  shadow: '0 10px 26px -10px rgba(30, 58, 95, 0.36), 0 0 22px -4px rgba(125, 211, 252, 0.58), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  textGradient: 'linear-gradient(92deg, #0F172A 0%, #0369A1 48%, #334155 80%, #0284C7 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.9))',
  sheenColor: 'rgba(255, 255, 255, 0.88)',
  sparkColorA: '#38BDF8',
  sparkColorB: '#94A3B8',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function BlizzardNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${spinCls}`}>
          <line x1="3" y1="11" x2="19" y2="11" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="11" y1="3" x2="11" y2="19" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="5.5" y1="5.5" x2="16.5" y2="16.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16.5" y1="5.5" x2="5.5" y2="16.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${spinCls}`}>
          <line x1="3" y1="11" x2="19" y2="11" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="11" y1="3" x2="11" y2="19" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </>
    );
}
