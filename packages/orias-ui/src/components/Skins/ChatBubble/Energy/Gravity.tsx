import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const GravityBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 84% 16%, rgba(245,158,11,0.32) 0%, transparent 46%), linear-gradient(145deg, #03020A 0%, #1E1B4B 54%, #451A03 100%)',
  rimGradient: 'linear-gradient(125deg, #F59E0B 0%, #FEF08A 38%, #6366F1 72%, #D97706 100%)',
  innerBorder: 'rgba(251, 191, 36, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.52) 0%, rgba(67,56,202,0.46) 60%, transparent 82%)',
  text: '#FEFCE8',
  metaText: '#FBBF24',
  shadow: '0 20px 44px -18px rgba(3,2,10,0.95), 0 0 26px -5px rgba(245,158,11,0.54), inset 0 1px 0 rgba(254,240,138,0.36)',
  dark: true,
  sheenColor: 'rgba(251, 191, 36, 0.32)',
  sparkA: '#FBBF24',
  sparkB: '#818CF8',
};

export function GravityBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="46" height="32" viewBox="0 0 46 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
          <ellipse cx="23" cy="16" rx="19" ry="6" transform="rotate(-14 23 16)" stroke="#FBBF24" strokeWidth="2.4" />
          <circle cx="23" cy="16" r="7.5" fill="#03020A" stroke="#F59E0B" strokeWidth="1.6" />
        </svg>
      </>
    );
}
