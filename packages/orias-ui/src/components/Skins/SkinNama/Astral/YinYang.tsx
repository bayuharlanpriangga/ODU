import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const YinYangNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(108deg, #030306 0%, #090910 48.5%, #FFFFFF 51.5%, #FFFFFF 100%)',
  rimGradient: 'linear-gradient(95deg, #020205 0%, #94A3B8 38%, #FFFFFF 68%, #020205 100%)',
  innerBorder: 'rgba(148, 163, 184, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(9, 9, 16, 0.48) 0%, rgba(148, 163, 184, 0.3) 60%, transparent 80%)',
  shadow: '0 12px 28px -10px rgba(2, 2, 5, 0.72), 0 0 18px -4px rgba(148, 163, 184, 0.38), inset 0 1px 0 rgba(255,255,255,0.45)',
  textGradient: 'none',
  textGlow: 'none',
  sheenColor: 'rgba(226, 232, 240, 0.16)',
  sparkColorA: '#FFFFFF',
  sparkColorB: '#020205',
  animClass: '',
  dark: true,
  shape: 'pill',
  invertText: true,
};

export function YinYangNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${spinCls}`}>
          <circle cx="12" cy="12" r="9.5" fill="#FFFFFF" stroke="#1A1429" strokeWidth="1.6" />
          <path d="M12 2.5 A9.5 9.5 0 0 1 12 21.5 A4.75 4.75 0 0 1 12 12 A4.75 4.75 0 0 0 12 2.5 Z" fill="#1A1429" />
          <circle cx="12" cy="7.25" r="1.9" fill="#1A1429" />
          <circle cx="12" cy="16.75" r="1.9" fill="#FFFFFF" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -top-2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M12 3L14 10L21 12L14 14L12 21L10 14L3 12L10 10L12 3Z" fill="#F59E0B" stroke="#1A1429" strokeWidth="1.2" />
        </svg>
      </>
    );
}
