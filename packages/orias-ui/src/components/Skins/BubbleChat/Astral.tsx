import type { ReactNode } from 'react';
import type { BubbleArtProps, BubbleThemeSpec } from './shared';

export const ASTRAL_BUBBLE_SPECS: Record<string, BubbleThemeSpec> = {
'prism-orbit': {
    surfaceBg:
      'radial-gradient(circle at 12% 10%, rgba(167,139,250,0.22) 0%, transparent 48%), radial-gradient(circle at 92% 90%, rgba(255,212,38,0.22) 0%, transparent 45%), linear-gradient(145deg, #FFFFFF 0%, #F4EEFF 46%, #E6F4FF 82%, #FFFBE6 100%)',
    rimGradient: 'linear-gradient(125deg, #5227CC 0%, #38BDF8 38%, #FFD426 70%, #7C3AED 100%)',
    innerBorder: 'rgba(82, 39, 204, 0.2)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(82,39,204,0.42) 0%, rgba(56,189,248,0.34) 55%, transparent 78%)',
    text: '#1A1429',
    metaText: '#5227CC',
    shadow: '0 18px 38px -18px rgba(82,39,204,0.52), 0 0 22px -6px rgba(147,210,255,0.55), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.72)',
    sparkA: '#FFD426',
    sparkB: '#5227CC',
  },
  'celestial-astrolabe': {
    surfaceBg:
      'radial-gradient(circle at 88% 12%, rgba(251,191,36,0.22) 0%, transparent 45%), radial-gradient(circle at 12% 92%, rgba(99,102,241,0.26) 0%, transparent 48%), linear-gradient(145deg, #110F2E 0%, #1F194F 54%, #312352 100%)',
    rimGradient: 'linear-gradient(125deg, #F59E0B 0%, #FEF08A 38%, #D97706 70%, #818CF8 100%)',
    innerBorder: 'rgba(253, 224, 71, 0.34)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.48) 0%, rgba(67,56,202,0.42) 58%, transparent 80%)',
    text: '#FEFCE8',
    metaText: '#FCD34D',
    shadow: '0 20px 42px -18px rgba(15,13,38,0.88), 0 0 24px -6px rgba(245,158,11,0.52), inset 0 1px 0 rgba(254,240,138,0.38)',
    dark: true,
    sheenColor: 'rgba(254, 240, 138, 0.3)',
    sparkA: '#FDE047',
    sparkB: '#818CF8',
    dashedInner: true,
  },
  'arcane-rune': {
    surfaceBg:
      'radial-gradient(circle at 14% 12%, rgba(192,132,252,0.26) 0%, transparent 48%), radial-gradient(circle at 86% 88%, rgba(56,189,248,0.24) 0%, transparent 48%), linear-gradient(145deg, #140B30 0%, #2C1566 52%, #15285A 100%)',
    rimGradient: 'linear-gradient(125deg, #C084FC 0%, #38BDF8 44%, #A855F7 76%, #F0ABFC 100%)',
    innerBorder: 'rgba(192, 132, 252, 0.4)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(168,85,247,0.55) 0%, rgba(56,189,248,0.36) 58%, transparent 80%)',
    text: '#F5F3FF',
    metaText: '#C4B5FD',
    shadow: '0 20px 42px -18px rgba(76,29,149,0.88), 0 0 26px -6px rgba(168,85,247,0.56), inset 0 1px 0 rgba(233,213,255,0.34)',
    dark: true,
    sheenColor: 'rgba(192, 132, 252, 0.34)',
    sparkA: '#38BDF8',
    sparkB: '#E879F9',
    dashedInner: true,
  },
  'citrine-sunburst': {
    surfaceBg:
      'radial-gradient(circle at 85% 12%, rgba(250,204,21,0.42) 0%, transparent 48%), radial-gradient(circle at 12% 88%, rgba(249,115,22,0.2) 0%, transparent 45%), linear-gradient(145deg, #FFFDF2 0%, #FEF3C7 52%, #FDE68A 100%)',
    rimGradient: 'linear-gradient(125deg, #EA580C 0%, #FACC15 38%, #F59E0B 72%, #FFF0A8 100%)',
    innerBorder: 'rgba(234, 88, 12, 0.28)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(250,204,21,0.56) 0%, rgba(249,115,22,0.34) 58%, transparent 80%)',
    text: '#451A03',
    metaText: '#B45309',
    shadow: '0 18px 38px -18px rgba(234,88,12,0.52), 0 0 26px -6px rgba(250,204,21,0.62), inset 0 1.5px 0 rgba(255,255,255,0.94)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.8)',
    sparkA: '#F59E0B',
    sparkB: '#EA580C',
  },
  'eclipse-halo': {
    surfaceBg:
      'radial-gradient(circle at 84% 14%, rgba(255,212,38,0.26) 0%, transparent 44%), radial-gradient(circle at 16% 86%, rgba(139,92,246,0.28) 0%, transparent 48%), linear-gradient(145deg, #090818 0%, #1B133D 54%, #2C174E 100%)',
    rimGradient: 'linear-gradient(125deg, #FFD426 0%, #F97316 32%, #8B5CF6 68%, #FEF08A 100%)',
    innerBorder: 'rgba(255, 212, 38, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(255,212,38,0.46) 0%, rgba(109,40,217,0.48) 58%, transparent 82%)',
    text: '#F8FAFC',
    metaText: '#FDE047',
    shadow: '0 20px 44px -18px rgba(9,8,24,0.92), 0 0 26px -5px rgba(255,212,38,0.52), inset 0 1px 0 rgba(255,212,38,0.36)',
    dark: true,
    sheenColor: 'rgba(255, 212, 38, 0.3)',
    sparkA: '#FFD426',
    sparkB: '#C4B5FD',
  },
  'yin-yang': {
    surfaceBg:
      'linear-gradient(122deg, #030306 0%, #090910 48.5%, #FFFFFF 51.5%, #FFFFFF 100%)',
    rimGradient: 'linear-gradient(125deg, #020205 0%, #94A3B8 38%, #FFFFFF 68%, #020205 100%)',
    innerBorder: 'rgba(148, 163, 184, 0.34)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(9,9,16,0.44) 0%, rgba(148,163,184,0.28) 58%, transparent 82%)',
    text: '#FFFFFF',
    metaText: '#475569',
    shadow: '0 18px 38px -18px rgba(2,2,5,0.72), 0 0 20px -6px rgba(148,163,184,0.35), inset 0 1px 0 rgba(255,255,255,0.75)',
    dark: false,
    sheenColor: 'rgba(226, 232, 240, 0.16)',
    sparkA: '#FFFFFF',
    sparkB: '#020205',
    invertText: true,
  },
  'chrono-hour': {
    surfaceBg:
      'radial-gradient(circle at 86% 14%, rgba(251,191,36,0.26) 0%, transparent 46%), radial-gradient(circle at 14% 88%, rgba(59,130,246,0.24) 0%, transparent 48%), linear-gradient(145deg, #0C1430 0%, #1E2952 54%, #451A03 100%)',
    rimGradient: 'linear-gradient(125deg, #F59E0B 0%, #FEF08A 38%, #60A5FA 72%, #D97706 100%)',
    innerBorder: 'rgba(251, 191, 36, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.48) 0%, rgba(59,130,246,0.38) 58%, transparent 82%)',
    text: '#FEFCE8',
    metaText: '#FCD34D',
    shadow: '0 20px 42px -18px rgba(12,20,48,0.88), 0 0 24px -6px rgba(251,191,36,0.52), inset 0 1px 0 rgba(254,240,138,0.38)',
    dark: true,
    sheenColor: 'rgba(254, 240, 138, 0.32)',
    sparkA: '#FDE047',
    sparkB: '#60A5FA',
    dashedInner: true,
  },
  'cosmic-nebula': {
    surfaceBg:
      'radial-gradient(circle at 18% 16%, rgba(236,72,153,0.3) 0%, transparent 48%), radial-gradient(circle at 86% 86%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #0B0524 0%, #3B0764 48%, #831843 80%, #1E3A8A 100%)',
    rimGradient: 'linear-gradient(125deg, #EC4899 0%, #A855F7 36%, #38BDF8 68%, #FDE047 100%)',
    innerBorder: 'rgba(244, 114, 182, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(236,72,153,0.5) 0%, rgba(56,189,248,0.4) 58%, transparent 82%)',
    text: '#FDF4FF',
    metaText: '#F472B6',
    shadow: '0 20px 44px -18px rgba(46,16,101,0.9), 0 0 26px -5px rgba(236,72,153,0.5), inset 0 1px 0 rgba(252,231,243,0.36)',
    dark: true,
    sheenColor: 'rgba(244, 114, 182, 0.34)',
    sparkA: '#F472B6',
    sparkB: '#38BDF8',
  },
};

