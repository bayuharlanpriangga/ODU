import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const OrbitBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 12% 10%, rgba(167,139,250,0.22) 0%, transparent 48%), radial-gradient(circle at 92% 90%, rgba(255,212,38,0.22) 0%, transparent 45%), linear-gradient(145deg, #FFFFFF 0%, #F4EEFF 46%, #E6F4FF 82%, #FFFBE6 100%)',
  rimGradient: 'linear-gradient(125deg, #5227CC 0%, #38BDF8 38%, #FFD426 70%, #7C3AED 100%)',
  innerBorder: 'rgba(82, 39, 204, 0.2)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(82,39,204,0.42) 0%, rgba(56,189,248,0.34) 55%, transparent 78%)',
  text: '#1A1429',
  metaText: '#5227CC',
  shadow: '0 18px 38px -18px rgba(82,39,204,0.52), 0 0 22px -6px rgba(147,210,255,0.55), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.72)',
  sparkA: '#FFD426',
  sparkB: '#5227CC',
};

export function OrbitBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Top-right sweeping orbital comet */}
        <svg width="46" height="34" viewBox="0 0 46 34" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
          <ellipse cx="24" cy="17" rx="19" ry="6.5" transform="rotate(-22 24 17)" stroke="#5227CC" strokeWidth="1.8" />
          <ellipse cx="24" cy="17" rx="19" ry="6.5" transform="rotate(-22 24 17)" stroke="#93D2FF" strokeWidth="1" strokeDasharray="16 24" />
          <path d="M24 5L26.4 14.6L36 17L26.4 19.4L24 29L21.6 19.4L12 17L21.6 14.6L24 5Z" fill="#FFD426" stroke="#5227CC" strokeWidth="1" />
          <circle cx="24" cy="17" r="2.4" fill="#FFFFFF" />
        </svg>
        {/* Bottom-left counter prism star */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#93D2FF" stroke="#5227CC" strokeWidth="1.2" />
        </svg>
      </>
    );
}
