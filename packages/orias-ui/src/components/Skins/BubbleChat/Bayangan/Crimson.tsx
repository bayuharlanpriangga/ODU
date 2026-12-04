import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const CrimsonBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 16%, rgba(225,29,72,0.34) 0%, transparent 48%), linear-gradient(145deg, #1C030C 0%, #6B0724 54%, #9F1239 100%)',
  rimGradient: 'linear-gradient(125deg, #FB7185 0%, #E11D48 42%, #FFE4E6 70%, #9F1239 100%)',
  innerBorder: 'rgba(253, 164, 175, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(225,29,72,0.56) 0%, rgba(136,19,55,0.42) 60%, transparent 82%)',
  text: '#FFF1F2',
  metaText: '#FDA4AF',
  shadow: '0 20px 44px -18px rgba(76,5,25,0.92), 0 0 24px -5px rgba(225,29,72,0.56), inset 0 1px 0 rgba(255,228,230,0.36)',
  dark: true,
  sheenColor: 'rgba(255, 228, 230, 0.34)',
  sparkA: '#FDA4AF',
  sparkB: '#E11D48',
};

export function CrimsonBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="28" height="36" viewBox="0 0 28 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-2.5 z-20 ${wingCls}`}>
          <path d="M14 3 C20 12 24 18 24 23 A10 10 0 0 1 4 23 C4 18 8 12 14 3 Z" fill="#E11D48" stroke="#FFE4E6" strokeWidth="1.6" />
        </svg>
      </>
    );
}
