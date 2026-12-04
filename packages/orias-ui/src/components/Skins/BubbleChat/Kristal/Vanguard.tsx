import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const VanguardBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 12% 12%, rgba(6,182,212,0.28) 0%, transparent 46%), radial-gradient(circle at 90% 88%, rgba(236,72,153,0.24) 0%, transparent 46%), linear-gradient(145deg, #070D20 0%, #111F42 54%, #25134B 100%)',
  rimGradient: 'linear-gradient(125deg, #06B6D4 0%, #38BDF8 34%, #EC4899 68%, #8B5CF6 100%)',
  innerBorder: 'rgba(34, 211, 238, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(6,182,212,0.56) 0%, rgba(236,72,153,0.4) 58%, transparent 82%)',
  text: '#ECFEFF',
  metaText: '#67E8F9',
  shadow: '0 20px 42px -18px rgba(6,182,212,0.65), 0 0 26px -6px rgba(236,72,153,0.48), inset 0 1px 0 rgba(103,232,249,0.42)',
  dark: true,
  sheenColor: 'rgba(34, 211, 238, 0.36)',
  sparkA: '#22D3EE',
  sparkB: '#F472B6',
};

export function VanguardBubbleArt(_props: BubbleStyleArtProps): ReactNode {
  return (
      <>
        {/* 4-Corner Neon Sci-Fi HUD Targeting Brackets */}
        <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 z-20">
          <path d="M4 22V8L9 3H28" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="square" />
          <rect x="10" y="7" width="8" height="2.5" fill="#EC4899" />
        </svg>
        <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -top-2 -right-2 -scale-x-100 z-20">
          <path d="M4 22V8L9 3H28" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="square" />
          <rect x="10" y="7" width="4" height="4" fill="#FACC15" />
        </svg>
        <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 rotate-180 z-20">
          <path d="M4 22V8L9 3H28" stroke="#EC4899" strokeWidth="2.4" strokeLinecap="square" />
        </svg>
      </>
    );
}
