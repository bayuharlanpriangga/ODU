import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const VenomBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 84% 16%, rgba(132,204,22,0.28) 0%, transparent 48%), radial-gradient(circle at 14% 86%, rgba(168,85,247,0.26) 0%, transparent 48%), linear-gradient(145deg, #0A140E 0%, #1A2E05 52%, #3B0764 100%)',
  rimGradient: 'linear-gradient(125deg, #84CC16 0%, #BEF264 40%, #A855F7 74%, #22C55E 100%)',
  innerBorder: 'rgba(163, 230, 53, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(132,204,22,0.52) 0%, rgba(168,85,247,0.38) 60%, transparent 82%)',
  text: '#ECFCCB',
  metaText: '#A3E635',
  shadow: '0 20px 42px -18px rgba(20,83,45,0.9), 0 0 24px -6px rgba(163,230,53,0.54), inset 0 1px 0 rgba(217,249,157,0.38)',
  dark: true,
  sheenColor: 'rgba(190, 242, 100, 0.34)',
  sparkA: '#A3E635',
  sparkB: '#C084FC',
};

export function VenomBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <circle cx="17" cy="18" r="10" fill="#A3E635" fillOpacity="0.88" stroke="#14532D" strokeWidth="1.6" />
          <circle cx="25" cy="9" r="4.5" fill="#C084FC" stroke="#14532D" strokeWidth="1.2" />
          <circle cx="14" cy="15" r="2.2" fill="#FFFFFF" opacity="0.8" />
        </svg>
        <svg width="22" height="28" viewBox="0 0 22 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 -left-2 z-20">
          <path d="M11 3 C15 10 18 14 18 18 A7 7 0 0 1 4 18 C4 14 7 10 11 3 Z" fill="#84CC16" stroke="#14532D" strokeWidth="1.4" />
        </svg>
      </>
    );
}
