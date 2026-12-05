import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const SeraphBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 50% 0%, rgba(255,212,38,0.28) 0%, transparent 46%), radial-gradient(circle at 12% 88%, rgba(147,197,253,0.34) 0%, transparent 50%), linear-gradient(145deg, #FFFFFF 0%, #EFF6FF 52%, #FFFBEB 100%)',
  rimGradient: 'linear-gradient(125deg, #60A5FA 0%, #FFD426 44%, #A78BFA 78%, #93C5FD 100%)',
  innerBorder: 'rgba(245, 158, 11, 0.32)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(147,197,253,0.6) 0%, rgba(255,212,38,0.44) 58%, transparent 82%)',
  text: '#1E293B',
  metaText: '#2563EB',
  shadow: '0 18px 40px -18px rgba(59,130,246,0.48), 0 0 26px -5px rgba(255,212,38,0.54), inset 0 1.5px 0 rgba(255,255,255,0.98)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.92)',
  sparkA: '#FFD426',
  sparkB: '#60A5FA',
};

export function SeraphBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Grand feathered angel wings unfurling from BOTH sides of the bubble */}
        <svg width="40" height="48" viewBox="0 0 40 48" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-6 top-1/2 -translate-y-1/2 z-20 ${wingCls}`}>
          <path d="M36 36C20 37 8 28 2 10C12 11 20 15 27 22C21 20 14 20 8 20C15 27 23 30 34 31" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M32 40C21 41 13 37 8 30C16 31 24 34 32 36" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <svg width="40" height="48" viewBox="0 0 40 48" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 -scale-x-100 z-20 ${wingCls}`}>
          <path d="M36 36C20 37 8 28 2 10C12 11 20 15 27 22C21 20 14 20 8 20C15 27 23 30 34 31" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M32 40C21 41 13 37 8 30C16 31 24 34 32 36" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        {/* Floating golden halo above center */}
        <svg width="48" height="15" viewBox="0 0 48 15" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 ${wingCls}`}>
          <ellipse cx="24" cy="7.5" rx="19" ry="4.5" stroke="#F59E0B" strokeWidth="2.2" />
          <ellipse cx="24" cy="7.5" rx="19" ry="4.5" stroke="#FEF08A" strokeWidth="1" />
        </svg>
      </>
    );
}
