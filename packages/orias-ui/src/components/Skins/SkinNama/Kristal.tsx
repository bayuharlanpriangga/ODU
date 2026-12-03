import type { ReactNode } from 'react';
import type { NameArtProps, NameplateSpec } from './shared';

export const KRISTAL_NAME_SPECS: Record<string, NameplateSpec> = {
'crystal-crown': {
    plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #F6EEFF 46%, #FEF9C3 88%, #FFFFFF 100%)',
    rimGradient: 'linear-gradient(95deg, #5227CC 0%, #F59E0B 38%, #FDE047 68%, #7C3AED 100%)',
    innerBorder: 'rgba(217, 119, 6, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(250, 204, 21, 0.5) 0%, rgba(124, 58, 237, 0.34) 58%, transparent 80%)',
    shadow: '0 10px 26px -10px rgba(82, 39, 204, 0.38), 0 0 20px -5px rgba(250, 204, 21, 0.55), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    textGradient: 'linear-gradient(92deg, #4C1D95 0%, #B45309 45%, #7C3AED 78%, #D97706 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
    sheenColor: 'rgba(255, 255, 255, 0.82)',
    sparkColorA: '#FFD426',
    sparkColorB: '#7C3AED',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'crest',
  },
  'frost-aurora': {
    plateBg: 'linear-gradient(115deg, #F0F9FF 0%, #D8F3FF 42%, #E0E7FF 78%, #F0FDFA 100%)',
    rimGradient: 'linear-gradient(95deg, #0284C7 0%, #38BDF8 35%, #2DD4BF 65%, #818CF8 100%)',
    innerBorder: 'rgba(14, 165, 233, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.54) 0%, rgba(45, 212, 191, 0.34) 58%, transparent 80%)',
    shadow: '0 10px 26px -10px rgba(2, 132, 199, 0.44), 0 0 20px -4px rgba(56, 189, 248, 0.55), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    textGradient: 'linear-gradient(92deg, #0C4A6E 0%, #0284C7 42%, #4338CA 74%, #0F766E 100%)',
    textGlow: 'drop-shadow(0 1px 6px rgba(56, 189, 248, 0.34))',
    sheenColor: 'rgba(255, 255, 255, 0.88)',
    sparkColorA: '#38BDF8',
    sparkColorB: '#2DD4BF',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'bevel',
  },
  'royal-laurel': {
    plateBg: 'linear-gradient(115deg, #FFFDF2 0%, #FEF3C7 48%, #D1FAE5 96%)',
    rimGradient: 'linear-gradient(95deg, #B45309 0%, #FACC15 38%, #10B981 74%, #D97706 100%)',
    innerBorder: 'rgba(180, 83, 9, 0.34)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.46) 0%, rgba(16, 185, 129, 0.32) 60%, transparent 80%)',
    shadow: '0 10px 26px -10px rgba(180, 83, 9, 0.4), 0 0 18px -5px rgba(16, 185, 129, 0.35), inset 0 1.5px 0 rgba(255,255,255,0.94)',
    textGradient: 'linear-gradient(92deg, #78350F 0%, #B45309 42%, #047857 76%, #92400E 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.8))',
    sheenColor: 'rgba(255, 255, 255, 0.76)',
    sparkColorA: '#FACC15',
    sparkColorB: '#10B981',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'crest',
  },
  'cyber-prism': {
    plateBg: 'linear-gradient(115deg, #070E20 0%, #101F42 52%, #23144A 100%)',
    rimGradient: 'linear-gradient(95deg, #06B6D4 0%, #38BDF8 32%, #EC4899 68%, #8B5CF6 100%)',
    innerBorder: 'rgba(34, 211, 238, 0.45)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.56) 0%, rgba(236, 72, 153, 0.38) 60%, transparent 82%)',
    shadow: '0 12px 28px -10px rgba(6, 182, 212, 0.6), 0 0 20px -4px rgba(236, 72, 153, 0.45), inset 0 1px 0 rgba(103,232,249,0.4)',
    textGradient: 'linear-gradient(92deg, #ECFEFF 0%, #67E8F9 36%, #F9A8D4 70%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.72))',
    sheenColor: 'rgba(34, 211, 238, 0.4)',
    sparkColorA: '#22D3EE',
    sparkColorB: '#F472B6',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
  },
  'amethyst-geode': {
    plateBg: 'linear-gradient(115deg, #1E0B3B 0%, #3F1678 52%, #6B21A8 100%)',
    rimGradient: 'linear-gradient(95deg, #A855F7 0%, #F0ABFC 40%, #7C3AED 72%, #E879F9 100%)',
    innerBorder: 'rgba(240, 171, 252, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(192, 132, 252, 0.56) 0%, rgba(126, 34, 206, 0.42) 60%, transparent 82%)',
    shadow: '0 12px 28px -10px rgba(88, 28, 135, 0.8), 0 0 22px -4px rgba(217, 70, 239, 0.5), inset 0 1px 0 rgba(245,208,254,0.38)',
    textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #F5D0FE 42%, #C084FC 72%, #FAF5FF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(217, 70, 239, 0.65))',
    sheenColor: 'rgba(245, 208, 254, 0.38)',
    sparkColorA: '#F0ABFC',
    sparkColorB: '#C084FC',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
  },
};

export function renderKristalNameArt({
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
case 'crystal-crown':
      return (
        <>
          {/* Royal golden jeweled crown perched majestically on top */}
          <svg width="36" height="22" viewBox="0 0 36 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M4 19L6.5 6.5L13 12L18 3L23 12L29.5 6.5L32 19H4Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="18" cy="13.5" r="2.2" fill="#5227CC" stroke="#FFFFFF" strokeWidth="0.9" />
            <circle cx="10.5" cy="15" r="1.4" fill="#38BDF8" />
            <circle cx="25.5" cy="15" r="1.4" fill="#38BDF8" />
          </svg>
          {/* Twin faceted crystal finials */}
          <svg width="16" height="30" viewBox="0 0 16 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
            <path d="M8 2L14 15L8 28L2 15L8 2Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.4" />
            <path d="M8 7L11 15L8 23L5 15L8 7Z" fill="#7C3AED" />
          </svg>
          <svg width="16" height="30" viewBox="0 0 16 30" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
            <path d="M8 2L14 15L8 28L2 15L8 2Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.4" />
            <path d="M8 7L11 15L8 23L5 15L8 7Z" fill="#7C3AED" />
          </svg>
        </>
      );

    case 'frost-aurora':
      return (
        <>
          {/* Glacial crystalline shards framing left & right */}
          <svg width="24" height="42" viewBox="0 0 24 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M18 4L8 12L14 17L2 21L14 25L8 30L18 38L20 21L18 4Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M16 11L9 21L16 31" stroke="#38BDF8" strokeWidth="1.2" />
          </svg>
          <svg width="24" height="42" viewBox="0 0 24 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M18 4L8 12L14 17L2 21L14 25L8 30L18 38L20 21L18 4Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M16 11L9 21L16 31" stroke="#38BDF8" strokeWidth="1.2" />
          </svg>
          {/* Floating frost snowflake crest */}
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 right-3 z-30 ${scaleClass} ${spinCls}`}>
            <path d="M10 2V18M2 10H18M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" stroke="#0EA5E9" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="10" cy="10" r="2.2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.1" />
          </svg>
        </>
      );

    case 'royal-laurel':
      return (
        <>
          {/* Symmetrical sweeping golden-emerald champion laurel wreaths */}
          <svg width="28" height="46" viewBox="0 0 28 46" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
            <path d="M22 41C11 36 6 29 6 22C6 15 11 8 22 4" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="9" cy="14" rx="4.5" ry="2.2" transform="rotate(-35 9 14)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
            <ellipse cx="6.5" cy="22" rx="4.8" ry="2.3" transform="rotate(-12 6.5 22)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
            <ellipse cx="9.5" cy="30" rx="4.5" ry="2.2" transform="rotate(24 9.5 30)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
            <ellipse cx="15" cy="37" rx="4.2" ry="2" transform="rotate(42 15 37)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
          </svg>
          <svg width="28" height="46" viewBox="0 0 28 46" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
            <path d="M22 41C11 36 6 29 6 22C6 15 11 8 22 4" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="9" cy="14" rx="4.5" ry="2.2" transform="rotate(-35 9 14)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
            <ellipse cx="6.5" cy="22" rx="4.8" ry="2.3" transform="rotate(-12 6.5 22)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
            <ellipse cx="9.5" cy="30" rx="4.5" ry="2.2" transform="rotate(24 9.5 30)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
            <ellipse cx="15" cy="37" rx="4.2" ry="2" transform="rotate(42 15 37)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
          </svg>
        </>
      );

    case 'cyber-prism':
      return (
        <>
          {/* 4-corner Sci-Fi HUD Holo Brackets */}
          <svg width="20" height="42" viewBox="0 0 20 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
            <path d="M16 2H5L2 6V36L5 40H16" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="square" />
            <rect x="6" y="17" width="3" height="8" fill="#EC4899" />
          </svg>
          <svg width="20" height="42" viewBox="0 0 20 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
            <path d="M16 2H5L2 6V36L5 40H16" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="square" />
            <rect x="6" y="17" width="3" height="8" fill="#EC4899" />
          </svg>
        </>
      );

    case 'amethyst-geode':
      return (
        <>
          {/* Jagged protruding amethyst crystal clusters on left & right */}
          <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 z-30 ${scaleClass}`}>
            <path d="M18 6L6 13L12 22L4 27L16 39L22 22L18 6Z" fill="#C084FC" stroke="#F5D0FE" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M16 11L9 22L16 33" stroke="#581C87" strokeWidth="1.2" />
            <path d="M11 2L17 9L13 13L8 9L11 2Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="0.9" />
          </svg>
          <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass}`}>
            <path d="M18 6L6 13L12 22L4 27L16 39L22 22L18 6Z" fill="#C084FC" stroke="#F5D0FE" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M16 11L9 22L16 33" stroke="#581C87" strokeWidth="1.2" />
            <path d="M11 2L17 9L13 13L8 9L11 2Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="0.9" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
