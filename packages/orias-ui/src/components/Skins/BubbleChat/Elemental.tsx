import type { ReactNode } from 'react';
import type { BubbleArtProps, BubbleThemeSpec } from './shared';

export const ELEMENTAL_BUBBLE_SPECS: Record<string, BubbleThemeSpec> = {
'botanical-wreath': {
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
  },
  'sakura-bloom': {
    surfaceBg:
      'radial-gradient(circle at 85% 12%, rgba(244,114,182,0.3) 0%, transparent 48%), radial-gradient(circle at 12% 88%, rgba(192,132,252,0.2) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #FDF2F8 52%, #F5E8FF 100%)',
    rimGradient: 'linear-gradient(125deg, #DB2777 0%, #F472B6 38%, #FBCFE8 68%, #A855F7 100%)',
    innerBorder: 'rgba(236, 72, 153, 0.3)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(244,114,182,0.52) 0%, rgba(192,132,252,0.34) 58%, transparent 80%)',
    text: '#500724',
    metaText: '#BE185D',
    shadow: '0 18px 38px -18px rgba(219,39,119,0.44), 0 0 24px -6px rgba(244,114,182,0.52), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.85)',
    sparkA: '#F472B6',
    sparkB: '#FFD426',
  },
  'inferno-blaze': {
    surfaceBg:
      'radial-gradient(circle at 50% 100%, rgba(249,115,22,0.42) 0%, transparent 56%), radial-gradient(circle at 88% 12%, rgba(250,204,21,0.24) 0%, transparent 44%), linear-gradient(145deg, #1E0604 0%, #581209 54%, #86260B 100%)',
    rimGradient: 'linear-gradient(125deg, #EF4444 0%, #F97316 36%, #FDE047 68%, #DC2626 100%)',
    innerBorder: 'rgba(251, 146, 60, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(249,115,22,0.65) 0%, rgba(220,38,38,0.46) 58%, transparent 82%)',
    text: '#FFF7ED',
    metaText: '#FDBA74',
    shadow: '0 20px 44px -18px rgba(185,28,28,0.9), 0 0 28px -5px rgba(249,115,22,0.68), inset 0 1px 0 rgba(254,240,138,0.38)',
    dark: true,
    sheenColor: 'rgba(254, 240, 138, 0.34)',
    sparkA: '#FDE047',
    sparkB: '#F97316',
  },
  'abyssal-tide': {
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
  },
  'thunder-volt': {
    surfaceBg:
      'radial-gradient(circle at 86% 12%, rgba(250,204,21,0.28) 0%, transparent 44%), radial-gradient(circle at 12% 88%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(145deg, #08112E 0%, #152459 54%, #1E1B52 100%)',
    rimGradient: 'linear-gradient(125deg, #FACC15 0%, #38BDF8 40%, #FEF08A 70%, #6366F1 100%)',
    innerBorder: 'rgba(250, 204, 21, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(250,204,21,0.54) 0%, rgba(56,189,248,0.46) 58%, transparent 82%)',
    text: '#F8FAFC',
    metaText: '#FDE047',
    shadow: '0 20px 44px -18px rgba(23,37,84,0.92), 0 0 28px -5px rgba(250,204,21,0.62), inset 0 1px 0 rgba(254,240,138,0.4)',
    dark: true,
    sheenColor: 'rgba(250, 204, 21, 0.38)',
    sparkA: '#FACC15',
    sparkB: '#38BDF8',
  },
  'zephyr-gale': {
    surfaceBg:
      'radial-gradient(circle at 86% 16%, rgba(45,212,191,0.28) 0%, transparent 48%), linear-gradient(145deg, #F0FDFA 0%, #CCFBF1 52%, #E0F2FE 100%)',
    rimGradient: 'linear-gradient(125deg, #0D9488 0%, #2DD4BF 42%, #38BDF8 74%, #99F6E4 100%)',
    innerBorder: 'rgba(13, 148, 136, 0.28)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(45,212,191,0.46) 0%, rgba(56,189,248,0.34) 58%, transparent 82%)',
    text: '#134E4A',
    metaText: '#0D9488',
    shadow: '0 18px 36px -18px rgba(15,118,110,0.44), 0 0 22px -6px rgba(45,212,191,0.5), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.78)',
    sparkA: '#2DD4BF',
    sparkB: '#38BDF8',
  },
  'terra-monolith': {
    surfaceBg:
      'radial-gradient(circle at 88% 14%, rgba(16,185,129,0.26) 0%, transparent 48%), linear-gradient(145deg, #291D12 0%, #5C3A1B 52%, #064E3B 100%)',
    rimGradient: 'linear-gradient(125deg, #D97706 0%, #FBBF24 40%, #10B981 74%, #78350F 100%)',
    innerBorder: 'rgba(251, 191, 36, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(217,119,6,0.46) 0%, rgba(16,185,129,0.36) 58%, transparent 82%)',
    text: '#FEF3C7',
    metaText: '#6EE7B7',
    shadow: '0 20px 42px -18px rgba(41,29,18,0.88), 0 0 22px -6px rgba(16,185,129,0.46), inset 0 1px 0 rgba(254,243,199,0.36)',
    dark: true,
    sheenColor: 'rgba(254, 243, 199, 0.3)',
    sparkA: '#FBBF24',
    sparkB: '#34D399',
  },
  'magma-core': {
    surfaceBg:
      'radial-gradient(circle at 86% 18%, rgba(249,115,22,0.34) 0%, transparent 46%), linear-gradient(145deg, #14090A 0%, #450A0A 52%, #7C2D12 100%)',
    rimGradient: 'linear-gradient(125deg, #DC2626 0%, #F97316 42%, #FEF08A 72%, #9A3412 100%)',
    innerBorder: 'rgba(249, 115, 22, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(249,115,22,0.56) 0%, rgba(220,38,38,0.42) 60%, transparent 82%)',
    text: '#FEF9C3',
    metaText: '#FB923C',
    shadow: '0 20px 44px -18px rgba(28,25,23,0.94), 0 0 26px -5px rgba(249,115,22,0.6), inset 0 1px 0 rgba(254,240,138,0.38)',
    dark: true,
    sheenColor: 'rgba(254, 240, 138, 0.34)',
    sparkA: '#FEF08A',
    sparkB: '#F97316',
  },
  'venom-acid': {
    surfaceBg:
      'radial-gradient(circle at 84% 16%, rgba(132,204,22,0.28) 0%, transparent 48%), radial-gradient(circle at 14% 86%, rgba(168,85,247,0.26) 0%, transparent 48%), linear-gradient(145deg, #0A140E 0%, #1A2E05 52%, #3B0764 100%)',
    rimGradient: 'linear-gradient(125deg, #84CC16 0%, #BEF264 40%, #A855F7 74%, #22C55E 100%)',
    innerBorder: 'rgba(163, 230, 53, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(132,204,22,0.52) 0%, rgba(168,85,247,0.38) 60%, transparent 82%)',
    text: '#ECFCCB',
    metaText: '#A3E635',
    shadow: '0 20px 42px -18px rgba(20,83,45,0.9), 0 0 24px -6px rgba(163,230,53,0.54), inset 0 1px 0 rgba(217,249,157,0.38)',
    dark: true,
    sheenColor: 'rgba(190, 242, 100, 0.34)',
    sparkA: '#A3E635',
    sparkB: '#C084FC',
  },
  'blizzard-snow': {
    surfaceBg:
      'radial-gradient(circle at 85% 14%, rgba(186,230,253,0.45) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #F0F9FF 52%, #E0F2FE 100%)',
    rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #FFFFFF 42%, #94A3B8 74%, #7DD3FC 100%)',
    innerBorder: 'rgba(56, 189, 248, 0.32)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(186,230,253,0.62) 0%, rgba(56,189,248,0.34) 58%, transparent 82%)',
    text: '#0F172A',
    metaText: '#0369A1',
    shadow: '0 18px 36px -18px rgba(30,58,95,0.36), 0 0 24px -6px rgba(125,211,252,0.56), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.88)',
    sparkA: '#38BDF8',
    sparkB: '#94A3B8',
  },
};

