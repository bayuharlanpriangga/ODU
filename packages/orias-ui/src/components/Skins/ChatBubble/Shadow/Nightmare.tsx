import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const NightmareBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 84% 16%, rgba(244,63,94,0.3) 0%, transparent 48%), linear-gradient(145deg, #12061E 0%, #4C0519 54%, #2E1065 100%)',
  rimGradient: 'linear-gradient(125deg, #E11D48 0%, #FB7185 38%, #7E22CE 72%, #FDA4AF 100%)',
  innerBorder: 'rgba(251, 113, 133, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(225,29,72,0.52) 0%, rgba(88,28,135,0.44) 60%, transparent 82%)',
  text: '#FFE4E6',
  metaText: '#FB7185',
  shadow: '0 20px 44px -18px rgba(76,5,25,0.94), 0 0 24px -5px rgba(244,63,94,0.52), inset 0 1px 0 rgba(253,164,175,0.34)',
  dark: true,
  sheenColor: 'rgba(251, 113, 133, 0.32)',
  sparkA: '#FB7185',
  sparkB: '#C084FC',
  dashedInner: true,
};

export function NightmareBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="44" height="28" viewBox="0 0 44 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <path d="M4 14 Q22 2 40 14 Q22 26 4 14 Z" fill="#12061E" stroke="#FB7185" strokeWidth="2" />
          <circle cx="22" cy="14" r="5.5" fill="#F43F5E" />
          <ellipse cx="22" cy="14" rx="1.8" ry="4.8" fill="#0F051D" />
        </svg>
      </>
    );
}
