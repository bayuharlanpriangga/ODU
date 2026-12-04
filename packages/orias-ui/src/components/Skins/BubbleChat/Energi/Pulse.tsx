import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const PulseBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 84% 16%, rgba(236,72,153,0.28) 0%, transparent 48%), linear-gradient(145deg, #0F172A 0%, #312E81 52%, #831843 100%)',
  rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #A855F7 48%, #EC4899 78%, #38BDF8 100%)',
  innerBorder: 'rgba(168, 85, 247, 0.42)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(168,85,247,0.52) 0%, rgba(236,72,153,0.4) 58%, transparent 82%)',
  text: '#F8FAFC',
  metaText: '#F472B6',
  shadow: '0 20px 42px -18px rgba(49,46,129,0.9), 0 0 24px -5px rgba(236,72,153,0.52), inset 0 1px 0 rgba(224,242,254,0.36)',
  dark: true,
  sheenColor: 'rgba(244, 114, 182, 0.34)',
  sparkA: '#38BDF8',
  sparkB: '#EC4899',
};

export function PulseBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="34" height="28" viewBox="0 0 34 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <rect x="4" y="10" width="4" height="10" rx="2" fill="#38BDF8" />
          <rect x="11" y="4" width="4" height="20" rx="2" fill="#A855F7" />
          <rect x="18" y="7" width="4" height="14" rx="2" fill="#EC4899" />
          <rect x="25" y="11" width="4" height="8" rx="2" fill="#38BDF8" />
        </svg>
      </>
    );
}