export function renderElementalBubbleArt({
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
case 'botanical-wreath':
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

    case 'sakura-bloom':
      return (
        <>
          {/* Flowering sakura cluster top-right */}
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${wingCls}`}>
            <circle cx="21" cy="11" r="6" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.2" />
            <circle cx="30" cy="17.5" r="6" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.2" />
            <circle cx="26.5" cy="28" r="6" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.2" />
            <circle cx="15.5" cy="28" r="6" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.2" />
            <circle cx="12" cy="17.5" r="6" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.2" />
            <circle cx="21" cy="21" r="4" fill="#FFD426" />
          </svg>
          {/* Secondary blossom bottom-left */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
            <circle cx="14" cy="7.5" r="4.2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="20" cy="12" r="4.2" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
            <circle cx="17.8" cy="19" r="4.2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="10.2" cy="19" r="4.2" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
            <circle cx="8" cy="12" r="4.2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="14" cy="14" r="2.6" fill="#FFD426" />
          </svg>
        </>
      );

    case 'inferno-blaze':
      return (
        <>
          {/* Roaring flame plume top-right */}
          <svg width="40" height="44" viewBox="0 0 40 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-5 -right-3 z-20 ${flameCls}`}>
            <path d="M21 2C21 11 32 15 32 26C32 33.5 26.5 39 20 39C13.5 39 8 33.5 8 26C8 19.5 13 14 15.8 9.5C15.8 14.5 19 16 19 16C19 11 21 6 21 2Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M20 22C23.5 25 25 29 23.5 32.5C22.2 34.8 17.8 34.8 16.5 32.5C15 29 16.5 25 20 22Z" fill="#FEF08A" />
          </svg>
          {/* Secondary licking flame plume bottom-left */}
          <svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${flameCls}`}>
            <path d="M14 3C14 9 22 12 22 20C22 25 18.5 29 14 29C9.5 29 6 25 6 20C6 15.5 9.5 11.5 11.5 8.5C11.5 12 13.5 13 13.5 13C13.5 9.5 14 6 14 3Z" fill="#EF4444" stroke="#FDBA74" strokeWidth="1.3" />
            <path d="M14 17C16.2 19 17 21.5 16 23.8C15.2 25.2 12.8 25.2 12 23.8C11 21.5 11.8 19 14 17Z" fill="#FEF08A" />
          </svg>
        </>
      );

    case 'abyssal-tide':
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

    case 'thunder-volt':
      return (
        <>
          {/* High-voltage crackling lightning bolt top-right */}
          <svg width="36" height="42" viewBox="0 0 36 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 -right-3 z-20 ${voltCls}`}>
            <path d="M22 2L6 22H17L13 40L30 19H18.5L22 2Z" fill="#FACC15" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          {/* Counter electric arc bolt bottom-left */}
          <svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-3 -left-2.5 z-20 ${voltCls}`}>
            <path d="M17 2L5 17H13.5L10.5 30L23 14.5H14.5L17 2Z" fill="#38BDF8" stroke="#FACC15" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </>
      );

    case 'zephyr-gale':
      return (
        <>
          <svg width="42" height="28" viewBox="0 0 42 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
            <path d="M4 14 C14 4, 26 4, 34 12 C28 16, 22 14, 20 10" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M8 21 C18 17, 28 20, 36 22" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
            <path d="M5 19 Q19 16 20 4 Q9 6 5 19 Z" fill="#5EEAD4" stroke="#0F766E" strokeWidth="1.4" />
          </svg>
        </>
      );

    case 'terra-monolith':
      return (
        <>
          <svg width="28" height="36" viewBox="0 0 28 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-2.5 z-20 ${wingCls}`}>
            <polygon points="14,3 24,18 14,33 4,18" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.6" />
            <polygon points="14,10 19,18 14,26 9,18" fill="#065F46" />
          </svg>
          <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
            <polygon points="12,3 21,14 12,25 3,14" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.4" />
          </svg>
        </>
      );

    case 'magma-core':
      return (
        <>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3 z-20 ${flameCls}`}>
            <polygon points="18,3 31,29 5,29" fill="#1C1917" stroke="#F97316" strokeWidth="2" strokeLinejoin="round" />
            <path d="M18 10 L23 26 L13 26 Z" fill="#FEF08A" />
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${flameCls}`}>
            <polygon points="12,2 21,19 3,19" fill="#DC2626" stroke="#FEF08A" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </>
      );

    case 'venom-acid':
      return (
        <>
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
            <circle cx="17" cy="18" r="10" fill="#A3E635" fillOpacity="0.88" stroke="#14532D" strokeWidth="1.6" />
            <circle cx="25" cy="9" r="4.5" fill="#C084FC" stroke="#14532D" strokeWidth="1.2" />
            <circle cx="14" cy="15" r="2.2" fill="#FFFFFF" opacity="0.8" />
          </svg>
          <svg width="22" height="28" viewBox="0 0 22 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 -left-2 z-20">
            <path d="M11 3 C15 10 18 14 18 18 A7 7 0 0 1 4 18 C4 14 7 10 11 3 Z" fill="#84CC16" stroke="#14532D" strokeWidth="1.4" />
          </svg>
        </>
      );

    case 'blizzard-snow':
      return (
        <>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${spinCls}`}>
            <line x1="5" y1="18" x2="31" y2="18" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="18" y1="5" x2="18" y2="31" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="9" y1="9" x2="27" y2="27" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <line x1="27" y1="9" x2="9" y2="27" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <circle cx="18" cy="18" r="3.2" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${spinCls}`}>
            <line x1="4" y1="12" x2="20" y2="12" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <line x1="12" y1="4" x2="12" y2="20" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
