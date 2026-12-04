import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const GlacierBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 18% 8%, rgba(45,212,191,0.28) 0%, transparent 48%), radial-gradient(circle at 86% 18%, rgba(56,189,248,0.34) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #DFF4FF 48%, #E9E5FF 100%)',
  rimGradient: 'linear-gradient(125deg, #0284C7 0%, #38BDF8 36%, #2DD4BF 66%, #818CF8 100%)',
  innerBorder: 'rgba(14, 165, 233, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(56,189,248,0.54) 0%, rgba(45,212,191,0.36) 58%, transparent 80%)',
  text: '#0C2D48',
  metaText: '#0369A1',
  shadow: '0 18px 38px -18px rgba(2,132,199,0.48), 0 0 24px -5px rgba(56,189,248,0.56), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.88)',
  sparkA: '#38BDF8',
  sparkB: '#2DD4BF',
};

export function GlacierBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        {/* Glacial icicle spires top-right */}
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${spinCls}`}>
          <path d="M21 3V39M3 21H39M8.5 8.5L33.5 33.5M33.5 8.5L8.5 33.5" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M21 8L25 13M21 8L17 13M21 34L25 29M21 34L17 29M8 21L13 17M8 21L13 25M34 21L29 17M34 21L29 25" stroke="#2DD4BF" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="21" cy="21" r="4.2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
        </svg>
        {/* Hanging crystalline icicle cluster bottom-left */}
        <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-4 z-20">
          <path d="M4 4L9 20L14 4L19 24L25 4L29 16L32 4H4Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </>
    );
}
