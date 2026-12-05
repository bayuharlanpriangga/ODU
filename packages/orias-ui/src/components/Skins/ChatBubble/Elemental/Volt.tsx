import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const VoltBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 12%, rgba(250,204,21,0.28) 0%, transparent 44%), radial-gradient(circle at 12% 88%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #08112E 0%, #152459 54%, #1E1B52 100%)',
  rimGradient: 'linear-gradient(125deg, #FACC15 0%, #38BDF8 40%, #FEF08A 70%, #6366F1 100%)',
  innerBorder: 'rgba(250, 204, 21, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(250,204,21,0.54) 0%, rgba(56,189,248,0.46) 58%, transparent 82%)',
  text: '#F8FAFC',
  metaText: '#FDE047',
  shadow: '0 20px 44px -18px rgba(23,37,84,0.92), 0 0 28px -5px rgba(250,204,21,0.62), inset 0 1px 0 rgba(254,240,138,0.4)',
  dark: true,
  sheenColor: 'rgba(250, 204, 21, 0.38)',
  sparkA: '#FACC15',
  sparkB: '#38BDF8',
};

export function VoltBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const voltCls = animated ? 'orias-skin-volt' : '';

  return (
      <>
        {/* High-voltage crackling lightning bolt top-right */}
        <svg width="36" height="42" viewBox="0 0 36 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 -right-3 z-20 ${voltCls}`}>
          <path d="M22 2L6 22H17L13 40L30 19H18.5L22 2Z" fill="#FACC15" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        {/* Counter electric arc bolt bottom-left */}
        <svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-3 -left-2.5 z-20 ${voltCls}`}>
          <path d="M17 2L5 17H13.5L10.5 30L23 14.5H14.5L17 2Z" fill="#38BDF8" stroke="#FACC15" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </>
    );
}
