import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const SylvanNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #F0FDF4 0%, #DCFCE7 48%, #ECFCCB 100%)',
  rimGradient: 'linear-gradient(95deg, #047857 0%, #10B981 42%, #84CC16 74%, #059669 100%)',
  innerBorder: 'rgba(16, 185, 129, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.46) 0%, rgba(132, 204, 22, 0.34) 60%, transparent 80%)',
  shadow: '0 10px 26px -10px rgba(4, 120, 87, 0.38), 0 0 18px -5px rgba(132, 204, 22, 0.42), inset 0 1.5px 0 rgba(255,255,255,0.95)',
  textGradient: 'linear-gradient(92deg, #064E3B 0%, #047857 44%, #4D7C0F 78%, #065F46 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
  sheenColor: 'rgba(255, 255, 255, 0.78)',
  sparkColorA: '#34D399',
  sparkColorB: '#FACC15',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'pill',
};

export function SylvanNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Curling emerald leaves & blossoms embracing left & right */}
        <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 39C12 36 6 28 7 18C8 10 14 5 22 4" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 12C6 11 3 7 4 3C9 4 13 7 13 12Z" fill="#34D399" stroke="#065F46" strokeWidth="1.1" />
          <path d="M10 24C3 24 1 19 3 15C8 17 11 20 10 24Z" fill="#84CC16" stroke="#065F46" strokeWidth="1.1" />
          <path d="M14 35C7 36 5 32 7 28C11 29 14 32 14 35Z" fill="#6EE7B7" stroke="#065F46" strokeWidth="1.1" />
          <circle cx="15" cy="8" r="2.2" fill="#FACC15" />
        </svg>
        <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M22 39C12 36 6 28 7 18C8 10 14 5 22 4" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 12C6 11 3 7 4 3C9 4 13 7 13 12Z" fill="#34D399" stroke="#065F46" strokeWidth="1.1" />
          <path d="M10 24C3 24 1 19 3 15C8 17 11 20 10 24Z" fill="#84CC16" stroke="#065F46" strokeWidth="1.1" />
          <path d="M14 35C7 36 5 32 7 28C11 29 14 32 14 35Z" fill="#6EE7B7" stroke="#065F46" strokeWidth="1.1" />
          <circle cx="15" cy="8" r="2.2" fill="#FACC15" />
        </svg>
      </>
    );
}
