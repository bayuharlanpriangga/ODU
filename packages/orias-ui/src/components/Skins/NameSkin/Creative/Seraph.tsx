import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const SeraphNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #EFF6FF 46%, #FFFBEB 85%, #F5F3FF 100%)',
  rimGradient: 'linear-gradient(95deg, #60A5FA 0%, #FFD426 44%, #A78BFA 78%, #93C5FD 100%)',
  innerBorder: 'rgba(245, 158, 11, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(147, 197, 253, 0.58) 0%, rgba(255, 212, 38, 0.42) 60%, transparent 82%)',
  shadow: '0 10px 28px -10px rgba(59, 130, 246, 0.42), 0 0 22px -4px rgba(255, 212, 38, 0.52), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  textGradient: 'linear-gradient(92deg, #1E3A8A 0%, #4F46E5 42%, #B45309 76%, #2563EB 100%)',
  textGlow: 'drop-shadow(0 1px 6px rgba(147, 197, 253, 0.45))',
  sheenColor: 'rgba(255, 255, 255, 0.9)',
  sparkColorA: '#FFD426',
  sparkColorB: '#60A5FA',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'crest',
};

export function SeraphNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Grand sweeping feathered angel wings unfurling from both sides */}
        <svg width="34" height="44" viewBox="0 0 34 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M30 33C17 34 7 26 2 10C10 11 17 14 23 20C18 18 12 18 7 18C13 24 20 27 29 28" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M27 36C18 37 11 33 7 27C14 28 21 30 27 32" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
        <svg width="34" height="44" viewBox="0 0 34 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
          <path d="M30 33C17 34 7 26 2 10C10 11 17 14 23 20C18 18 12 18 7 18C13 24 20 27 29 28" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M27 36C18 37 11 33 7 27C14 28 21 30 27 32" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
        {/* Floating golden halo above center */}
        <svg width="38" height="12" viewBox="0 0 38 12" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${floatCls}`}>
          <ellipse cx="19" cy="6" rx="15" ry="3.6" stroke="#F59E0B" strokeWidth="2" />
          <ellipse cx="19" cy="6" rx="15" ry="3.6" stroke="#FEF08A" strokeWidth="0.9" />
        </svg>
      </>
    );
}
