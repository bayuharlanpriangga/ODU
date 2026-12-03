import type { ReactNode } from 'react';
import type { BubbleArtProps, BubbleThemeSpec } from './shared';

export const BAYANGAN_BUBBLE_SPECS: Record<string, BubbleThemeSpec> = {
  'umbra-void': {
    surfaceBg:
      'radial-gradient(circle at 86% 14%, rgba(124,58,237,0.34) 0%, transparent 48%), linear-gradient(145deg, #04020A 0%, #1B0A38 56%, #2E1065 100%)',
    rimGradient: 'linear-gradient(125deg, #4C1D95 0%, #A78BFA 42%, #1E103C 74%, #C4B5FD 100%)',
    innerBorder: 'rgba(167, 139, 250, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(124,58,237,0.54) 0%, rgba(15,5,32,0.58) 60%, transparent 82%)',
    text: '#F5F3FF',
    metaText: '#C4B5FD',
    shadow: '0 20px 44px -18px rgba(4,2,10,0.95), 0 0 26px -5px rgba(124,58,237,0.54), inset 0 1px 0 rgba(196,181,253,0.3)',
    dark: true,
    sheenColor: 'rgba(167, 139, 250, 0.3)',
    sparkA: '#A78BFA',
    sparkB: '#DDD6FE',
  },
  'nightmare-thorn': {
    surfaceBg:
      'radial-gradient(circle at 84% 16%, rgba(244,63,94,0.3) 0%, transparent 48%), linear-gradient(145deg, #12061E 0%, #4C0519 54%, #2E1065 100%)',
    rimGradient: 'linear-gradient(125deg, #E11D48 0%, #FB7185 38%, #7E22CE 72%, #FDA4AF 100%)',
    innerBorder: 'rgba(251, 113, 133, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(225,29,72,0.52) 0%, rgba(88,28,135,0.44) 60%, transparent 82%)',
    text: '#FFE4E6',
    metaText: '#FB7185',
    shadow: '0 20px 44px -18px rgba(76,5,25,0.94), 0 0 24px -5px rgba(244,63,94,0.52), inset 0 1px 0 rgba(253,164,175,0.34)',
    dark: true,
    sheenColor: 'rgba(251, 113, 133, 0.32)',
    sparkA: '#FB7185',
    sparkB: '#C084FC',
    dashedInner: true,
  },
  'phantom-wisp': {
    surfaceBg:
      'radial-gradient(circle at 84% 14%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #0B1120 0%, #1E293B 54%, #1E1B4B 100%)',
    rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #E0F2FE 40%, #818CF8 72%, #7DD3FC 100%)',
    innerBorder: 'rgba(125, 211, 252, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(56,189,248,0.48) 0%, rgba(99,102,241,0.36) 60%, transparent 82%)',
    text: '#ECFEFF',
    metaText: '#7DD3FC',
    shadow: '0 20px 42px -18px rgba(11,17,32,0.9), 0 0 24px -5px rgba(56,189,248,0.54), inset 0 1px 0 rgba(224,242,254,0.38)',
    dark: true,
    sheenColor: 'rgba(186, 230, 253, 0.36)',
    sparkA: '#7DD3FC',
    sparkB: '#A5B4FC',
  },
  'crimson-blood': {
    surfaceBg:
      'radial-gradient(circle at 86% 16%, rgba(225,29,72,0.34) 0%, transparent 48%), linear-gradient(145deg, #1C030C 0%, #6B0724 54%, #9F1239 100%)',
    rimGradient: 'linear-gradient(125deg, #FB7185 0%, #E11D48 42%, #FFE4E6 70%, #9F1239 100%)',
    innerBorder: 'rgba(253, 164, 175, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(225,29,72,0.56) 0%, rgba(136,19,55,0.42) 60%, transparent 82%)',
    text: '#FFF1F2',
    metaText: '#FDA4AF',
    shadow: '0 20px 44px -18px rgba(76,5,25,0.92), 0 0 24px -5px rgba(225,29,72,0.56), inset 0 1px 0 rgba(255,228,230,0.36)',
    dark: true,
    sheenColor: 'rgba(255, 228, 230, 0.34)',
    sparkA: '#FDA4AF',
    sparkB: '#E11D48',
  },
  'mirage-prism': {
    surfaceBg:
      'radial-gradient(circle at 18% 16%, rgba(244,114,182,0.28) 0%, transparent 48%), radial-gradient(circle at 86% 86%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #1E1B4B 0%, #5B21B6 44%, #0369A1 76%, #9D174D 100%)',
    rimGradient: 'linear-gradient(125deg, #F472B6 0%, #A78BFA 34%, #38BDF8 68%, #FDE047 100%)',
    innerBorder: 'rgba(255, 255, 255, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(167,139,250,0.5) 0%, rgba(56,189,248,0.4) 60%, transparent 82%)',
    text: '#FFFFFF',
    metaText: '#BAE6FD',
    shadow: '0 20px 42px -18px rgba(49,46,129,0.86), 0 0 24px -5px rgba(56,189,248,0.5), inset 0 1px 0 rgba(255,255,255,0.48)',
    dark: true,
    sheenColor: 'rgba(255, 255, 255, 0.48)',
    sparkA: '#FFFFFF',
    sparkB: '#F472B6',
  },
  'demon-abyss': {
    surfaceBg:
      'radial-gradient(circle at 86% 16%, rgba(249,115,22,0.32) 0%, transparent 48%), linear-gradient(145deg, #09090B 0%, #450A0A 52%, #3B0764 100%)',
    rimGradient: 'linear-gradient(125deg, #F97316 0%, #E11D48 42%, #9333EA 74%, #FDE047 100%)',
    innerBorder: 'rgba(249, 115, 22, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(225,29,72,0.56) 0%, rgba(249,115,22,0.38) 60%, transparent 82%)',
    text: '#FEF2F2',
    metaText: '#FB923C',
    shadow: '0 20px 44px -18px rgba(9,9,11,0.95), 0 0 26px -5px rgba(249,115,22,0.54), inset 0 1px 0 rgba(251,113,133,0.36)',
    dark: true,
    sheenColor: 'rgba(251, 146, 60, 0.34)',
    sparkA: '#F97316',
    sparkB: '#F43F5E',
  },
};

