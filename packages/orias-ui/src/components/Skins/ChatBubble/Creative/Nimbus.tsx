import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const NimbusBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 12%, rgba(255,212,38,0.28) 0%, transparent 46%), radial-gradient(circle at 12% 88%, rgba(125,211,252,0.34) 0%, transparent 50%), linear-gradient(145deg, #FFFFFF 0%, #EBF8FF 52%, #EEF2FF 100%)',
  rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #818CF8 46%, #FFD426 80%, #7DD3FC 100%)',
  innerBorder: 'rgba(96, 165, 250, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(125,211,252,0.58) 0%, rgba(165,180,252,0.42) 58%, transparent 82%)',
  text: '#1E293B',
  metaText: '#2563EB',
  shadow: '0 18px 38px -18px rgba(37,99,235,0.44), 0 0 24px -5px rgba(125,211,252,0.58), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.88)',
  sparkA: '#FFD426',
  sparkB: '#38BDF8',
};

export function NimbusBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Billowing luminous cloud + twinkling star top-right */}
        <svg width="56" height="32" viewBox="0 0 56 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 right-2 z-20 ${wingCls}`}>
          <path d="M9 26H46C50.5 26 54 22.8 54 18.8C54 15.2 51.2 12.4 47.5 12.2C46.5 6.8 41.8 2.8 36 2.8C31.2 2.8 27 5.5 25.2 9.5C23.8 8.6 22 8.1 20 8.1C15 8.1 11 11.9 10.8 16.8C6.8 17.3 3.8 20.2 3.8 23.4C3.8 25 5.8 26 9 26Z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.7" />
          <path d="M35 9L36.3 13.2L40.5 14.5L36.3 15.8L35 20L33.7 15.8L29.5 14.5L33.7 13.2L35 9Z" fill="#FFD426" />
        </svg>
        {/* Soft counter cloud puff bottom-left */}
        <svg width="38" height="24" viewBox="0 0 38 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-3 z-20 ${wingCls}`}>
          <path d="M6 20H31C34 20 36 18 36 15.5C36 13.2 34.2 11.4 31.8 11.2C31 7.5 27.8 5 24 5C20.5 5 17.8 6.8 16.5 9.6C15.5 9 14.2 8.7 12.8 8.7C9.4 8.7 6.8 11.2 6.6 14.4C4 14.8 2 16.6 2 18.4C2 19.4 3.5 20 6 20Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
        </svg>
      </>
    );
}
