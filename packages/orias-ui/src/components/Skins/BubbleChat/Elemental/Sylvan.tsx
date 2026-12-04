import type { ReactNode } from 'react';
import { type BubbleThemeSpec, type BubbleStyleArtProps } from '../shared';

export const SylvanBubbleSpec: BubbleThemeSpec = {
  surfaceBg:
    'radial-gradient(circle at 12% 14%, rgba(52,211,153,0.28) 0%, transparent 48%), radial-gradient(circle at 88% 86%, rgba(163,230,53,0.24) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #E7FCEE 52%, #F2FCE2 100%)',
  rimGradient: 'linear-gradient(125deg, #047857 0%, #10B981 42%, #84CC16 74%, #059669 100%)',
  innerBorder: 'rgba(16, 185, 129, 0.34)',
  auraGradient: 'radial-gradient(ellipse at center, rgba(16,185,129,0.46) 0%, rgba(132,204,22,0.34) 58%, transparent 80%)',
  text: '#064E3B',
  metaText: '#047857',
  shadow: '0 18px 38px -18px rgba(4,120,87,0.44), 0 0 22px -6px rgba(132,204,22,0.45), inset 0 1.5px 0 rgba(255,255,255,0.96)',
  dark: false,
  sheenColor: 'rgba(255, 255, 255, 0.78)',
  sparkA: '#34D399',
  sparkB: '#FACC15',
};

export function SylvanBubbleArt({ animated }: BubbleStyleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';

  return (
      <>
        {/* Lush curling emerald leaf spray top-right */}
        <svg width="46" height="36" viewBox="0 0 46 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
          <path d="M10 29C12 14 21 6 38 4C35 19 26 29 10 29Z" fill="#6EE7B7" stroke="#047857" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 28L32 9" stroke="#047857" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M24 27C29 25 36 27 42 22C37 31 30 33 24 27Z" fill="#A3E635" stroke="#047857" strokeWidth="1.2" />
          <circle cx="38" cy="14" r="3" fill="#FFD426" stroke="#B45309" strokeWidth="1" />
        </svg>
        {/* Curled vine tendril hugging bottom-left */}
        <svg width="38" height="28" viewBox="0 0 38 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20">
          <path d="M5 4C5 15 13 23 32 22" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
          <path d="M9 15C3 14 2 9 6 6C11 8 12 12 9 15Z" fill="#34D399" stroke="#047857" strokeWidth="1.1" />
          <path d="M20 22C16 17 20 13 26 14C26 19 23 22 20 22Z" fill="#84CC16" stroke="#047857" strokeWidth="1.1" />
        </svg>
      </>
    );
}
