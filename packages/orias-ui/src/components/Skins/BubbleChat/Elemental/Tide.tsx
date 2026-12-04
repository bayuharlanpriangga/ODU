import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const TideBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 18% 12%, rgba(56,189,248,0.3) 0%, transparent 48%), radial-gradient(circle at 85% 90%, rgba(45,212,191,0.32) 0%, transparent 52%), linear-gradient(145deg, #062142 0%, #0A4673 52%, #0D6E8A 100%)',
  rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #67E8F9 40%, #2DD4BF 72%, #60A5FA 100%)',
  innerBorder: 'rgba(125, 211, 252, 0.38)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(14,165,233,0.56) 0%, rgba(45,212,191,0.38) 58%, transparent 82%)',
  text: '#F0F9FF',
  metaText: '#7DD3FC',
  shadow: '0 20px 42px -18px rgba(6,33,66,0.88), 0 0 26px -5px rgba(56,189,248,0.58), inset 0 1px 0 rgba(186,230,253,0.42)',
  dark: true,
  sheenColor: 'rgba(186, 230, 253, 0.38)',
  sparkA: '#7DD3FC',
  sparkB: '#5EEAD4',
};

export function TideBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Sculpted curling wave crest top-right */}
        <svg width="42" height="32" viewBox="0 0 42 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <path d="M6 24C14 24 19 18 21 10C23 4 30 3 35 7C30 9 28 14 30 19C32 23 36 25 39 25" fill="#38BDF8" fillOpacity="0.35" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="9" r="2.6" fill="#E0F2FE" />
          <circle cx="35" cy="14" r="2" fill="#5EEAD4" />
        </svg>
        {/* Floating coral/droplet accent top-left */}
        <svg width="24" height="26" viewBox="0 0 24 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3 -left-2 z-20 ${wingCls}`}>
          <path d="M12 3C16.8 9.2 19 12.8 19 16C19 19.8 15.8 23 12 23C8.2 23 5 19.8 5 16C5 12.8 7.2 9.2 12 3Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="1.6" />
          <path d="M9.5 16.5C10 18 11.6 19 13.5 18.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </>
    );
}
