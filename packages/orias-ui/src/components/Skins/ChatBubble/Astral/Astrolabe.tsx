import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const AstrolabeBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 88% 12%, rgba(251,191,36,0.22) 0%, transparent 45%), radial-gradient(circle at 12% 92%, rgba(99,102,241,0.26) 0%, transparent 48%), linear-gradient(145deg, #110F2E 0%, #1F194F 54%, #312352 100%)',
  rimGradient: 'linear-gradient(125deg, #F59E0B 0%, #FEF08A 38%, #D97706 70%, #818CF8 100%)',
  innerBorder: 'rgba(253, 224, 71, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.48) 0%, rgba(67,56,202,0.42) 58%, transparent 80%)',
  text: '#FEFCE8',
  metaText: '#FCD34D',
  shadow: '0 20px 42px -18px rgba(15,13,38,0.88), 0 0 24px -6px rgba(245,158,11,0.52), inset 0 1px 0 rgba(254,240,138,0.38)',
  dark: true,
  sheenColor: 'rgba(254, 240, 138, 0.3)',
  sparkA: '#FDE047',
  sparkB: '#818CF8',
  dashedInner: true,
};

export function AstrolabeBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        {/* Rotating golden astrolabe compass crest */}
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-4 z-20 ${spinCls}`}>
          <circle cx="21" cy="21" r="15" stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="21" cy="21" r="9.5" stroke="#FEF08A" strokeWidth="1.3" />
          <path d="M21 3V39M3 21H39" stroke="#F59E0B" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="3" fill="#FDE047" />
        </svg>
        {/* Golden filigree corner bracket bottom-left */}
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 z-20">
          <path d="M4 6V20C4 23.3 6.7 26 10 26H24" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="8" cy="22" r="2.5" fill="#FEF08A" />
        </svg>
      </>
    );
}
