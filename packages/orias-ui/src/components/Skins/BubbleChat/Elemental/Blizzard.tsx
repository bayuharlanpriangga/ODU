import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const BlizzardBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 85% 14%, rgba(186,230,253,0.45) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #F0F9FF 52%, #E0F2FE 100%)',
  rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #FFFFFF 42%, #94A3B8 74%, #7DD3FC 100%)',
  innerBorder: 'rgba(56, 189, 248, 0.32)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(186,230,253,0.62) 0%, rgba(56,189,248,0.34) 58%, transparent 82%)',
  text: '#0F172A',
  metaText: '#0369A1',
  shadow: '0 18px 36px -18px rgba(30,58,95,0.36), 0 0 24px -6px rgba(125,211,252,0.56), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.88)',
  sparkA: '#38BDF8',
  sparkB: '#94A3B8',
};

export function BlizzardBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${spinCls}`}>
          <line x1="5" y1="18" x2="31" y2="18" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="18" y1="5" x2="18" y2="31" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="9" y1="9" x2="27" y2="27" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="9" x2="9" y2="27" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="18" cy="18" r="3.2" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${spinCls}`}>
          <line x1="4" y1="12" x2="20" y2="12" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="4" x2="12" y2="20" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </>
    );
}
