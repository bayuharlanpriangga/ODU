import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const MonarchBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 50% 0%, rgba(250,204,21,0.32) 0%, transparent 46%), radial-gradient(circle at 90% 90%, rgba(124,58,237,0.18) 0%, transparent 46%), linear-gradient(145deg, #FFFFFF 0%, #FAF5FF 48%, #FEF9C3 100%)',
  rimGradient: 'linear-gradient(125deg, #5227CC 0%, #F59E0B 38%, #FDE047 68%, #7C3AED 100%)',
  innerBorder: 'rgba(217, 119, 6, 0.32)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(250,204,21,0.5) 0%, rgba(124,58,237,0.36) 58%, transparent 80%)',
  text: '#1E1433',
  metaText: '#B45309',
  shadow: '0 18px 38px -18px rgba(82,39,204,0.45), 0 0 24px -6px rgba(250,204,21,0.55), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.82)',
  sparkA: '#FFD426',
  sparkB: '#7C3AED',
};

export function MonarchBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Grand royal crown perched atop */}
        <svg width="44" height="28" viewBox="0 0 44 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 left-5 z-20 ${wingCls}`}>
          <path d="M4 24L7 8L15 15L22 3.5L29 15L37 8L40 24H4Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="22" cy="17" r="2.8" fill="#5227CC" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="12.5" cy="19" r="1.8" fill="#38BDF8" />
          <circle cx="31.5" cy="19" r="1.8" fill="#38BDF8" />
        </svg>
        {/* Twin faceted crystal gems on bottom corners */}
        <svg width="22" height="24" viewBox="0 0 22 24" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -right-2 z-20">
          <path d="M11 2L19 12L11 22L3 12L11 2Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.5" />
          <path d="M11 6L15 12L11 18L7 12L11 6Z" fill="#7C3AED" />
        </svg>
      </>
    );
}
