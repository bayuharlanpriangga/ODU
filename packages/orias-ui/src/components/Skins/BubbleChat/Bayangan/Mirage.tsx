import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const MirageBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 18% 16%, rgba(244,114,182,0.28) 0%, transparent 48%), radial-gradient(circle at 86% 86%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #1E1B4B 0%, #5B21B6 44%, #0369A1 76%, #9D174D 100%)',
  rimGradient: 'linear-gradient(125deg, #F472B6 0%, #A78BFA 34%, #38BDF8 68%, #FDE047 100%)',
  innerBorder: 'rgba(255, 255, 255, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(167,139,250,0.5) 0%, rgba(56,189,248,0.4) 60%, transparent 82%)',
  text: '#FFFFFF',
  metaText: '#BAE6FD',
  shadow: '0 20px 42px -18px rgba(49,46,129,0.86), 0 0 24px -5px rgba(56,189,248,0.5), inset 0 1px 0 rgba(255,255,255,0.48)',
  dark: true,
  sheenColor: 'rgba(255, 255, 255, 0.48)',
  sparkA: '#FFFFFF',
  sparkB: '#F472B6',
};

export function MirageBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="34" height="38" viewBox="0 0 34 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${wingCls}`}>
          <polygon points="17,3 31,19 17,35 3,19" fill="#FFFFFF" fillOpacity="0.88" stroke="#38BDF8" strokeWidth="2" />
          <polygon points="17,10 25,19 17,28 9,19" fill="#F472B6" fillOpacity="0.58" />
        </svg>
      </>
    );
}