export function renderAstralBubbleArt({
  skin,
  animated,
}: BubbleArtProps): ReactNode {
  const wingCls = animated ? 'orias-skin-wing' : '';
  const flameCls = animated ? 'orias-skin-flame' : '';
  const voltCls = animated ? 'orias-skin-volt' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';
  void wingCls;
  void flameCls;
  void voltCls;
  void spinCls;

  switch (skin) {
case 'prism-orbit':
      return (
        <>
          {/* Top-right sweeping orbital comet */}
          <svg width="46" height="34" viewBox="0 0 46 34" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
            <ellipse cx="24" cy="17" rx="19" ry="6.5" transform="rotate(-22 24 17)" stroke="#5227CC" strokeWidth="1.8" />
            <ellipse cx="24" cy="17" rx="19" ry="6.5" transform="rotate(-22 24 17)" stroke="#93D2FF" strokeWidth="1" strokeDasharray="16 24" />
            <path d="M24 5L26.4 14.6L36 17L26.4 19.4L24 29L21.6 19.4L12 17L21.6 14.6L24 5Z" fill="#FFD426" stroke="#5227CC" strokeWidth="1" />
            <circle cx="24" cy="17" r="2.4" fill="#FFFFFF" />
          </svg>
          {/* Bottom-left counter prism star */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#93D2FF" stroke="#5227CC" strokeWidth="1.2" />
          </svg>
        </>
      );

    case 'celestial-astrolabe':
      return (
        <>
          {/* Rotating golden astrolabe compass crest */}
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-4 z-20 ${spinCls}`}>
            <circle cx="21" cy="21" r="15" stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="4 3" />
            <circle cx="21" cy="21" r="9.5" stroke="#FEF08A" strokeWidth="1.3" />
            <path d="M21 3V39M3 21H39" stroke="#F59E0B" strokeWidth="1.2" />
            <circle cx="21" cy="21" r="3" fill="#FDE047" />
          </svg>
          {/* Golden filigree corner bracket bottom-left */}
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 z-20">
            <path d="M4 6V20C4 23.3 6.7 26 10 26H24" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="8" cy="22" r="2.5" fill="#FEF08A" />
          </svg>
        </>
      );

    case 'arcane-rune':
      return (
        <>
          {/* Glowing floating arcane sigil top-right */}
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
            <path d="M20 3L34 20L20 37L6 20L20 3Z" fill="#2E1065" stroke="#C084FC" strokeWidth="1.8" />
            <path d="M20 9L28 20L20 31L12 20L20 9Z" stroke="#38BDF8" strokeWidth="1.2" />
            <circle cx="20" cy="20" r="3.4" fill="#38BDF8" />
          </svg>
          {/* Opposing mystic runic corner filigree */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 z-20">
            <path d="M22 4H8L4 8V22" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9" cy="9" r="2.2" fill="#38BDF8" />
          </svg>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 z-20">
            <path d="M4 6V20L8 24H22" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </>
      );

    case 'citrine-sunburst':
      return (
        <>
          {/* Grand blazing sun emblem top-right */}
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-4 z-20 ${spinCls}`}>
            <circle cx="22" cy="22" r="8" fill="#FFD426" stroke="#EA580C" strokeWidth="1.6" />
            <path d="M22 2L24.5 11H19.5L22 2ZM22 42L24.5 33H19.5L22 42ZM2 22L11 19.5V24.5L2 22ZM42 22L33 19.5V24.5L42 22ZM7.8 7.8L15 12L12 15L7.8 7.8ZM36.2 36.2L29 32L32 29L36.2 36.2ZM36.2 7.8L32 15L29 12L36.2 7.8ZM7.8 36.2L12 29L15 32L7.8 36.2Z" fill="#F59E0B" />
          </svg>
          {/* Radiant golden flare bracket bottom-left */}
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 z-20">
            <path d="M5 6V19C5 22.8 8.2 25 12 25H24" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M10 17L11.5 20.5L15 22L11.5 23.5L10 27L8.5 23.5L5 22L8.5 20.5L10 17Z" fill="#FFD426" />
          </svg>
        </>
      );

    case 'eclipse-halo':
      return (
        <>
          {/* Solar-eclipse blazing corona top-right */}
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${wingCls}`}>
            <circle cx="21" cy="21" r="14" stroke="#FFD426" strokeWidth="1.2" strokeOpacity="0.45" />
            <circle cx="21" cy="21" r="10.5" fill="#090818" stroke="#FFD426" strokeWidth="2.4" />
            <path d="M24 12.5A8.5 8.5 0 1 0 29 24.5A6.8 6.8 0 1 1 24 12.5Z" fill="#C4B5FD" />
          </svg>
          {/* Crescent lunar filigree bottom-left */}
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20">
            <path d="M19 6C11 7 6 12 6 18C6 20.5 8 22.5 11 23C9 19 10.5 13.5 19 6Z" fill="#FFD426" stroke="#F97316" strokeWidth="1" />
          </svg>
        </>
      );

    case 'yin-yang':
      return (
        <>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${spinCls}`}>
            <circle cx="18" cy="18" r="14" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2" />
            <path d="M18 4 A14 14 0 0 1 18 32 A7 7 0 0 1 18 18 A7 7 0 0 0 18 4 Z" fill="#1A1429" />
            <circle cx="18" cy="11" r="2.8" fill="#1A1429" />
            <circle cx="18" cy="25" r="2.8" fill="#FFFFFF" />
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
            <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="#F59E0B" stroke="#1A1429" strokeWidth="1.2" />
          </svg>
        </>
      );

    case 'chrono-hour':
      return (
        <>
          <svg width="32" height="38" viewBox="0 0 32 38" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${wingCls}`}>
            <rect x="6" y="4" width="20" height="3.2" rx="1.4" fill="#FBBF24" stroke="#451A03" strokeWidth="1" />
            <rect x="6" y="30.8" width="20" height="3.2" rx="1.4" fill="#FBBF24" stroke="#451A03" strokeWidth="1" />
            <path d="M8 7.5 L24 7.5 L18 19 L24 30.5 L8 30.5 L14 19 Z" fill="#EFF6FF" fillOpacity="0.9" stroke="#D97706" strokeWidth="1.6" />
            <path d="M11 10 L21 10 L16 17.5 Z" fill="#FBBF24" />
            <path d="M16 21.5 L21 29 L11 29 Z" fill="#60A5FA" />
          </svg>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${spinCls}`}>
            <circle cx="14" cy="14" r="10" stroke="#F59E0B" strokeWidth="2.4" strokeDasharray="4 3" />
            <circle cx="14" cy="14" r="4" fill="#60A5FA" stroke="#FEF08A" strokeWidth="1.4" />
          </svg>
        </>
      );

    case 'cosmic-nebula':
      return (
        <>
          <svg width="46" height="34" viewBox="0 0 46 34" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
            <ellipse cx="23" cy="17" rx="19" ry="6.5" transform="rotate(-18 23 17)" stroke="#F472B6" strokeWidth="1.8" />
            <ellipse cx="23" cy="17" rx="14" ry="4.5" transform="rotate(24 23 17)" stroke="#38BDF8" strokeWidth="1.3" />
            <path d="M23 5L25.5 14.5L35 17L25.5 19.5L23 29L20.5 19.5L11 17L20.5 14.5L23 5Z" fill="#FEF08A" stroke="#7E22CE" strokeWidth="1" />
          </svg>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
            <path d="M11 2L13.2 8.8L20 11L13.2 13.2L11 20L8.8 13.2L2 11L8.8 8.8L11 2Z" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
