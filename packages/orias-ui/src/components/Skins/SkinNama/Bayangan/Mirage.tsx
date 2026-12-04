import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const MirageNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #1E1B4B 0%, #5B21B6 42%, #0369A1 76%, #9D174D 100%)',
  rimGradient: 'linear-gradient(95deg, #F472B6 0%, #A78BFA 34%, #38BDF8 68%, #FDE047 100%)',
  innerBorder: 'rgba(255, 255, 255, 0.48)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.52) 0%, rgba(56, 189, 248, 0.42) 60%, transparent 82%)',
  shadow: '0 12px 28px -10px rgba(49, 46, 129, 0.82), 0 0 22px -4px rgba(56, 189, 248, 0.52), inset 0 1px 0 rgba(255,255,255,0.52)',
  textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #F9A8D4 36%, #BAE6FD 70%, #FEF08A 100%)',
  textGlow: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.55))',
  sheenColor: 'rgba(255, 255, 255, 0.52)',
  sparkColorA: '#FFFFFF',
  sparkColorB: '#F472B6',
  animClass: 'orias-name-flow',
  dark: true,
  shape: 'bevel',
};

export function MirageNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="22" height="24" viewBox="0 0 22 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${floatCls}`}>
          <polygon points="11,2 20,12 11,22 2,12" fill="#FFFFFF" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="1.5" />
          <polygon points="11,6 16,12 11,18 6,12" fill="#F472B6" fillOpacity="0.6" />
        </svg>
        <svg width="18" height="20" viewBox="0 0 22 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${floatCls}`}>
          <polygon points="11,2 20,12 11,22 2,12" fill="#FEF9C3" fillOpacity="0.9" stroke="#A78BFA" strokeWidth="1.4" />
        </svg>
      </>
    );
}
