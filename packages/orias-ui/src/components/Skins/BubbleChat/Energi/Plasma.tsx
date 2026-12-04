import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const PlasmaBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 18% 16%, rgba(34,211,238,0.28) 0%, transparent 48%), radial-gradient(circle at 86% 86%, rgba(232,121,249,0.28) 0%, transparent 48%), linear-gradient(145deg, #09071C 0%, #3B0764 52%, #0E7490 100%)',
  rimGradient: 'linear-gradient(125deg, #22D3EE 0%, #E879F9 48%, #6366F1 78%, #67E8F9 100%)',
  innerBorder: 'rgba(34, 211, 238, 0.44)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(34,211,238,0.54) 0%, rgba(232,121,249,0.42) 58%, transparent 82%)',
  text: '#ECFEFF',
  metaText: '#22D3EE',
  shadow: '0 20px 44px -18px rgba(14,116,144,0.88), 0 0 26px -5px rgba(34,211,238,0.58), inset 0 1px 0 rgba(207,250,254,0.38)',
  dark: true,
  sheenColor: 'rgba(34, 211, 238, 0.38)',
  sparkA: '#22D3EE',
  sparkB: '#E879F9',
};

export function PlasmaBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const voltCls = animated ? 'orias-skin-volt' : '';

  return (
      <>
        <svg width="34" height="38" viewBox="0 0 34 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${voltCls}`}>
          <path d="M20 2L6 20H16L13 36L28 17H18L20 2Z" fill="#22D3EE" stroke="#E879F9" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </>
    );
}
