import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const PhantomBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 84% 14%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #0B1120 0%, #1E293B 54%, #1E1B4B 100%)',
  rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #E0F2FE 40%, #818CF8 72%, #7DD3FC 100%)',
  innerBorder: 'rgba(125, 211, 252, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(56,189,248,0.48) 0%, rgba(99,102,241,0.36) 60%, transparent 82%)',
  text: '#ECFEFF',
  metaText: '#7DD3FC',
  shadow: '0 20px 42px -18px rgba(11,17,32,0.9), 0 0 24px -5px rgba(56,189,248,0.54), inset 0 1px 0 rgba(224,242,254,0.38)',
  dark: true,
  sheenColor: 'rgba(186, 230, 253, 0.36)',
  sparkA: '#7DD3FC',
  sparkB: '#A5B4FC',
};

export function PhantomBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const flameCls = animated ? 'orias-skin-flame' : '';

  return (
      <>
        <svg width="30" height="38" viewBox="0 0 30 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 -right-2.5 z-20 ${flameCls}`}>
          <path d="M6 26 C5 14 14 9 12 2 C23 11 25 21 18 31 C12 37 6 33 6 26 Z" fill="#7DD3FC" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
        <svg width="24" height="30" viewBox="0 0 30 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-3 -left-2 z-20 ${flameCls}`}>
          <path d="M6 26 C5 14 14 9 12 2 C23 11 25 21 18 31 C12 37 6 33 6 26 Z" fill="#A5B4FC" fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      </>
    );
}
