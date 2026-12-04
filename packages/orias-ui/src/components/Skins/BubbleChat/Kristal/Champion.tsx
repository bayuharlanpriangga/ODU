import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const ChampionBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 12% 12%, rgba(250,204,21,0.28) 0%, transparent 48%), radial-gradient(circle at 90% 88%, rgba(16,185,129,0.24) 0%, transparent 48%), linear-gradient(145deg, #FFFDF4 0%, #FEF3C7 52%, #DCFCE7 100%)',
  rimGradient: 'linear-gradient(125deg, #B45309 0%, #FACC15 38%, #10B981 74%, #D97706 100%)',
  innerBorder: 'rgba(180, 83, 9, 0.3)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.46) 0%, rgba(16,185,129,0.34) 58%, transparent 80%)',
  text: '#1C1917',
  metaText: '#92400E',
  shadow: '0 18px 38px -18px rgba(180,83,9,0.44), 0 0 22px -6px rgba(16,185,129,0.4), inset 0 1.5px 0 rgba(255,255,255,0.95)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.78)',
  sparkA: '#FACC15',
  sparkB: '#10B981',
};

export function ChampionBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Grand champion laurel crown crest top-right */}
        <svg width="44" height="32" viewBox="0 0 44 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <path d="M13 27C5 21 5 10 13 4M31 27C39 21 39 10 31 4" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="9" cy="15" rx="4.5" ry="2.2" transform="rotate(-24 9 15)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="35" cy="15" rx="4.5" ry="2.2" transform="rotate(24 35 15)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
          <path d="M22 6L24.5 13.5L32 16L24.5 18.5L22 26L19.5 18.5L12 16L19.5 13.5L22 6Z" fill="#FFD426" stroke="#B45309" strokeWidth="1" />
        </svg>
        {/* Emerald-gold laurel branch hugging bottom-left */}
        <svg width="42" height="24" viewBox="0 0 42 24" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20">
          <path d="M4 6C7 16 17 20 38 19" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="14" cy="15" rx="5" ry="2.4" transform="rotate(18 14 15)" fill="#34D399" stroke="#047857" strokeWidth="1" />
          <ellipse cx="26" cy="18" rx="5" ry="2.4" transform="rotate(5 26 18)" fill="#FACC15" stroke="#B45309" strokeWidth="1" />
        </svg>
      </>
    );
}
