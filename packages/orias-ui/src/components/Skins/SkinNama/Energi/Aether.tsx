import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const AetherNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #EEF2FF 0%, #E0E7FF 46%, #E0F2FE 100%)',
  rimGradient: 'linear-gradient(95deg, #4F46E5 0%, #38BDF8 46%, #A5B4FC 76%, #6366F1 100%)',
  innerBorder: 'rgba(99, 102, 241, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.46) 0%, rgba(56, 189, 248, 0.38) 58%, transparent 82%)',
  shadow: '0 10px 26px -10px rgba(79, 70, 229, 0.45), 0 0 22px -4px rgba(56, 189, 248, 0.55), inset 0 1.5px 0 rgba(255,255,255,0.94)',
  textGradient: 'linear-gradient(92deg, #312E81 0%, #4F46E5 46%, #0284C7 80%, #3730A3 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
  sheenColor: 'rgba(255, 255, 255, 0.8)',
  sparkColorA: '#6366F1',
  sparkColorB: '#38BDF8',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'crest',
};

export function AetherNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <polygon points="9,2 15,12 9,22 3,12" fill="#EFF6FF" stroke="#4F46E5" strokeWidth="1.5" />
          <circle cx="9" cy="12" r="2" fill="#38BDF8" />
        </svg>
        <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <polygon points="9,2 15,12 9,22 3,12" fill="#EFF6FF" stroke="#4F46E5" strokeWidth="1.5" />
          <circle cx="9" cy="12" r="2" fill="#38BDF8" />
        </svg>
      </>
    );
}
