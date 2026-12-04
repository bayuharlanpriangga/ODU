import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const TerraBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 88% 14%, rgba(16,185,129,0.26) 0%, transparent 48%), linear-gradient(145deg, #291D12 0%, #5C3A1B 52%, #064E3B 100%)',
  rimGradient: 'linear-gradient(125deg, #D97706 0%, #FBBF24 40%, #10B981 74%, #78350F 100%)',
  innerBorder: 'rgba(251, 191, 36, 0.36)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(217,119,6,0.46) 0%, rgba(16,185,129,0.36) 58%, transparent 82%)',
  text: '#FEF3C7',
  metaText: '#6EE7B7',
  shadow: '0 20px 42px -18px rgba(41,29,18,0.88), 0 0 22px -6px rgba(16,185,129,0.46), inset 0 1px 0 rgba(254,243,199,0.36)',
  dark: true,
  sheenColor: 'rgba(254, 243, 199, 0.3)',
  sparkA: '#FBBF24',
  sparkB: '#34D399',
};

export function TerraBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="28" height="36" viewBox="0 0 28 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-2.5 z-20 ${wingCls}`}>
          <polygon points="14,3 24,18 14,33 4,18" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.6" />
          <polygon points="14,10 19,18 14,26 9,18" fill="#065F46" />
        </svg>
        <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
          <polygon points="12,3 21,14 12,25 3,14" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.4" />
        </svg>
      </>
    );
}
