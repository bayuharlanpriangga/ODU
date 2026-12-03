import type { ReactNode } from 'react';
import type { NameArtProps, NameplateSpec } from './shared';

export const BAYANGAN_NAME_SPECS: Record<string, NameplateSpec> = {
  'umbra-void': {
    plateBg: 'linear-gradient(115deg, #04020A 0%, #1B0A38 55%, #2E1065 100%)',
    rimGradient: 'linear-gradient(95deg, #4C1D95 0%, #A78BFA 45%, #1E103C 75%, #C4B5FD 100%)',
    innerBorder: 'rgba(167, 139, 250, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.56) 0%, rgba(15, 5, 32, 0.62) 60%, transparent 82%)',
    shadow: '0 12px 30px -8px rgba(4, 2, 10, 0.94), 0 0 22px -4px rgba(124, 58, 237, 0.58), inset 0 1px 0 rgba(196,181,253,0.3)',
    textGradient: 'linear-gradient(92deg, #F5F3FF 0%, #C4B5FD 45%, #A78BFA 78%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(167, 139, 250, 0.65))',
    sheenColor: 'rgba(167, 139, 250, 0.32)',
    sparkColorA: '#A78BFA',
    sparkColorB: '#DDD6FE',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'nightmare-thorn': {
    plateBg: 'linear-gradient(115deg, #12061E 0%, #4C0519 54%, #2E1065 100%)',
    rimGradient: 'linear-gradient(95deg, #E11D48 0%, #FB7185 38%, #7E22CE 72%, #FDA4AF 100%)',
    innerBorder: 'rgba(251, 113, 133, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(225, 29, 72, 0.54) 0%, rgba(88, 28, 135, 0.46) 60%, transparent 82%)',
    shadow: '0 12px 30px -8px rgba(76, 5, 25, 0.92), 0 0 22px -4px rgba(244, 63, 94, 0.55), inset 0 1px 0 rgba(253,164,175,0.34)',
    textGradient: 'linear-gradient(92deg, #FFE4E6 0%, #FB7185 42%, #D8B4FE 74%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(244, 63, 94, 0.62))',
    sheenColor: 'rgba(251, 113, 133, 0.34)',
    sparkColorA: '#FB7185',
    sparkColorB: '#C084FC',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
  },
  'phantom-wisp': {
    plateBg: 'linear-gradient(115deg, #0B1120 0%, #1E293B 50%, #1E1B4B 100%)',
    rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #E0F2FE 40%, #818CF8 72%, #7DD3FC 100%)',
    innerBorder: 'rgba(125, 211, 252, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.5) 0%, rgba(99, 102, 241, 0.36) 60%, transparent 82%)',
    shadow: '0 12px 28px -10px rgba(11, 17, 32, 0.88), 0 0 22px -4px rgba(56, 189, 248, 0.56), inset 0 1px 0 rgba(224,242,254,0.38)',
    textGradient: 'linear-gradient(92deg, #ECFEFF 0%, #7DD3FC 44%, #C7D2FE 76%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(125, 211, 252, 0.65))',
    sheenColor: 'rgba(186, 230, 253, 0.38)',
    sparkColorA: '#7DD3FC',
    sparkColorB: '#A5B4FC',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'crimson-blood': {
    plateBg: 'linear-gradient(115deg, #1C030C 0%, #6B0724 52%, #9F1239 100%)',
    rimGradient: 'linear-gradient(95deg, #FB7185 0%, #E11D48 42%, #FFE4E6 70%, #9F1239 100%)',
    innerBorder: 'rgba(253, 164, 175, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(225, 29, 72, 0.56) 0%, rgba(136, 19, 55, 0.42) 60%, transparent 82%)',
    shadow: '0 12px 30px -8px rgba(76, 5, 25, 0.9), 0 0 22px -4px rgba(225, 29, 72, 0.58), inset 0 1px 0 rgba(255,228,230,0.38)',
    textGradient: 'linear-gradient(92deg, #FFF1F2 0%, #FDA4AF 46%, #F43F5E 76%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(225, 29, 72, 0.62))',
    sheenColor: 'rgba(255, 228, 230, 0.36)',
    sparkColorA: '#FDA4AF',
    sparkColorB: '#E11D48',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'crest',
  },
  'mirage-prism': {
    plateBg: 'linear-gradient(115deg, #1E1B4B 0%, #5B21B6 42%, #0369A1 76%, #9D174D 100%)',
    rimGradient: 'linear-gradient(95deg, #F472B6 0%, #A78BFA 34%, #38BDF8 68%, #FDE047 100%)',
    innerBorder: 'rgba(255, 255, 255, 0.48)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.52) 0%, rgba(56, 189, 248, 0.42) 60%, transparent 82%)',
    shadow: '0 12px 28px -10px rgba(49, 46, 129, 0.82), 0 0 22px -4px rgba(56, 189, 248, 0.52), inset 0 1px 0 rgba(255,255,255,0.52)',
    textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #F9A8D4 36%, #BAE6FD 70%, #FEF08A 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.55))',
    sheenColor: 'rgba(255, 255, 255, 0.52)',
    sparkColorA: '#FFFFFF',
    sparkColorB: '#F472B6',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
  },
  'demon-abyss': {
    plateBg: 'linear-gradient(115deg, #09090B 0%, #450A0A 52%, #3B0764 100%)',
    rimGradient: 'linear-gradient(95deg, #F97316 0%, #E11D48 42%, #9333EA 74%, #FDE047 100%)',
    innerBorder: 'rgba(249, 115, 22, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(225, 29, 72, 0.58) 0%, rgba(249, 115, 22, 0.38) 60%, transparent 82%)',
    shadow: '0 12px 30px -8px rgba(9, 9, 11, 0.94), 0 0 22px -4px rgba(249, 115, 22, 0.55), inset 0 1px 0 rgba(251,113,133,0.36)',
    textGradient: 'linear-gradient(92deg, #FEF08A 0%, #FB923C 40%, #FB7185 74%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.65))',
    sheenColor: 'rgba(251, 146, 60, 0.36)',
    sparkColorA: '#F97316',
    sparkColorB: '#F43F5E',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'crest',
  },
};

export function renderBayanganNameArt({
  skin,
  animated,
  scaleClass,
}: NameArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';
  const flameCls = animated ? 'orias-skin-flame' : '';

  switch (skin) {
    case 'umbra-void':
      return (
        <>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <circle cx="12" cy="12" r="7.5" fill="#04020A" stroke="#A78BFA" strokeWidth="1.8" />
            <path d="M13 5.5 A6.5 6.5 0 1 0 17.5 14 A5 5 0 1 1 13 5.5 Z" fill="#7C3AED" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -top-2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M9 2L10.6 7.4L16 9L10.6 10.6L9 16L7.4 10.6L2 9L7.4 7.4L9 2Z" fill="#C4B5FD" stroke="#090714" strokeWidth="1" />
          </svg>
        </>
      );
    case 'nightmare-thorn':
      return (
        <>
          <svg width="28" height="18" viewBox="0 0 28 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M2 9 Q14 1 26 9 Q14 17 2 9 Z" fill="#12061E" stroke="#FB7185" strokeWidth="1.5" />
            <circle cx="14" cy="9" r="3.5" fill="#F43F5E" />
            <ellipse cx="14" cy="9" rx="1.1" ry="3" fill="#0F051D" />
          </svg>
        </>
      );
    case 'phantom-wisp':
      return (
        <>
          <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${flameCls}`}>
            <path d="M4 18 C3 10 9 6 8 1 C15 7 17 14 12 21 C8 25 4 22 4 18 Z" fill="#7DD3FC" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
          <svg width="18" height="22" viewBox="0 0 20 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${flameCls}`}>
            <path d="M4 18 C3 10 9 6 8 1 C15 7 17 14 12 21 C8 25 4 22 4 18 Z" fill="#A5B4FC" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
        </>
      );
    case 'crimson-blood':
      return (
        <>
          <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M9 2 C13 8 15 12 15 15 A6 6 0 0 1 3 15 C3 12 5 8 9 2 Z" fill="#E11D48" stroke="#FFE4E6" strokeWidth="1.2" />
          </svg>
          <svg width="16" height="20" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -top-2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M9 2 C13 8 15 12 15 15 A6 6 0 0 1 3 15 C3 12 5 8 9 2 Z" fill="#FB7185" stroke="#4C0519" strokeWidth="1.1" />
          </svg>
        </>
      );
    case 'mirage-prism':
      return (
        <>
          <svg width="22" height="24" viewBox="0 0 22 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${floatCls}`}>
            <polygon points="11,2 20,12 11,22 2,12" fill="#FFFFFF" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="1.5" />
            <polygon points="11,6 16,12 11,18 6,12" fill="#F472B6" fillOpacity="0.6" />
          </svg>
          <svg width="18" height="20" viewBox="0 0 22 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${floatCls}`}>
            <polygon points="11,2 20,12 11,22 2,12" fill="#FEF9C3" fillOpacity="0.9" stroke="#A78BFA" strokeWidth="1.4" />
          </svg>
        </>
      );
    case 'demon-abyss':
      return (
        <>
          <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 left-1.5 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 21 C12 18 3 11 6 2 C11 8 17 11 25 16 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 right-1.5 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 21 C12 18 3 11 6 2 C11 8 17 11 25 16 Z" fill="#18181B" stroke="#FB7185" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
