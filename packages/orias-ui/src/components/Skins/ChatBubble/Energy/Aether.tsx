import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const AetherBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 86% 14%, rgba(99,102,241,0.22) 0%, transparent 48%), linear-gradient(145deg, #EEF2FF 0%, #E0E7FF 50%, #E0F2FE 100%)',
  rimGradient: 'linear-gradient(125deg, #4F46E5 0%, #38BDF8 46%, #A5B4FC 76%, #6366F1 100%)',
  innerBorder: 'rgba(99, 102, 241, 0.3)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(99,102,241,0.44) 0%, rgba(56,189,248,0.38) 58%, transparent 82%)',
  text: '#1E1B4B',
  metaText: '#4F46E5',
  shadow: '0 18px 36px -18px rgba(79,70,229,0.44), 0 0 24px -6px rgba(56,189,248,0.52), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.82)',
  sparkA: '#6366F1',
  sparkB: '#38BDF8',
};

export function AetherBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="26" height="36" viewBox="0 0 26 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-2.5 z-20 ${wingCls}`}>
          <polygon points="13,3 22,18 13,33 4,18" fill="#EFF6FF" stroke="#4F46E5" strokeWidth="1.8" />
          <circle cx="13" cy="18" r="3" fill="#38BDF8" />
        </svg>
      </>
    );
}