export function renderBayanganBubbleArt({
  skin,
  animated,
}: BubbleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';
  const flameCls = animated ? 'orias-skin-flame' : '';

  switch (skin) {
    case 'umbra-void':
      return (
        <>
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${wingCls}`}>
            <circle cx="19" cy="19" r="12" fill="#04020A" stroke="#A78BFA" strokeWidth="2.2" />
            <path d="M21 9 A10 10 0 1 0 27 23 A8 8 0 1 1 21 9 Z" fill="#7C3AED" />
          </svg>
        </>
      );
    case 'nightmare-thorn':
      return (
        <>
          <svg width="44" height="28" viewBox="0 0 44 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
            <path d="M4 14 Q22 2 40 14 Q22 26 4 14 Z" fill="#12061E" stroke="#FB7185" strokeWidth="2" />
            <circle cx="22" cy="14" r="5.5" fill="#F43F5E" />
            <ellipse cx="22" cy="14" rx="1.8" ry="4.8" fill="#0F051D" />
          </svg>
        </>
      );
    case 'phantom-wisp':
      return (
        <>
          <svg width="30" height="38" viewBox="0 0 30 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 -right-2.5 z-20 ${flameCls}`}>
            <path d="M6 26 C5 14 14 9 12 2 C23 11 25 21 18 31 C12 37 6 33 6 26 Z" fill="#7DD3FC" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
          <svg width="24" height="30" viewBox="0 0 30 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-3 -left-2 z-20 ${flameCls}`}>
            <path d="M6 26 C5 14 14 9 12 2 C23 11 25 21 18 31 C12 37 6 33 6 26 Z" fill="#A5B4FC" fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="1.4" />
          </svg>
        </>
      );
    case 'crimson-blood':
      return (
        <>
          <svg width="28" height="36" viewBox="0 0 28 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-2.5 z-20 ${wingCls}`}>
            <path d="M14 3 C20 12 24 18 24 23 A10 10 0 0 1 4 23 C4 18 8 12 14 3 Z" fill="#E11D48" stroke="#FFE4E6" strokeWidth="1.6" />
          </svg>
        </>
      );
    case 'mirage-prism':
      return (
        <>
          <svg width="34" height="38" viewBox="0 0 34 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${wingCls}`}>
            <polygon points="17,3 31,19 17,35 3,19" fill="#FFFFFF" fillOpacity="0.88" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="17,10 25,19 17,28 9,19" fill="#F472B6" fillOpacity="0.58" />
          </svg>
        </>
      );
    case 'demon-abyss':
      return (
        <>
          <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 left-2 z-20 ${wingCls}`}>
            <path d="M26 26 C14 22 4 14 7 2 C14 10 21 14 30 20 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 right-2 -scale-x-100 z-20 ${wingCls}`}>
            <path d="M26 26 C14 22 4 14 7 2 C14 10 21 14 30 20 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
