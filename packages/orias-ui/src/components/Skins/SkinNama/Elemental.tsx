import type { ReactNode } from 'react';
import type { NameArtProps, NameplateSpec } from './shared';

export const ELEMENTAL_NAME_SPECS: Record<string, NameplateSpec> = {
'botanical-wreath': {
    plateBg: 'linear-gradient(115deg, #F0FDF4 0%, #DCFCE7 48%, #ECFCCB 100%)',
    rimGradient: 'linear-gradient(95deg, #047857 0%, #10B981 42%, #84CC16 74%, #059669 100%)',
    innerBorder: 'rgba(16, 185, 129, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.46) 0%, rgba(132, 204, 22, 0.34) 60%, transparent 80%)',
    shadow: '0 10px 26px -10px rgba(4, 120, 87, 0.38), 0 0 18px -5px rgba(132, 204, 22, 0.42), inset 0 1.5px 0 rgba(255,255,255,0.95)',
    textGradient: 'linear-gradient(92deg, #064E3B 0%, #047857 44%, #4D7C0F 78%, #065F46 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
    sheenColor: 'rgba(255, 255, 255, 0.78)',
    sparkColorA: '#34D399',
    sparkColorB: '#FACC15',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
  'sakura-bloom': {
    plateBg: 'linear-gradient(115deg, #FFF5F9 0%, #FCE7F3 48%, #F3E8FF 100%)',
    rimGradient: 'linear-gradient(95deg, #DB2777 0%, #F472B6 38%, #FBCFE8 68%, #A855F7 100%)',
    innerBorder: 'rgba(236, 72, 153, 0.34)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(244, 114, 182, 0.5) 0%, rgba(192, 132, 252, 0.32) 60%, transparent 80%)',
    shadow: '0 10px 26px -10px rgba(219, 39, 119, 0.4), 0 0 20px -5px rgba(244, 114, 182, 0.5), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    textGradient: 'linear-gradient(92deg, #831843 0%, #DB2777 45%, #9333EA 82%, #BE185D 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
    sheenColor: 'rgba(255, 255, 255, 0.84)',
    sparkColorA: '#F472B6',
    sparkColorB: '#FFD426',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
  'inferno-blaze': {
    plateBg: 'linear-gradient(115deg, #210705 0%, #5C130A 48%, #8A2B0E 100%)',
    rimGradient: 'linear-gradient(95deg, #EF4444 0%, #F97316 36%, #FDE047 68%, #DC2626 100%)',
    innerBorder: 'rgba(251, 146, 60, 0.48)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.64) 0%, rgba(220, 38, 38, 0.44) 60%, transparent 82%)',
    shadow: '0 12px 30px -10px rgba(185, 28, 28, 0.85), 0 0 24px -4px rgba(249, 115, 22, 0.65), inset 0 1px 0 rgba(254,240,138,0.4)',
    textGradient: 'linear-gradient(92deg, #FFF7ED 0%, #FDE047 40%, #FB923C 72%, #FEF08A 100%)',
    textGlow: 'drop-shadow(0 0 12px rgba(249, 115, 22, 0.85))',
    sheenColor: 'rgba(254, 240, 138, 0.38)',
    sparkColorA: '#FDE047',
    sparkColorB: '#F97316',
    animClass: 'orias-name-ignis',
    dark: true,
    shape: 'bevel',
  },
  'abyssal-tide': {
    plateBg: 'linear-gradient(115deg, #062244 0%, #0B4B7A 48%, #0E7490 100%)',
    rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #67E8F9 40%, #2DD4BF 72%, #60A5FA 100%)',
    innerBorder: 'rgba(125, 211, 252, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(14, 165, 233, 0.56) 0%, rgba(45, 212, 191, 0.36) 60%, transparent 82%)',
    shadow: '0 12px 28px -10px rgba(8, 47, 73, 0.8), 0 0 20px -4px rgba(56, 189, 248, 0.55), inset 0 1px 0 rgba(186,230,253,0.42)',
    textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #BAE6FD 40%, #99F6E4 74%, #E0F2FE 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(56, 189, 248, 0.65))',
    sheenColor: 'rgba(186, 230, 253, 0.42)',
    sparkColorA: '#7DD3FC',
    sparkColorB: '#5EEAD4',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'thunder-volt': {
    plateBg: 'linear-gradient(115deg, #091230 0%, #16255C 50%, #1F1B52 100%)',
    rimGradient: 'linear-gradient(95deg, #FACC15 0%, #38BDF8 42%, #FEF08A 70%, #6366F1 100%)',
    innerBorder: 'rgba(250, 204, 21, 0.48)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(250, 204, 21, 0.52) 0%, rgba(56, 189, 248, 0.44) 60%, transparent 82%)',
    shadow: '0 12px 30px -10px rgba(23, 37, 84, 0.88), 0 0 22px -4px rgba(250, 204, 21, 0.6), inset 0 1px 0 rgba(254,240,138,0.4)',
    textGradient: 'linear-gradient(92deg, #FFFFFF 0%, #FEF08A 38%, #7DD3FC 72%, #FACC15 100%)',
    textGlow: 'drop-shadow(0 0 12px rgba(56, 189, 248, 0.8))',
    sheenColor: 'rgba(250, 204, 21, 0.42)',
    sparkColorA: '#FACC15',
    sparkColorB: '#38BDF8',
    animClass: 'orias-name-volt',
    dark: true,
    shape: 'bevel',
  },
  'zephyr-gale': {
    plateBg: 'linear-gradient(115deg, #F0FDFA 0%, #CCFBF1 52%, #E0F2FE 100%)',
    rimGradient: 'linear-gradient(95deg, #0D9488 0%, #2DD4BF 45%, #38BDF8 78%, #99F6E4 100%)',
    innerBorder: 'rgba(13, 148, 136, 0.32)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(45, 212, 191, 0.48) 0%, rgba(56, 189, 248, 0.32) 58%, transparent 82%)',
    shadow: '0 10px 26px -10px rgba(15, 118, 110, 0.4), 0 0 20px -4px rgba(45, 212, 191, 0.52), inset 0 1.5px 0 rgba(255,255,255,0.92)',
    textGradient: 'linear-gradient(92deg, #115E59 0%, #0D9488 46%, #0284C7 80%, #134E4A 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.8))',
    sheenColor: 'rgba(255, 255, 255, 0.8)',
    sparkColorA: '#2DD4BF',
    sparkColorB: '#38BDF8',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
  'terra-monolith': {
    plateBg: 'linear-gradient(115deg, #291D12 0%, #5C3A1B 52%, #064E3B 100%)',
    rimGradient: 'linear-gradient(95deg, #D97706 0%, #FBBF24 38%, #10B981 74%, #92400E 100%)',
    innerBorder: 'rgba(251, 191, 36, 0.4)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(217, 119, 6, 0.48) 0%, rgba(16, 185, 129, 0.36) 58%, transparent 82%)',
    shadow: '0 12px 28px -10px rgba(41, 29, 18, 0.88), 0 0 20px -4px rgba(16, 185, 129, 0.48), inset 0 1px 0 rgba(254,243,199,0.36)',
    textGradient: 'linear-gradient(92deg, #FEF3C7 0%, #FBBF24 44%, #6EE7B7 78%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.5))',
    sheenColor: 'rgba(254, 243, 199, 0.34)',
    sparkColorA: '#FBBF24',
    sparkColorB: '#34D399',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
  },
  'magma-core': {
    plateBg: 'linear-gradient(115deg, #14090A 0%, #450A0A 50%, #7C2D12 100%)',
    rimGradient: 'linear-gradient(95deg, #DC2626 0%, #F97316 42%, #FEF08A 72%, #9A3412 100%)',
    innerBorder: 'rgba(249, 115, 22, 0.48)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.58) 0%, rgba(220, 38, 38, 0.42) 60%, transparent 82%)',
    shadow: '0 12px 30px -8px rgba(28, 25, 23, 0.94), 0 0 24px -4px rgba(249, 115, 22, 0.62), inset 0 1px 0 rgba(254,240,138,0.4)',
    textGradient: 'linear-gradient(92deg, #FEF9C3 0%, #FACC15 38%, #FB923C 72%, #FCA5A5 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.7))',
    sheenColor: 'rgba(254, 240, 138, 0.38)',
    sparkColorA: '#FEF08A',
    sparkColorB: '#F97316',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'bevel',
  },
  'venom-acid': {
    plateBg: 'linear-gradient(115deg, #0A140E 0%, #1A2E05 52%, #3B0764 100%)',
    rimGradient: 'linear-gradient(95deg, #84CC16 0%, #BEF264 40%, #A855F7 74%, #22C55E 100%)',
    innerBorder: 'rgba(163, 230, 53, 0.46)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(132, 204, 22, 0.56) 0%, rgba(168, 85, 247, 0.4) 60%, transparent 82%)',
    shadow: '0 12px 28px -8px rgba(20, 83, 45, 0.9), 0 0 22px -4px rgba(163, 230, 53, 0.58), inset 0 1px 0 rgba(217,249,157,0.4)',
    textGradient: 'linear-gradient(92deg, #ECFCCB 0%, #A3E635 44%, #D8B4FE 78%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(163, 230, 53, 0.66))',
    sheenColor: 'rgba(190, 242, 100, 0.38)',
    sparkColorA: '#A3E635',
    sparkColorB: '#C084FC',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pill',
  },
  'blizzard-snow': {
    plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #F0F9FF 48%, #E0F2FE 100%)',
    rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #FFFFFF 42%, #94A3B8 74%, #7DD3FC 100%)',
    innerBorder: 'rgba(56, 189, 248, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(186, 230, 253, 0.68) 0%, rgba(56, 189, 248, 0.32) 58%, transparent 82%)',
    shadow: '0 10px 26px -10px rgba(30, 58, 95, 0.36), 0 0 22px -4px rgba(125, 211, 252, 0.58), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    textGradient: 'linear-gradient(92deg, #0F172A 0%, #0369A1 48%, #334155 80%, #0284C7 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.9))',
    sheenColor: 'rgba(255, 255, 255, 0.88)',
    sparkColorA: '#38BDF8',
    sparkColorB: '#94A3B8',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
};

export function renderElementalNameArt({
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
case 'botanical-wreath':
      return (
        <>
          {/* Curling emerald leaves & blossoms embracing left & right */}
          <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 39C12 36 6 28 7 18C8 10 14 5 22 4" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M13 12C6 11 3 7 4 3C9 4 13 7 13 12Z" fill="#34D399" stroke="#065F46" strokeWidth="1.1" />
            <path d="M10 24C3 24 1 19 3 15C8 17 11 20 10 24Z" fill="#84CC16" stroke="#065F46" strokeWidth="1.1" />
            <path d="M14 35C7 36 5 32 7 28C11 29 14 32 14 35Z" fill="#6EE7B7" stroke="#065F46" strokeWidth="1.1" />
            <circle cx="15" cy="8" r="2.2" fill="#FACC15" />
          </svg>
          <svg width="28" height="44" viewBox="0 0 28 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 39C12 36 6 28 7 18C8 10 14 5 22 4" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M13 12C6 11 3 7 4 3C9 4 13 7 13 12Z" fill="#34D399" stroke="#065F46" strokeWidth="1.1" />
            <path d="M10 24C3 24 1 19 3 15C8 17 11 20 10 24Z" fill="#84CC16" stroke="#065F46" strokeWidth="1.1" />
            <path d="M14 35C7 36 5 32 7 28C11 29 14 32 14 35Z" fill="#6EE7B7" stroke="#065F46" strokeWidth="1.1" />
            <circle cx="15" cy="8" r="2.2" fill="#FACC15" />
          </svg>
        </>
      );

    case 'sakura-bloom':
      return (
        <>
          {/* Blooming sakura clusters on opposing corners */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 -left-2.5 z-30 ${scaleClass} ${floatCls}`}>
            <circle cx="14" cy="7.5" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
            <circle cx="20" cy="12" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="17.8" cy="19" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
            <circle cx="10.2" cy="19" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="8" cy="12" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
            <circle cx="14" cy="14" r="2.6" fill="#FFD426" />
          </svg>
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2 -right-2 z-30 ${scaleClass} ${floatCls}`}>
            <circle cx="14" cy="7.5" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="20" cy="12" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
            <circle cx="17.8" cy="19" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="10.2" cy="19" r="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1" />
            <circle cx="8" cy="12" r="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
            <circle cx="14" cy="14" r="2.4" fill="#FFD426" />
          </svg>
        </>
      );

    case 'inferno-blaze':
      return (
        <>
          {/* Blazing flame tongues wrapping both left & right flanks */}
          <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${flameCls}`}>
            <path d="M21 40C10 38 4 31 5 21C6 14 11 10 13 3C15 10 19 13 21 20C17 20 15 24 16 28C18 32 21 35 21 40Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M16 34C11 32 9 27 11 21C13 24 16 27 16 34Z" fill="#FEF08A" />
          </svg>
          <svg width="26" height="44" viewBox="0 0 26 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${flameCls}`}>
            <path d="M21 40C10 38 4 31 5 21C6 14 11 10 13 3C15 10 19 13 21 20C17 20 15 24 16 28C18 32 21 35 21 40Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M16 34C11 32 9 27 11 21C13 24 16 27 16 34Z" fill="#FEF08A" />
          </svg>
        </>
      );

    case 'abyssal-tide':
      return (
        <>
          {/* Sculpted curling ocean wave crests framing left & right */}
          <svg width="28" height="42" viewBox="0 0 28 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 36C11 36 4 29 5 19C6 11 12 6 19 8C14 11 12 16 14 21C16 26 20 29 24 29" fill="#38BDF8" fillOpacity="0.35" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="10" cy="11" r="2.2" fill="#E0F2FE" />
            <circle cx="6" cy="24" r="1.6" fill="#5EEAD4" />
          </svg>
          <svg width="28" height="42" viewBox="0 0 28 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M22 36C11 36 4 29 5 19C6 11 12 6 19 8C14 11 12 16 14 21C16 26 20 29 24 29" fill="#38BDF8" fillOpacity="0.35" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="10" cy="11" r="2.2" fill="#E0F2FE" />
            <circle cx="6" cy="24" r="1.6" fill="#5EEAD4" />
          </svg>
        </>
      );

    case 'thunder-volt':
      return (
        <>
          {/* Crackling twin lightning bolts framing left & right */}
          <svg width="26" height="42" viewBox="0 0 26 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${voltCls}`}>
            <path d="M17 2L4 21H13L9 40L22 19H13L17 2Z" fill="#FACC15" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <svg width="26" height="42" viewBox="0 0 26 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${voltCls}`}>
            <path d="M17 2L4 21H13L9 40L22 19H13L17 2Z" fill="#FACC15" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </>
      );
    case 'zephyr-gale':
      return (
        <>
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M2 10 C8 4, 16 4, 22 10 C18 13, 14 11, 13 8" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 15 C10 12, 16 14, 21 16" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -top-2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M4 14 Q14 12 15 3 Q7 4 4 14 Z" fill="#5EEAD4" stroke="#0F766E" strokeWidth="1.2" />
          </svg>
        </>
      );
    case 'terra-monolith':
      return (
        <>
          <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <polygon points="9,2 16,12 9,22 2,12" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.3" />
          </svg>
          <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <polygon points="9,2 16,12 9,22 2,12" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.3" />
          </svg>
        </>
      );
    case 'magma-core':
      return (
        <>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -bottom-2 z-30 ${scaleClass} ${flameCls}`}>
            <polygon points="12,2 21,18 3,18" fill="#1C1917" stroke="#F97316" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M12 6 L15 16 L9 16 Z" fill="#FEF08A" />
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -top-2 z-30 ${scaleClass} ${flameCls}`}>
            <polygon points="12,2 21,18 3,18" fill="#DC2626" stroke="#FEF08A" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
        </>
      );
    case 'venom-acid':
      return (
        <>
          <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <circle cx="9" cy="12" r="6" fill="#A3E635" stroke="#14532D" strokeWidth="1.3" />
            <circle cx="13" cy="5" r="2.5" fill="#C084FC" />
          </svg>
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2 -bottom-2 z-30 ${scaleClass}`}>
            <path d="M8 2 C11 7 13 10 13 13 A5 5 0 0 1 3 13 C3 10 5 7 8 2 Z" fill="#84CC16" stroke="#14532D" strokeWidth="1.1" />
          </svg>
        </>
      );
    case 'blizzard-snow':
      return (
        <>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3 -top-2 z-30 ${scaleClass} ${spinCls}`}>
            <line x1="3" y1="11" x2="19" y2="11" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="11" y1="3" x2="11" y2="19" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="5.5" y1="5.5" x2="16.5" y2="16.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16.5" y1="5.5" x2="5.5" y2="16.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-2.5 -bottom-2 z-30 ${scaleClass} ${spinCls}`}>
            <line x1="3" y1="11" x2="19" y2="11" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <line x1="11" y1="3" x2="11" y2="19" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
