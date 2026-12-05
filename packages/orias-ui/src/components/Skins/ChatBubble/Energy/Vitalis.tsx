import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const VitalisBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 85% 14%, rgba(250,204,21,0.32) 0%, transparent 48%), linear-gradient(145deg, #ECFDF5 0%, #D1FAE5 50%, #FEF9C3 100%)',
  rimGradient: 'linear-gradient(125deg, #059669 0%, #34D399 44%, #FACC15 76%, #10B981 100%)',
  innerBorder: 'rgba(16, 185, 129, 0.32)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(52,211,153,0.5) 0%, rgba(250,204,21,0.34) 58%, transparent 82%)',
  text: '#064E3B',
  metaText: '#059669',
  shadow: '0 18px 36px -18px rgba(5,150,105,0.44), 0 0 24px -6px rgba(52,211,153,0.54), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.78)',
  sparkA: '#10B981',
  sparkB: '#FACC15',
};

export function VitalisBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <circle cx="16" cy="16" r="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
          <rect x="13.5" y="8.5" width="5" height="15" rx="2" fill="#10B981" />
          <rect x="8.5" y="13.5" width="15" height="5" rx="2" fill="#10B981" />
        </svg>
      </>
    );
}
