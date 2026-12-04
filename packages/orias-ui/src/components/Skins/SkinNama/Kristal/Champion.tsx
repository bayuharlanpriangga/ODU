import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const ChampionNameSpec: NameplateSpec = {
  plateBg: 'linear-gradient(115deg, #FFFDF2 0%, #FEF3C7 48%, #D1FAE5 96%)',
  rimGradient: 'linear-gradient(95deg, #B45309 0%, #FACC15 38%, #10B981 74%, #D97706 100%)',
  innerBorder: 'rgba(180, 83, 9, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.46) 0%, rgba(16, 185, 129, 0.32) 60%, transparent 80%)',
  shadow: '0 10px 26px -10px rgba(180, 83, 9, 0.4), 0 0 18px -5px rgba(16, 185, 129, 0.35), inset 0 1.5px 0 rgba(255,255,255,0.94)',
  textGradient: 'linear-gradient(92deg, #78350F 0%, #B45309 42%, #047857 76%, #92400E 100%)',
  textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.8))',
  sheenColor: 'rgba(255, 255, 255, 0.76)',
  sparkColorA: '#FACC15',
  sparkColorB: '#10B981',
  animClass: 'orias-name-flow',
  dark: false,
  shape: 'crest',
};

export function ChampionNameArt({ scaleClass }: NameStyleArtProps): ReactNode {
  return (
      <>
        {/* Symmetrical sweeping golden-emerald champion laurel wreaths */}
        <svg width="28" height="46" viewBox="0 0 28 46" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
          <path d="M22 41C11 36 6 29 6 22C6 15 11 8 22 4" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="9" cy="14" rx="4.5" ry="2.2" transform="rotate(-35 9 14)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="6.5" cy="22" rx="4.8" ry="2.3" transform="rotate(-12 6.5 22)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
          <ellipse cx="9.5" cy="30" rx="4.5" ry="2.2" transform="rotate(24 9.5 30)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="15" cy="37" rx="4.2" ry="2" transform="rotate(42 15 37)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
        </svg>
        <svg width="28" height="46" viewBox="0 0 28 46" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
          <path d="M22 41C11 36 6 29 6 22C6 15 11 8 22 4" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="9" cy="14" rx="4.5" ry="2.2" transform="rotate(-35 9 14)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="6.5" cy="22" rx="4.8" ry="2.3" transform="rotate(-12 6.5 22)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
          <ellipse cx="9.5" cy="30" rx="4.5" ry="2.2" transform="rotate(24 9.5 30)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="15" cy="37" rx="4.2" ry="2" transform="rotate(42 15 37)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
        </svg>
      </>
    );
}
