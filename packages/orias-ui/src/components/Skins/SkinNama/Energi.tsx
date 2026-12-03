import type { ReactNode } from 'react';
import type { NameArtProps, NameplateSpec } from './shared';

export const ENERGI_NAME_SPECS: Record<string, NameplateSpec> = {
  'plasma-arc': {
    plateBg: 'linear-gradient(115deg, #09071C 0%, #3B0764 52%, #0E7490 100%)',
    rimGradient: 'linear-gradient(95deg, #22D3EE 0%, #E879F9 48%, #6366F1 78%, #67E8F9 100%)',
    innerBorder: 'rgba(34, 211, 238, 0.48)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(34, 211, 238, 0.56) 0%, rgba(232, 121, 249, 0.42) 58%, transparent 82%)',
    shadow: '0 12px 28px -8px rgba(14, 116, 144, 0.85), 0 0 24px -4px rgba(34, 211, 238, 0.6), inset 0 1px 0 rgba(207,250,254,0.4)',
    textGradient: 'linear-gradient(92deg, #ECFEFF 0%, #22D3EE 42%, #F0ABFC 76%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.68))',
    sheenColor: 'rgba(34, 211, 238, 0.42)',
    sparkColorA: '#22D3EE',
    sparkColorB: '#E879F9',
    animClass: 'orias-name-volt',
    dark: true,
    shape: 'bevel',
  },
  'sonic-pulse': {
    plateBg: 'linear-gradient(115deg, #0F172A 0%, #312E81 52%, #831843 100%)',
    rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #A855F7 48%, #EC4899 78%, #38BDF8 100%)',
    innerBorder: 'rgba(168, 85, 247, 0.45)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.54) 0%, rgba(236, 72, 153, 0.4) 58%, transparent 82%)',
    shadow: '0 12px 28px -8px rgba(49, 46, 129, 0.88), 0 0 22px -4px rgba(236, 72, 153, 0.54), inset 0 1px 0 rgba(224,242,254,0.38)',
    textGradient: 'linear-gradient(92deg, #E0F2FE 0%, #38BDF8 38%, #F472B6 74%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.62))',
    sheenColor: 'rgba(244, 114, 182, 0.36)',
    sparkColorA: '#38BDF8',
    sparkColorB: '#EC4899',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'nuclear-reactor': {
    plateBg: 'linear-gradient(115deg, #052E16 0%, #14532D 52%, #090D16 100%)',
    rimGradient: 'linear-gradient(95deg, #4ADE80 0%, #FACC15 48%, #22C55E 78%, #FEF08A 100%)',
    innerBorder: 'rgba(74, 222, 128, 0.48)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(74, 222, 128, 0.56) 0%, rgba(250, 204, 21, 0.36) 58%, transparent 82%)',
    shadow: '0 12px 28px -8px rgba(5, 46, 22, 0.9), 0 0 24px -4px rgba(74, 222, 128, 0.62), inset 0 1px 0 rgba(220,252,231,0.4)',
    textGradient: 'linear-gradient(92deg, #ECFCCB 0%, #4ADE80 42%, #FDE047 76%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(74, 222, 128, 0.68))',
    sheenColor: 'rgba(134, 239, 172, 0.42)',
    sparkColorA: '#4ADE80',
    sparkColorB: '#FACC15',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
    mono: true,
  },
  'vitalis-heal': {
    plateBg: 'linear-gradient(115deg, #ECFDF5 0%, #D1FAE5 48%, #FEF9C3 100%)',
    rimGradient: 'linear-gradient(95deg, #059669 0%, #34D399 44%, #FACC15 76%, #10B981 100%)',
    innerBorder: 'rgba(16, 185, 129, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(52, 211, 153, 0.52) 0%, rgba(250, 204, 21, 0.36) 58%, transparent 82%)',
    shadow: '0 10px 26px -10px rgba(5, 150, 105, 0.45), 0 0 22px -4px rgba(52, 211, 153, 0.58), inset 0 1.5px 0 rgba(255,255,255,0.92)',
    textGradient: 'linear-gradient(92deg, #064E3B 0%, #059669 48%, #B45309 80%, #065F46 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.8))',
    sheenColor: 'rgba(255, 255, 255, 0.78)',
    sparkColorA: '#10B981',
    sparkColorB: '#FACC15',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
  'gravity-well': {
    plateBg: 'linear-gradient(115deg, #03020A 0%, #1E1B4B 52%, #451A03 100%)',
    rimGradient: 'linear-gradient(95deg, #F59E0B 0%, #FEF08A 38%, #6366F1 72%, #D97706 100%)',
    innerBorder: 'rgba(251, 191, 36, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.52) 0%, rgba(67, 56, 202, 0.46) 60%, transparent 82%)',
    shadow: '0 12px 30px -8px rgba(3, 2, 10, 0.94), 0 0 24px -4px rgba(245, 158, 11, 0.55), inset 0 1px 0 rgba(254,240,138,0.38)',
    textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FBBF24 46%, #A5B4FC 78%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.62))',
    sheenColor: 'rgba(251, 191, 36, 0.36)',
    sparkColorA: '#FBBF24',
    sparkColorB: '#818CF8',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'aether-levitate': {
    plateBg: 'linear-gradient(115deg, #EEF2FF 0%, #E0E7FF 46%, #E0F2FE 100%)',
    rimGradient: 'linear-gradient(95deg, #4F46E5 0%, #38BDF8 46%, #A5B4FC 76%, #6366F1 100%)',
    innerBorder: 'rgba(99, 102, 241, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.46) 0%, rgba(56, 189, 248, 0.38) 58%, transparent 82%)',
    shadow: '0 10px 26px -10px rgba(79, 70, 229, 0.45), 0 0 22px -4px rgba(56, 189, 248, 0.55), inset 0 1.5px 0 rgba(255,255,255,0.94)',
    textGradient: 'linear-gradient(92deg, #312E81 0%, #4F46E5 46%, #0284C7 80%, #3730A3 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
    sheenColor: 'rgba(255, 255, 255, 0.8)',
    sparkColorA: '#6366F1',
    sparkColorB: '#38BDF8',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'crest',
  },
};

export function renderEnergiNameArt({
  skin,
  animated,
  scaleClass,
}: NameArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';
  const voltCls = animated ? 'orias-skin-volt' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  switch (skin) {
    case 'plasma-arc':
      return (
        <>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${voltCls}`}>
            <path d="M14 2L6 13H12L10 22L18 11H12L14 2Z" fill="#22D3EE" stroke="#E879F9" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${voltCls}`}>
            <circle cx="11" cy="11" r="6" fill="#E879F9" fillOpacity="0.35" stroke="#22D3EE" strokeWidth="1.6" />
            <circle cx="11" cy="11" r="2.5" fill="#FFFFFF" />
          </svg>
        </>
      );
    case 'sonic-pulse':
      return (
        <>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <rect x="2" y="8" width="3" height="6" rx="1.5" fill="#38BDF8" />
            <rect x="7" y="4" width="3" height="14" rx="1.5" fill="#A855F7" />
            <rect x="12" y="6" width="3" height="10" rx="1.5" fill="#EC4899" />
            <rect x="17" y="9" width="3" height="4" rx="1.5" fill="#38BDF8" />
          </svg>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <rect x="2" y="8" width="3" height="6" rx="1.5" fill="#38BDF8" />
            <rect x="7" y="4" width="3" height="14" rx="1.5" fill="#A855F7" />
            <rect x="12" y="6" width="3" height="10" rx="1.5" fill="#EC4899" />
            <rect x="17" y="9" width="3" height="4" rx="1.5" fill="#38BDF8" />
          </svg>
        </>
      );
    case 'nuclear-reactor':
      return (
        <>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${spinCls}`}>
            <ellipse cx="13" cy="13" rx="10" ry="4" stroke="#4ADE80" strokeWidth="1.4" />
            <ellipse cx="13" cy="13" rx="10" ry="4" transform="rotate(60 13 13)" stroke="#FACC15" strokeWidth="1.4" />
            <ellipse cx="13" cy="13" rx="10" ry="4" transform="rotate(120 13 13)" stroke="#86EFAC" strokeWidth="1.4" />
            <circle cx="13" cy="13" r="2.6" fill="#FEF08A" />
          </svg>
        </>
      );
    case 'vitalis-heal':
      return (
        <>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${floatCls}`}>
            <circle cx="11" cy="11" r="8.5" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
            <rect x="9" y="6" width="4" height="10" rx="1.4" fill="#10B981" />
            <rect x="6" y="9" width="10" height="4" rx="1.4" fill="#10B981" />
          </svg>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -bottom-1.5 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z" fill="#FACC15" stroke="#059669" strokeWidth="0.9" />
          </svg>
        </>
      );
    case 'gravity-well':
      return (
        <>
          <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <ellipse cx="14" cy="11" rx="12" ry="4" transform="rotate(-14 14 11)" stroke="#FBBF24" strokeWidth="1.8" />
            <circle cx="14" cy="11" r="5" fill="#03020A" stroke="#F59E0B" strokeWidth="1.3" />
          </svg>
        </>
      );
    case 'aether-levitate':
      return (
        <>
          <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <polygon points="9,2 15,12 9,22 3,12" fill="#EFF6FF" stroke="#4F46E5" strokeWidth="1.5" />
            <circle cx="9" cy="12" r="2" fill="#38BDF8" />
          </svg>
          <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <polygon points="9,2 15,12 9,22 3,12" fill="#EFF6FF" stroke="#4F46E5" strokeWidth="1.5" />
            <circle cx="9" cy="12" r="2" fill="#38BDF8" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
