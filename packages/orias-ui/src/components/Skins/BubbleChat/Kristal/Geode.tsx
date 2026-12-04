import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const GeodeBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 14% 12%, rgba(217,70,239,0.28) 0%, transparent 48%), radial-gradient(circle at 88% 88%, rgba(168,85,247,0.3) 0%, transparent 48%), linear-gradient(145deg, #1E0B3B 0%, #3F1678 54%, #6B21A8 100%)',
  rimGradient: 'linear-gradient(125deg, #A855F7 0%, #F0ABFC 40%, #7C3AED 72%, #E879F9 100%)',
  innerBorder: 'rgba(240, 171, 252, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(192,132,252,0.56) 0%, rgba(126,34,206,0.46) 58%, transparent 82%)',
  text: '#FAF5FF',
  metaText: '#E9D5FF',
  shadow: '0 20px 42px -18px rgba(88,28,135,0.88), 0 0 26px -5px rgba(217,70,239,0.54), inset 0 1px 0 rgba(245,208,254,0.38)',
  dark: true,
  sheenColor: 'rgba(245, 208, 254, 0.34)',
  sparkA: '#F0ABFC',
  sparkB: '#C084FC',
};

export function GeodeBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Dramatic protruding amethyst crystal spires top-right */}
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 -right-3.5 z-20 ${wingCls}`}>
          <path d="M22 3L32 14L28 34H15L11 14L22 3Z" fill="#C084FC" stroke="#F5D0FE" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M22 3V34" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.6" />
          <path d="M10 15L16 23L12 34H6L10 15Z" fill="#9333EA" stroke="#E9D5FF" strokeWidth="1.2" />
          <path d="M33 17L38 25L34 34H29L33 17Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="1.1" />
        </svg>
        {/* Secondary crystal cluster bottom-left */}
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 -left-2.5 z-20">
          <path d="M8 26L4 14L11 6L18 16L15 26H8Z" fill="#A855F7" stroke="#F5D0FE" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M17 26L15 17L22 12L26 20L22 26H17Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="1.1" />
        </svg>
      </>
    );
}
