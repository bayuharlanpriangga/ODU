import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const ReactorBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 16%, rgba(74,222,128,0.28) 0%, transparent 48%), linear-gradient(145deg, #052E16 0%, #14532D 54%, #090D16 100%)',
  rimGradient: 'linear-gradient(125deg, #4ADE80 0%, #FACC15 48%, #22C55E 78%, #FEF08A 100%)',
  innerBorder: 'rgba(74, 222, 128, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(74,222,128,0.54) 0%, rgba(250,204,21,0.36) 58%, transparent 82%)',
  text: '#ECFCCB',
  metaText: '#4ADE80',
  shadow: '0 20px 44px -18px rgba(5,46,22,0.92), 0 0 26px -5px rgba(74,222,128,0.58), inset 0 1px 0 rgba(220,252,231,0.38)',
  dark: true,
  sheenColor: 'rgba(134, 239, 172, 0.38)',
  sparkA: '#4ADE80',
  sparkB: '#FACC15',
  dashedInner: true,
};

export function ReactorBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${spinCls}`}>
          <ellipse cx="20" cy="20" rx="16" ry="6" stroke="#4ADE80" strokeWidth="1.8" />
          <ellipse cx="20" cy="20" rx="16" ry="6" transform="rotate(60 20 20)" stroke="#FACC15" strokeWidth="1.8" />
          <ellipse cx="20" cy="20" rx="16" ry="6" transform="rotate(120 20 20)" stroke="#86EFAC" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="3.8" fill="#FEF08A" />
        </svg>
      </>
    );
}
