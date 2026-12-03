import type { ReactNode } from 'react';
import type { NameArtProps, NameplateSpec } from './shared';

export const ASTRAL_NAME_SPECS: Record<string, NameplateSpec> = {
'prism-orbit': {
    plateBg: 'linear-gradient(115deg, #1E1348 0%, #37238C 42%, #1C3D86 78%, #2B1F69 100%)',
    rimGradient: 'linear-gradient(95deg, #A78BFA 0%, #38BDF8 36%, #FFD426 68%, #818CF8 100%)',
    innerBorder: 'rgba(147, 210, 255, 0.35)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(82, 39, 204, 0.52) 0%, rgba(73, 166, 242, 0.36) 55%, transparent 78%)',
    shadow: '0 10px 26px -10px rgba(82, 39, 204, 0.65), 0 0 18px -4px rgba(147, 210, 255, 0.55), inset 0 1px 0 rgba(255,255,255,0.34)',
    textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #BAE6FD 36%, #FFF2A6 68%, #E9D5FF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(147, 210, 255, 0.55))',
    sheenColor: 'rgba(255, 255, 255, 0.42)',
    sparkColorA: '#FFD426',
    sparkColorB: '#93D2FF',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'celestial-astrolabe': {
    plateBg: 'linear-gradient(115deg, #12102E 0%, #231D56 50%, #352550 100%)',
    rimGradient: 'linear-gradient(95deg, #F59E0B 0%, #FEF08A 42%, #D97706 72%, #818CF8 100%)',
    innerBorder: 'rgba(253, 224, 71, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.48) 0%, rgba(67, 56, 202, 0.36) 58%, transparent 80%)',
    shadow: '0 12px 28px -10px rgba(18, 16, 46, 0.8), 0 0 18px -5px rgba(245, 158, 11, 0.5), inset 0 1px 0 rgba(254,240,138,0.38)',
    textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FBBF24 45%, #FFFFFF 72%, #FDE047 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.52))',
    sheenColor: 'rgba(254, 240, 138, 0.36)',
    sparkColorA: '#FDE047',
    sparkColorB: '#A5B4FC',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'crest',
  },
  'arcane-rune': {
    plateBg: 'linear-gradient(115deg, #160C33 0%, #2F156C 48%, #16285A 100%)',
    rimGradient: 'linear-gradient(95deg, #C084FC 0%, #38BDF8 48%, #A855F7 78%, #F0ABFC 100%)',
    innerBorder: 'rgba(192, 132, 252, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.55) 0%, rgba(56, 189, 248, 0.35) 58%, transparent 80%)',
    shadow: '0 12px 28px -10px rgba(76, 29, 149, 0.8), 0 0 20px -4px rgba(168, 85, 247, 0.55), inset 0 1px 0 rgba(233,213,255,0.34)',
    textGradient: 'linear-gradient(92deg, #F5F3FF 0%, #D8B4FE 40%, #7DD3FC 72%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(192, 132, 252, 0.65))',
    sheenColor: 'rgba(192, 132, 252, 0.4)',
    sparkColorA: '#38BDF8',
    sparkColorB: '#E879F9',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
  },
  'citrine-sunburst': {
    plateBg: 'linear-gradient(115deg, #FFFBEB 0%, #FEF3C7 45%, #FDE68A 82%, #FFF7ED 100%)',
    rimGradient: 'linear-gradient(95deg, #EA580C 0%, #FACC15 40%, #F59E0B 72%, #FFF0A8 100%)',
    innerBorder: 'rgba(234, 88, 12, 0.32)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(250, 204, 21, 0.58) 0%, rgba(249, 115, 22, 0.34) 58%, transparent 80%)',
    shadow: '0 10px 26px -10px rgba(234, 88, 12, 0.5), 0 0 22px -4px rgba(250, 204, 21, 0.65), inset 0 1.5px 0 rgba(255,255,255,0.92)',
    textGradient: 'linear-gradient(92deg, #7C2D12 0%, #C2410C 42%, #B45309 74%, #9A3412 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.75))',
    sheenColor: 'rgba(255, 255, 255, 0.78)',
    sparkColorA: '#F59E0B',
    sparkColorB: '#EA580C',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
  'eclipse-halo': {
    plateBg: 'linear-gradient(115deg, #090817 0%, #1B133D 52%, #2B174D 100%)',
    rimGradient: 'linear-gradient(95deg, #FFD426 0%, #F97316 32%, #8B5CF6 68%, #FEF08A 100%)',
    innerBorder: 'rgba(255, 212, 38, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(255, 212, 38, 0.45) 0%, rgba(109, 40, 217, 0.48) 58%, transparent 82%)',
    shadow: '0 12px 30px -10px rgba(9, 8, 23, 0.9), 0 0 22px -4px rgba(255, 212, 38, 0.48), inset 0 1px 0 rgba(255,212,38,0.34)',
    textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #FEF08A 42%, #F59E0B 68%, #DDD6FE 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(255, 212, 38, 0.58))',
    sheenColor: 'rgba(255, 212, 38, 0.34)',
    sparkColorA: '#FFD426',
    sparkColorB: '#C4B5FD',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'yin-yang': {
    plateBg: 'linear-gradient(108deg, #030306 0%, #090910 48.5%, #FFFFFF 51.5%, #FFFFFF 100%)',
    rimGradient: 'linear-gradient(95deg, #020205 0%, #94A3B8 38%, #FFFFFF 68%, #020205 100%)',
    innerBorder: 'rgba(148, 163, 184, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(9, 9, 16, 0.48) 0%, rgba(148, 163, 184, 0.3) 60%, transparent 80%)',
    shadow: '0 12px 28px -10px rgba(2, 2, 5, 0.72), 0 0 18px -4px rgba(148, 163, 184, 0.38), inset 0 1px 0 rgba(255,255,255,0.45)',
    textGradient: 'none',
    textGlow: 'none',
    sheenColor: 'rgba(226, 232, 240, 0.16)',
    sparkColorA: '#FFFFFF',
    sparkColorB: '#020205',
    animClass: '',
    dark: true,
    shape: 'pill',
    invertText: true,
  },
  'chrono-hour': {
    plateBg: 'linear-gradient(115deg, #0C1430 0%, #1E2952 52%, #451A03 100%)',
    rimGradient: 'linear-gradient(95deg, #F59E0B 0%, #FEF08A 40%, #60A5FA 72%, #D97706 100%)',
    innerBorder: 'rgba(251, 191, 36, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.52) 0%, rgba(59, 130, 246, 0.35) 58%, transparent 80%)',
    shadow: '0 12px 28px -10px rgba(12, 20, 48, 0.84), 0 0 20px -4px rgba(251, 191, 36, 0.54), inset 0 1px 0 rgba(254,240,138,0.42)',
    textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FBBF24 44%, #93C5FD 76%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.55))',
    sheenColor: 'rgba(254, 240, 138, 0.36)',
    sparkColorA: '#FDE047',
    sparkColorB: '#60A5FA',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'crest',
  },
  'cosmic-nebula': {
    plateBg: 'linear-gradient(115deg, #0B0524 0%, #3B0764 46%, #831843 78%, #1E3A8A 100%)',
    rimGradient: 'linear-gradient(95deg, #EC4899 0%, #A855F7 36%, #38BDF8 68%, #FDE047 100%)',
    innerBorder: 'rgba(244, 114, 182, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(236, 72, 153, 0.52) 0%, rgba(56, 189, 248, 0.36) 58%, transparent 82%)',
    shadow: '0 12px 30px -10px rgba(46, 16, 101, 0.88), 0 0 22px -4px rgba(236, 72, 153, 0.52), inset 0 1px 0 rgba(252,231,243,0.36)',
    textGradient: 'linear-gradient(92deg, #FCE7F3 0%, #F472B6 36%, #7DD3FC 70%, #FEF08A 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(244, 114, 182, 0.6))',
    sheenColor: 'rgba(244, 114, 182, 0.38)',
    sparkColorA: '#F472B6',
    sparkColorB: '#38BDF8',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
};

export function renderAstralNameArt({
  skin,
  animated,
  scaleClass,
}: NameArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';
  const flameCls = animated ? 'orias-skin-flame' : '';
  const voltCls = animated ? 'orias-skin-volt' : '';
  const spinCls = animated ? 'orias-skin-spin-slow' : '';
  void floatCls;
  void flameCls;
  void voltCls;
  void spinCls;

  switch (skin) {
case 'prism-orbit':
      return (
        <>
          {/* Sweeping orbital crystal arc wrapping left & right */}
          <svg
            viewBox="0 0 220 56"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-3.5 -inset-y-2 w-[calc(100%+28px)] h-[calc(100%+16px)] z-20 overflow-visible"
          >
            <ellipse
              cx="110"
              cy="28"
              rx="104"
              ry="16"
              transform="rotate(-5 110 28)"
              stroke="url(#np-orbit-ring)"
              strokeWidth="1.6"
              strokeDasharray="165 40 24 18"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="np-orbit-ring" x1="0" y1="0" x2="220" y2="56" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A78BFA" />
                <stop offset="0.5" stopColor="#38BDF8" />
                <stop offset="1" stopColor="#FFD426" />
              </linearGradient>
            </defs>
          </svg>
          {/* Twin starlight comet crests */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 -right-2.5 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" fill="#FFD426" stroke="#5227CC" strokeWidth="1" />
            <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2 -left-2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M10 2L12 8L18 10L12 12L10 18L8 12L2 10L8 8L10 2Z" fill="#93D2FF" stroke="#FFFFFF" strokeWidth="0.8" />
          </svg>
        </>
      );

    case 'celestial-astrolabe':
      return (
        <>
          {/* Symmetrical golden brass astrolabe arcs hugging left & right */}
          <svg width="22" height="44" viewBox="0 0 22 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
            <path d="M18 4C7 9 4 16 4 22C4 28 7 35 18 40" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
            <path d="M15 9C9 13 8 18 8 22C8 26 9 31 15 35" stroke="#FEF08A" strokeWidth="1.2" strokeDasharray="2 2.5" />
            <circle cx="4" cy="22" r="3" fill="#FDE047" stroke="#92400E" strokeWidth="1.2" />
          </svg>
          <svg width="22" height="44" viewBox="0 0 22 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
            <path d="M18 4C7 9 4 16 4 22C4 28 7 35 18 40" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
            <path d="M15 9C9 13 8 18 8 22C8 26 9 31 15 35" stroke="#FEF08A" strokeWidth="1.2" strokeDasharray="2 2.5" />
            <circle cx="4" cy="22" r="3" fill="#FDE047" stroke="#92400E" strokeWidth="1.2" />
          </svg>
          {/* Rotating astrolabe compass crest on top */}
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${spinCls}`}>
            <circle cx="11" cy="11" r="7.5" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="3 2" />
            <path d="M11 2V20M2 11H20" stroke="#FEF08A" strokeWidth="1.2" />
            <circle cx="11" cy="11" r="2.2" fill="#FDE047" />
          </svg>
        </>
      );

    case 'arcane-rune':
      return (
        <>
          {/* Sculpted mystic runic brackets flanking left & right */}
          <svg width="24" height="44" viewBox="0 0 24 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M18 3L6 14V30L18 41" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 10L4 22L12 34L17 22L12 10Z" fill="#2E1065" stroke="#38BDF8" strokeWidth="1.4" />
            <circle cx="11" cy="22" r="2.2" fill="#38BDF8" />
          </svg>
          <svg width="24" height="44" viewBox="0 0 24 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M18 3L6 14V30L18 41" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 10L4 22L12 34L17 22L12 10Z" fill="#2E1065" stroke="#38BDF8" strokeWidth="1.4" />
            <circle cx="11" cy="22" r="2.2" fill="#38BDF8" />
          </svg>
        </>
      );

    case 'citrine-sunburst':
      return (
        <>
          {/* Radiant golden sun flares fanning from left & right */}
          <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 6L10 13L16 18L3 22L16 26L10 31L22 38" fill="#FDE047" stroke="#EA580C" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="17" cy="22" r="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.3" />
          </svg>
          <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 6L10 13L16 18L3 22L16 26L10 31L22 38" fill="#FDE047" stroke="#EA580C" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="17" cy="22" r="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.3" />
          </svg>
        </>
      );

    case 'eclipse-halo':
      return (
        <>
          {/* Blazing eclipse crescent & solar corona embracing both sides */}
          <svg width="26" height="42" viewBox="0 0 26 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
            <path d="M21 5C10 8 4 14.5 4 21C4 27.5 10 34 21 37C14 33 10.5 27.5 10.5 21C10.5 14.5 14 9 21 5Z" fill="#FFD426" stroke="#F97316" strokeWidth="1" />
          </svg>
          <svg width="26" height="42" viewBox="0 0 26 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
            <path d="M21 5C10 8 4 14.5 4 21C4 27.5 10 34 21 37C14 33 10.5 27.5 10.5 21C10.5 14.5 14 9 21 5Z" fill="#C4B5FD" stroke="#FFD426" strokeWidth="1" />
          </svg>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 right-4 z-30 ${scaleClass} ${floatCls}`}>
            <circle cx="10" cy="10" r="6" fill="#090817" stroke="#FFD426" strokeWidth="1.8" />
            <path d="M11.5 5.2A4.8 4.8 0 1 0 14.5 12A3.8 3.8 0 1 1 11.5 5.2Z" fill="#A78BFA" />
          </svg>
        </>
      );
    case 'yin-yang':
      return (
        <>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${spinCls}`}>
            <circle cx="12" cy="12" r="9.5" fill="#FFFFFF" stroke="#1A1429" strokeWidth="1.6" />
            <path d="M12 2.5 A9.5 9.5 0 0 1 12 21.5 A4.75 4.75 0 0 1 12 12 A4.75 4.75 0 0 0 12 2.5 Z" fill="#1A1429" />
            <circle cx="12" cy="7.25" r="1.9" fill="#1A1429" />
            <circle cx="12" cy="16.75" r="1.9" fill="#FFFFFF" />
          </svg>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -top-2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M12 3L14 10L21 12L14 14L12 21L10 14L3 12L10 10L12 3Z" fill="#F59E0B" stroke="#1A1429" strokeWidth="1.2" />
          </svg>
        </>
      );
    case 'chrono-hour':
      return (
        <>
          <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <rect x="4" y="3" width="16" height="2.6" rx="1" fill="#FBBF24" stroke="#451A03" strokeWidth="0.9" />
            <rect x="4" y="22.4" width="16" height="2.6" rx="1" fill="#FBBF24" stroke="#451A03" strokeWidth="0.9" />
            <path d="M6 6 L18 6 L13.5 14 L18 22 L6 22 L10.5 14 Z" fill="#EFF6FF" stroke="#D97706" strokeWidth="1.3" />
            <path d="M8 8 L16 8 L12 13 Z" fill="#FBBF24" />
            <path d="M12 16 L16 21 L8 21 Z" fill="#60A5FA" />
          </svg>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${spinCls}`}>
            <circle cx="11" cy="11" r="7.5" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="3.5 2.5" />
            <circle cx="11" cy="11" r="3" fill="#60A5FA" stroke="#FEF08A" strokeWidth="1.2" />
          </svg>
        </>
      );
    case 'cosmic-nebula':
      return (
        <>
          <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${floatCls}`}>
            <ellipse cx="14" cy="12" rx="12" ry="4.5" transform="rotate(-18 14 12)" stroke="#38BDF8" strokeWidth="1.4" />
            <path d="M14 4L15.8 10.2L22 12L15.8 13.8L14 20L12.2 13.8L6 12L12.2 10.2L14 4Z" fill="#FEF08A" stroke="#7E22CE" strokeWidth="0.9" />
          </svg>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M10 2L11.8 8.2L18 10L11.8 11.8L10 18L8.2 11.8L2 10L8.2 8.2L10 2Z" fill="#F472B6" stroke="#FFFFFF" strokeWidth="0.9" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
