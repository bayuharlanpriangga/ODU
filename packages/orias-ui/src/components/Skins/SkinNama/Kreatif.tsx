import type { ReactNode } from 'react';
import type { NameArtProps, NameplateSpec } from './shared';

export const KREATIF_NAME_SPECS: Record<string, NameplateSpec> = {
'neko-crystal': {
    plateBg: 'linear-gradient(115deg, #FFF5FB 0%, #FCE7F3 45%, #F3E8FF 84%, #EFF6FF 100%)',
    rimGradient: 'linear-gradient(95deg, #8B5CF6 0%, #F472B6 44%, #38BDF8 78%, #C084FC 100%)',
    innerBorder: 'rgba(236, 72, 153, 0.34)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(244, 114, 182, 0.5) 0%, rgba(139, 92, 246, 0.36) 60%, transparent 80%)',
    shadow: '0 10px 26px -10px rgba(147, 51, 234, 0.4), 0 0 20px -5px rgba(244, 114, 182, 0.52), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    textGradient: 'linear-gradient(92deg, #581C87 0%, #DB2777 48%, #2563EB 84%, #7C3AED 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.85))',
    sheenColor: 'rgba(255, 255, 255, 0.84)',
    sparkColorA: '#F472B6',
    sparkColorB: '#A78BFA',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
  'angelic-wings': {
    plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #EFF6FF 46%, #FFFBEB 85%, #F5F3FF 100%)',
    rimGradient: 'linear-gradient(95deg, #60A5FA 0%, #FFD426 44%, #A78BFA 78%, #93C5FD 100%)',
    innerBorder: 'rgba(245, 158, 11, 0.34)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(147, 197, 253, 0.58) 0%, rgba(255, 212, 38, 0.42) 60%, transparent 82%)',
    shadow: '0 10px 28px -10px rgba(59, 130, 246, 0.42), 0 0 22px -4px rgba(255, 212, 38, 0.52), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    textGradient: 'linear-gradient(92deg, #1E3A8A 0%, #4F46E5 42%, #B45309 76%, #2563EB 100%)',
    textGlow: 'drop-shadow(0 1px 6px rgba(147, 197, 253, 0.45))',
    sheenColor: 'rgba(255, 255, 255, 0.9)',
    sparkColorA: '#FFD426',
    sparkColorB: '#60A5FA',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'crest',
  },
  'starlight-cloud': {
    plateBg: 'linear-gradient(115deg, #FFFFFF 0%, #E0F2FE 48%, #EEF2FF 86%, #FEFCE8 100%)',
    rimGradient: 'linear-gradient(95deg, #38BDF8 0%, #818CF8 46%, #FFD426 80%, #7DD3FC 100%)',
    innerBorder: 'rgba(96, 165, 250, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(125, 211, 252, 0.56) 0%, rgba(165, 180, 252, 0.4) 60%, transparent 82%)',
    shadow: '0 10px 26px -10px rgba(37, 99, 235, 0.36), 0 0 20px -4px rgba(125, 211, 252, 0.58), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    textGradient: 'linear-gradient(92deg, #1E3A8A 0%, #2563EB 44%, #4F46E5 78%, #0284C7 100%)',
    textGlow: 'drop-shadow(0 1px 0 rgba(255, 255, 255, 0.9))',
    sheenColor: 'rgba(255, 255, 255, 0.88)',
    sparkColorA: '#FFD426',
    sparkColorB: '#38BDF8',
    animClass: 'orias-name-flow',
    dark: false,
    shape: 'pill',
  },
  'arcane-horns': {
    plateBg: 'linear-gradient(115deg, #200716 0%, #520722 48%, #3B0764 100%)',
    rimGradient: 'linear-gradient(95deg, #F43F5E 0%, #FB7185 36%, #A855F7 70%, #E11D48 100%)',
    innerBorder: 'rgba(251, 113, 133, 0.44)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(244, 63, 94, 0.58) 0%, rgba(124, 58, 237, 0.42) 60%, transparent 82%)',
    shadow: '0 12px 30px -10px rgba(136, 19, 55, 0.85), 0 0 22px -4px rgba(244, 63, 94, 0.58), inset 0 1px 0 rgba(253,164,175,0.38)',
    textGradient: 'linear-gradient(92deg, #FFF1F2 0%, #FDA4AF 42%, #E879F9 74%, #FFFFFF 100%)',
    textGlow: 'drop-shadow(0 0 10px rgba(244, 63, 94, 0.72))',
    sheenColor: 'rgba(251, 113, 133, 0.36)',
    sparkColorA: '#FB7185',
    sparkColorB: '#C084FC',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'crest',
  },
  'pixel-arcade': {
    plateBg: 'linear-gradient(115deg, #0E0A24 0%, #20134D 52%, #112447 100%)',
    rimGradient: 'linear-gradient(90deg, #EC4899 0%, #FACC15 33%, #06B6D4 66%, #10B981 100%)',
    innerBorder: 'rgba(6, 182, 212, 0.5)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(236, 72, 153, 0.52) 0%, rgba(6, 182, 212, 0.44) 60%, transparent 82%)',
    shadow: '3px 3px 0px #EC4899, 6px 6px 0px rgba(6, 182, 212, 0.42), 0 12px 26px -10px rgba(14, 10, 36, 0.85)',
    textGradient: 'linear-gradient(90deg, #FDE047 0%, #67E8F9 36%, #F9A8D4 70%, #6EE7B7 100%)',
    textGlow: 'drop-shadow(2px 2px 0px rgba(14, 10, 36, 0.85))',
    sheenColor: 'rgba(103, 232, 249, 0.32)',
    sparkColorA: '#FACC15',
    sparkColorB: '#06B6D4',
    animClass: 'orias-name-flow',
    dark: true,
    shape: 'pixel',
    mono: true,
  },
};

export function renderKreatifNameArt({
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
case 'neko-crystal':
      return (
        <>
          {/* Twin adorable crystal cat ears perched atop left & right */}
          <svg width="22" height="19" viewBox="0 0 22 19" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3 left-3 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M2 18L5 2L19 15.5L2 18Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M5.5 14.5L7.2 6.8L14 14L5.5 14.5Z" fill="#F472B6" />
          </svg>
          <svg width="22" height="19" viewBox="0 0 22 19" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3 right-3 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M2 18L5 2L19 15.5L2 18Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M5.5 14.5L7.2 6.8L14 14L5.5 14.5Z" fill="#F472B6" />
          </svg>
          {/* Cute jingle bell charm at bottom center */}
          <svg width="16" height="14" viewBox="0 0 16 14" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 z-30 ${scaleClass}`}>
            <circle cx="8" cy="7" r="4.5" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
            <path d="M5.5 8.5H10.5" stroke="#B45309" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </>
      );

    case 'angelic-wings':
      return (
        <>
          {/* Grand sweeping feathered angel wings unfurling from both sides */}
          <svg width="34" height="44" viewBox="0 0 34 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-5 top-1/2 -translate-y-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M30 33C17 34 7 26 2 10C10 11 17 14 23 20C18 18 12 18 7 18C13 24 20 27 29 28" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M27 36C18 37 11 33 7 27C14 28 21 30 27 32" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
          <svg width="34" height="44" viewBox="0 0 34 44" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-5 top-1/2 -translate-y-1/2 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M30 33C17 34 7 26 2 10C10 11 17 14 23 20C18 18 12 18 7 18C13 24 20 27 29 28" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M27 36C18 37 11 33 7 27C14 28 21 30 27 32" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
          {/* Floating golden halo above center */}
          <svg width="38" height="12" viewBox="0 0 38 12" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 ${scaleClass} ${floatCls}`}>
            <ellipse cx="19" cy="6" rx="15" ry="3.6" stroke="#F59E0B" strokeWidth="2" />
            <ellipse cx="19" cy="6" rx="15" ry="3.6" stroke="#FEF08A" strokeWidth="0.9" />
          </svg>
        </>
      );

    case 'starlight-cloud':
      return (
        <>
          {/* Fluffy glowing starlight clouds cradling left & right */}
          <svg width="32" height="26" viewBox="0 0 32 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-3.5 -bottom-2 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M5 22H25C28 22 30 20 30 17.5C30 15.2 28.2 13.4 26 13.2C25.2 9.5 22 7 18 7C14.8 7 12.2 8.8 11 11.4C10 10.8 8.8 10.5 7.5 10.5C4.5 10.5 2 12.8 2 15.8C2 19.2 3.2 22 5 22Z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
          </svg>
          <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-3.5 -top-2.5 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M5 22H27C30 22 32 20 32 17.5C32 15.2 30.2 13.4 28 13.2C27.2 9.5 24 7 20 7C16.8 7 14.2 8.8 13 11.4C12 10.8 10.8 10.5 9.5 10.5C6.5 10.5 4 12.8 4 15.8C4 19.2 3.5 22 5 22Z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
            <path d="M20 10.5L21 13.5L24 14.5L21 15.5L20 18.5L19 15.5L16 14.5L19 13.5L20 10.5Z" fill="#FFD426" />
          </svg>
        </>
      );

    case 'arcane-horns':
      return (
        <>
          {/* Bold twin curved crimson devil horns crowning the nameplate */}
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 left-2.5 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M17 20C10 17 4 11 5 2C10 7 14 10 19 15.5L17 20Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 right-2.5 -scale-x-100 z-30 ${scaleClass} ${floatCls}`}>
            <path d="M17 20C10 17 4 11 5 2C10 7 14 10 19 15.5L17 20Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
          {/* Pointed imp tail flourish on bottom right */}
          <svg width="22" height="18" viewBox="0 0 22 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2 -right-3 z-30 ${scaleClass}`}>
            <path d="M2 10C8 14 13 13 16 7" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" />
            <path d="M15 3L21 6L15 11L16.5 7L15 3Z" fill="#F43F5E" stroke="#FDA4AF" strokeWidth="0.9" />
          </svg>
        </>
      );

    case 'pixel-arcade':
      return (
        <>
          {/* 8-Bit pixel star & heart badges flanking corners */}
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-2.5 -left-2.5 z-30 ${scaleClass} ${floatCls}`}>
            <rect x="8" y="2" width="4" height="4" fill="#FACC15" />
            <rect x="8" y="14" width="4" height="4" fill="#06B6D4" />
            <rect x="2" y="8" width="4" height="4" fill="#EC4899" />
            <rect x="14" y="8" width="4" height="4" fill="#10B981" />
            <rect x="6" y="6" width="8" height="8" fill="#8B5CF6" />
            <rect x="8" y="8" width="4" height="4" fill="#FFFFFF" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2 -right-2 z-30 ${scaleClass} ${floatCls}`}>
            <rect x="3" y="4" width="4" height="4" fill="#EC4899" />
            <rect x="11" y="4" width="4" height="4" fill="#EC4899" />
            <rect x="2" y="7" width="14" height="4" fill="#F472B6" />
            <rect x="4" y="11" width="10" height="3" fill="#EC4899" />
            <rect x="7" y="14" width="4" height="2" fill="#EC4899" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
