import type { ReactNode } from 'react';
import type { BubbleArtProps, BubbleThemeSpec } from './shared';

export const ENERGI_BUBBLE_SPECS: Record<string, BubbleThemeSpec> = {
  'plasma-arc': {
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
  },
  'sonic-pulse': {
    surfaceBg:
      'radial-gradient(circle at 84% 16%, rgba(236,72,153,0.28) 0%, transparent 48%), linear-gradient(145deg, #0F172A 0%, #312E81 52%, #831843 100%)',
    rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #A855F7 48%, #EC4899 78%, #38BDF8 100%)',
    innerBorder: 'rgba(168, 85, 247, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(168,85,247,0.52) 0%, rgba(236,72,153,0.4) 58%, transparent 82%)',
    text: '#F8FAFC',
    metaText: '#F472B6',
    shadow: '0 20px 42px -18px rgba(49,46,129,0.9), 0 0 24px -5px rgba(236,72,153,0.52), inset 0 1px 0 rgba(224,242,254,0.36)',
    dark: true,
    sheenColor: 'rgba(244, 114, 182, 0.34)',
    sparkA: '#38BDF8',
    sparkB: '#EC4899',
  },
  'nuclear-reactor': {
    surfaceBg:
      'radial-gradient(circle at 86% 16%, rgba(74,222,128,0.28) 0%, transparent 48%), linear-gradient(145deg, #052E16 0%, #14532D 54%, #090D16 100%)',
    rimGradient: 'linear-gradient(125deg, #4ADE80 0%, #FACC15 48%, #22C55E 78%, #FEF08A 100%)',
    innerBorder: 'rgba(74, 222, 128, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(74,222,128,0.54) 0%, rgba(250,204,21,0.36) 58%, transparent 82%)',
    text: '#ECFCCB',
    metaText: '#4ADE80',
    shadow: '0 20px 44px -18px rgba(5,46,22,0.92), 0 0 26px -5px rgba(74,222,128,0.58), inset 0 1px 0 rgba(220,252,231,0.38)',
    dark: true,
    sheenColor: 'rgba(134, 239, 172, 0.38)',
    sparkA: '#4ADE80',
    sparkB: '#FACC15',
    dashedInner: true,
  },
  'vitalis-heal': {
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
  },
  'gravity-well': {
    surfaceBg:
      'radial-gradient(circle at 84% 16%, rgba(245,158,11,0.32) 0%, transparent 46%), linear-gradient(145deg, #03020A 0%, #1E1B4B 54%, #451A03 100%)',
    rimGradient: 'linear-gradient(125deg, #F59E0B 0%, #FEF08A 38%, #6366F1 72%, #D97706 100%)',
    innerBorder: 'rgba(251, 191, 36, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.52) 0%, rgba(67,56,202,0.46) 60%, transparent 82%)',
    text: '#FEFCE8',
    metaText: '#FBBF24',
    shadow: '0 20px 44px -18px rgba(3,2,10,0.95), 0 0 26px -5px rgba(245,158,11,0.54), inset 0 1px 0 rgba(254,240,138,0.36)',
    dark: true,
    sheenColor: 'rgba(251, 191, 36, 0.32)',
    sparkA: '#FBBF24',
    sparkB: '#818CF8',
  },
  'aether-levitate': {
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
  },
};

export function renderEnergiBubbleArt({
  skin,
  animated,
}: BubbleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';
  const voltCls = animated ? 'orias-skin-volt' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';

  switch (skin) {
    case 'plasma-arc':
      return (
        <>
          <svg width="34" height="38" viewBox="0 0 34 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${voltCls}`}>
            <path d="M20 2L6 20H16L13 36L28 17H18L20 2Z" fill="#22D3EE" stroke="#E879F9" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </>
      );
    case 'sonic-pulse':
      return (
        <>
          <svg width="34" height="28" viewBox="0 0 34 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
            <rect x="4" y="10" width="4" height="10" rx="2" fill="#38BDF8" />
            <rect x="11" y="4" width="4" height="20" rx="2" fill="#A855F7" />
            <rect x="18" y="7" width="4" height="14" rx="2" fill="#EC4899" />
            <rect x="25" y="11" width="4" height="8" rx="2" fill="#38BDF8" />
          </svg>
        </>
      );
    case 'nuclear-reactor':
      return (
        <>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${spinCls}`}>
            <ellipse cx="20" cy="20" rx="16" ry="6" stroke="#4ADE80" strokeWidth="1.8" />
            <ellipse cx="20" cy="20" rx="16" ry="6" transform="rotate(60 20 20)" stroke="#FACC15" strokeWidth="1.8" />
            <ellipse cx="20" cy="20" rx="16" ry="6" transform="rotate(120 20 20)" stroke="#86EFAC" strokeWidth="1.8" />
            <circle cx="20" cy="20" r="3.8" fill="#FEF08A" />
          </svg>
        </>
      );
    case 'vitalis-heal':
      return (
        <>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
            <circle cx="16" cy="16" r="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
            <rect x="13.5" y="8.5" width="5" height="15" rx="2" fill="#10B981" />
            <rect x="8.5" y="13.5" width="15" height="5" rx="2" fill="#10B981" />
          </svg>
        </>
      );
    case 'gravity-well':
      return (
        <>
          <svg width="46" height="32" viewBox="0 0 46 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
            <ellipse cx="23" cy="16" rx="19" ry="6" transform="rotate(-14 23 16)" stroke="#FBBF24" strokeWidth="2.4" />
            <circle cx="23" cy="16" r="7.5" fill="#03020A" stroke="#F59E0B" strokeWidth="1.6" />
          </svg>
        </>
      );
    case 'aether-levitate':
      return (
        <>
          <svg width="26" height="36" viewBox="0 0 26 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-2.5 z-20 ${wingCls}`}>
            <polygon points="13,3 22,18 13,33 4,18" fill="#EFF6FF" stroke="#4F46E5" strokeWidth="1.8" />
            <circle cx="13" cy="18" r="3" fill="#38BDF8" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
