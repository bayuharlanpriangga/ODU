import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const GrimoireBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 14% 12%, rgba(192,132,252,0.26) 0%, transparent 48%), radial-gradient(circle at 86% 88%, rgba(56,189,248,0.24) 0%, transparent 48%), linear-gradient(145deg, #140B30 0%, #2C1566 52%, #15285A 100%)',
  rimGradient: 'linear-gradient(125deg, #C084FC 0%, #38BDF8 44%, #A855F7 76%, #F0ABFC 100%)',
  innerBorder: 'rgba(192, 132, 252, 0.4)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(168,85,247,0.55) 0%, rgba(56,189,248,0.36) 58%, transparent 80%)',
  text: '#F5F3FF',
  metaText: '#C4B5FD',
  shadow: '0 20px 42px -18px rgba(76,29,149,0.88), 0 0 26px -6px rgba(168,85,247,0.56), inset 0 1px 0 rgba(233,213,255,0.34)',
  dark: true,
  sheenColor: 'rgba(192, 132, 252, 0.34)',
  sparkA: '#38BDF8',
  sparkB: '#E879F9',
  dashedInner: true,
};

export function GrimoireBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Glowing floating arcane sigil top-right */}
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
          <path d="M20 3L34 20L20 37L6 20L20 3Z" fill="#2E1065" stroke="#C084FC" strokeWidth="1.8" />
          <path d="M20 9L28 20L20 31L12 20L20 9Z" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="20" cy="20" r="3.4" fill="#38BDF8" />
        </svg>
        {/* Opposing mystic runic corner filigree */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 z-20">
          <path d="M22 4H8L4 8V22" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="9" r="2.2" fill="#38BDF8" />
        </svg>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 z-20">
          <path d="M4 6V20L8 24H22" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </>
    );
}
