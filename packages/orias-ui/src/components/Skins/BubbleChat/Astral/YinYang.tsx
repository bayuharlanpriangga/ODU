import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const YinYangBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'linear-gradient(122deg, #030306 0%, #090910 48.5%, #FFFFFF 51.5%, #FFFFFF 100%)',
  rimGradient: 'linear-gradient(125deg, #020205 0%, #94A3B8 38%, #FFFFFF 68%, #020205 100%)',
  innerBorder: 'rgba(148, 163, 184, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(9,9,16,0.44) 0%, rgba(148,163,184,0.28) 58%, transparent 82%)',
  text: '#FFFFFF',
  metaText: '#475569',
  shadow: '0 18px 38px -18px rgba(2,2,5,0.72), 0 0 20px -6px rgba(148,163,184,0.35), inset 0 1px 0 rgba(255,255,255,0.75)',
  dark: false,
  sheenColor: 'rgba(226, 232, 240, 0.16)',
  sparkA: '#FFFFFF',
  sparkB: '#020205',
  invertText: true,
};

export function YinYangBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${spinCls}`}>
          <circle cx="18" cy="18" r="14" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2" />
          <path d="M18 4 A14 14 0 0 1 18 32 A7 7 0 0 1 18 18 A7 7 0 0 0 18 4 Z" fill="#1A1429" />
          <circle cx="18" cy="11" r="2.8" fill="#1A1429" />
          <circle cx="18" cy="25" r="2.8" fill="#FFFFFF" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="#F59E0B" stroke="#1A1429" strokeWidth="1.2" />
        </svg>
      </>
    );
}
