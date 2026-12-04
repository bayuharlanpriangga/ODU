import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const ChronoBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 14%, rgba(251,191,36,0.26) 0%, transparent 46%), radial-gradient(circle at 14% 88%, rgba(59,130,246,0.24) 0%, transparent 48%), linear-gradient(145deg, #0C1430 0%, #1E2952 54%, #451A03 100%)',
  rimGradient: 'linear-gradient(125deg, #F59E0B 0%, #FEF08A 38%, #60A5FA 72%, #D97706 100%)',
  innerBorder: 'rgba(251, 191, 36, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.48) 0%, rgba(59,130,246,0.38) 58%, transparent 82%)',
  text: '#FEFCE8',
  metaText: '#FCD34D',
  shadow: '0 20px 42px -18px rgba(12,20,48,0.88), 0 0 24px -6px rgba(251,191,36,0.52), inset 0 1px 0 rgba(254,240,138,0.38)',
  dark: true,
  sheenColor: 'rgba(254, 240, 138, 0.32)',
  sparkA: '#FDE047',
  sparkB: '#60A5FA',
  dashedInner: true,
};

export function ChronoBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  return (
      <>
        <svg width="32" height="38" viewBox="0 0 32 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${wingCls}`}>
          <rect x="6" y="4" width="20" height="3.2" rx="1.4" fill="#FBBF24" stroke="#451A03" strokeWidth="1" />
          <rect x="6" y="30.8" width="20" height="3.2" rx="1.4" fill="#FBBF24" stroke="#451A03" strokeWidth="1" />
          <path d="M8 7.5 L24 7.5 L18 19 L24 30.5 L8 30.5 L14 19 Z" fill="#EFF6FF" fillOpacity="0.9" stroke="#D97706" strokeWidth="1.6" />
          <path d="M11 10 L21 10 L16 17.5 Z" fill="#FBBF24" />
          <path d="M16 21.5 L21 29 L11 29 Z" fill="#60A5FA" />
        </svg>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${spinCls}`}>
          <circle cx="14" cy="14" r="10" stroke="#F59E0B" strokeWidth="2.4" strokeDasharray="4 3" />
          <circle cx="14" cy="14" r="4" fill="#60A5FA" stroke="#FEF08A" strokeWidth="1.4" />
        </svg>
      </>
    );
}
