import type { ReactNode } from 'react';
import type { BubbleArtProps, BubbleThemeSpec } from './shared';

export const KREATIF_BUBBLE_SPECS: Record<string, BubbleThemeSpec> = {
'neko-crystal': {
    surfaceBg:
      'radial-gradient(circle at 14% 12%, rgba(244,114,182,0.28) 0%, transparent 48%), radial-gradient(circle at 88% 88%, rgba(167,139,250,0.28) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #FDF2F8 48%, #F3E8FF 100%)',
    rimGradient: 'linear-gradient(125deg, #8B5CF6 0%, #F472B6 44%, #38BDF8 78%, #C084FC 100%)',
    innerBorder: 'rgba(236, 72, 153, 0.32)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(244,114,182,0.5) 0%, rgba(139,92,246,0.38) 58%, transparent 80%)',
    text: '#2E1065',
    metaText: '#9333EA',
    shadow: '0 18px 38px -18px rgba(147,51,234,0.48), 0 0 24px -6px rgba(244,114,182,0.54), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.84)',
    sparkA: '#F472B6',
    sparkB: '#A78BFA',
  },
  'angelic-wings': {
    surfaceBg:
      'radial-gradient(circle at 50% 0%, rgba(255,212,38,0.28) 0%, transparent 46%), radial-gradient(circle at 12% 88%, rgba(147,197,253,0.34) 0%, transparent 50%), linear-gradient(145deg, #FFFFFF 0%, #EFF6FF 52%, #FFFBEB 100%)',
    rimGradient: 'linear-gradient(125deg, #60A5FA 0%, #FFD426 44%, #A78BFA 78%, #93C5FD 100%)',
    innerBorder: 'rgba(245, 158, 11, 0.32)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(147,197,253,0.6) 0%, rgba(255,212,38,0.44) 58%, transparent 82%)',
    text: '#1E293B',
    metaText: '#2563EB',
    shadow: '0 18px 40px -18px rgba(59,130,246,0.48), 0 0 26px -5px rgba(255,212,38,0.54), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.92)',
    sparkA: '#FFD426',
    sparkB: '#60A5FA',
  },
  'starlight-cloud': {
    surfaceBg:
      'radial-gradient(circle at 86% 12%, rgba(255,212,38,0.28) 0%, transparent 46%), radial-gradient(circle at 12% 88%, rgba(125,211,252,0.34) 0%, transparent 50%), linear-gradient(145deg, #FFFFFF 0%, #EBF8FF 52%, #EEF2FF 100%)',
    rimGradient: 'linear-gradient(125deg, #38BDF8 0%, #818CF8 46%, #FFD426 80%, #7DD3FC 100%)',
    innerBorder: 'rgba(96, 165, 250, 0.34)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(125,211,252,0.58) 0%, rgba(165,180,252,0.42) 58%, transparent 82%)',
    text: '#1E293B',
    metaText: '#2563EB',
    shadow: '0 18px 38px -18px rgba(37,99,235,0.44), 0 0 24px -5px rgba(125,211,252,0.58), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.88)',
    sparkA: '#FFD426',
    sparkB: '#38BDF8',
  },
  'arcane-horns': {
    surfaceBg:
      'radial-gradient(circle at 14% 12%, rgba(244,63,94,0.3) 0%, transparent 48%), radial-gradient(circle at 88% 88%, rgba(147,51,234,0.3) 0%, transparent 48%), linear-gradient(145deg, #1E0715 0%, #4E061F 54%, #3B0764 100%)',
    rimGradient: 'linear-gradient(125deg, #F43F5E 0%, #FB7185 36%, #A855F7 70%, #E11D48 100%)',
    innerBorder: 'rgba(251, 113, 133, 0.4)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(244,63,94,0.58) 0%, rgba(124,58,237,0.44) 58%, transparent 82%)',
    text: '#FFF1F2',
    metaText: '#FDA4AF',
    shadow: '0 20px 44px -18px rgba(136,19,55,0.9), 0 0 26px -5px rgba(244,63,94,0.58), inset 0 1px 0 rgba(253,164,175,0.36)',
    dark: true,
    sheenColor: 'rgba(251, 113, 133, 0.34)',
    sparkA: '#FB7185',
    sparkB: '#C084FC',
  },
  'pixel-arcade': {
    surfaceBg:
      'radial-gradient(circle at 14% 14%, rgba(236,72,153,0.24) 0%, transparent 46%), radial-gradient(circle at 88% 88%, rgba(6,182,212,0.24) 0%, transparent 46%), linear-gradient(145deg, #0D0A22 0%, #1F1349 54%, #122346 100%)',
    rimGradient: 'linear-gradient(90deg, #EC4899 0%, #FACC15 33%, #06B6D4 66%, #10B981 100%)',
    innerBorder: 'rgba(6, 182, 212, 0.48)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(236,72,153,0.52) 0%, rgba(6,182,212,0.46) 58%, transparent 82%)',
    text: '#F8FAFC',
    metaText: '#67E8F9',
    shadow: '4px 4px 0px #EC4899, 8px 8px 0px rgba(6,182,212,0.38), 0 18px 38px -16px rgba(13,10,34,0.9)',
    dark: true,
    sheenColor: 'rgba(103, 232, 249, 0.3)',
    sparkA: '#FACC15',
    sparkB: '#06B6D4',
    pixel: true,
  },
};

export function renderKreatifBubbleArt({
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
case 'neko-crystal':
      return (
        <>
          {/* Sculpted translucent crystal cat ears perched atop */}
          <svg width="28" height="23" viewBox="0 0 28 23" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 left-4 z-20 ${wingCls}`}>
            <path d="M2 21L6.5 2L24 19L2 21Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M6.8 17.5L9 7.5L18.5 17L6.8 17.5Z" fill="#F472B6" />
          </svg>
          <svg width="28" height="23" viewBox="0 0 28 23" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 right-4 -scale-x-100 z-20 ${wingCls}`}>
            <path d="M2 21L6.5 2L24 19L2 21Z" fill="#FCE7F3" stroke="#9333EA" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M6.8 17.5L9 7.5L18.5 17L6.8 17.5Z" fill="#F472B6" />
          </svg>
          {/* Dangling golden bell & ribbon bottom-right */}
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -right-2 z-20">
            <path d="M6 7L12 10L18 7L16 12L12 10L8 12L6 7Z" fill="#F472B6" stroke="#9333EA" strokeWidth="1" />
            <circle cx="12" cy="14" r="5" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
            <path d="M9.5 15.5H14.5" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </>
      );

    case 'angelic-wings':
      return (
        <>
          {/* Grand feathered angel wings unfurling from BOTH sides of the bubble */}
          <svg width="40" height="48" viewBox="0 0 40 48" fill="none" aria-hidden="true" className={`pointer-events-none absolute -left-6 top-1/2 -translate-y-1/2 z-20 ${wingCls}`}>
            <path d="M36 36C20 37 8 28 2 10C12 11 20 15 27 22C21 20 14 20 8 20C15 27 23 30 34 31" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M32 40C21 41 13 37 8 30C16 31 24 34 32 36" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          <svg width="40" height="48" viewBox="0 0 40 48" fill="none" aria-hidden="true" className={`pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 -scale-x-100 z-20 ${wingCls}`}>
            <path d="M36 36C20 37 8 28 2 10C12 11 20 15 27 22C21 20 14 20 8 20C15 27 23 30 34 31" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M32 40C21 41 13 37 8 30C16 31 24 34 32 36" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          {/* Floating golden halo above center */}
          <svg width="48" height="15" viewBox="0 0 48 15" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 ${wingCls}`}>
            <ellipse cx="24" cy="7.5" rx="19" ry="4.5" stroke="#F59E0B" strokeWidth="2.2" />
            <ellipse cx="24" cy="7.5" rx="19" ry="4.5" stroke="#FEF08A" strokeWidth="1" />
          </svg>
        </>
      );

    case 'starlight-cloud':
      return (
        <>
          {/* Billowing luminous cloud + twinkling star top-right */}
          <svg width="56" height="32" viewBox="0 0 56 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 right-2 z-20 ${wingCls}`}>
            <path d="M9 26H46C50.5 26 54 22.8 54 18.8C54 15.2 51.2 12.4 47.5 12.2C46.5 6.8 41.8 2.8 36 2.8C31.2 2.8 27 5.5 25.2 9.5C23.8 8.6 22 8.1 20 8.1C15 8.1 11 11.9 10.8 16.8C6.8 17.3 3.8 20.2 3.8 23.4C3.8 25 5.8 26 9 26Z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.7" />
            <path d="M35 9L36.3 13.2L40.5 14.5L36.3 15.8L35 20L33.7 15.8L29.5 14.5L33.7 13.2L35 9Z" fill="#FFD426" />
          </svg>
          {/* Soft counter cloud puff bottom-left */}
          <svg width="38" height="24" viewBox="0 0 38 24" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-3 z-20 ${wingCls}`}>
            <path d="M6 20H31C34 20 36 18 36 15.5C36 13.2 34.2 11.4 31.8 11.2C31 7.5 27.8 5 24 5C20.5 5 17.8 6.8 16.5 9.6C15.5 9 14.2 8.7 12.8 8.7C9.4 8.7 6.8 11.2 6.6 14.4C4 14.8 2 16.6 2 18.4C2 19.4 3.5 20 6 20Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
          </svg>
        </>
      );

    case 'arcane-horns':
      return (
        <>
          {/* Bold curved crimson devil horns atop left & right */}
          <svg width="28" height="26" viewBox="0 0 28 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 left-4 z-20 ${wingCls}`}>
            <path d="M20 24C12 20 5 13 6 2C12 8 17 12 22 18.5L20 24Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          <svg width="28" height="26" viewBox="0 0 28 26" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 right-4 -scale-x-100 z-20 ${wingCls}`}>
            <path d="M20 24C12 20 5 13 6 2C12 8 17 12 22 18.5L20 24Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          {/* Pointed imp tail flourish bottom-right */}
          <svg width="30" height="24" viewBox="0 0 30 24" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-3.5 z-20">
            <path d="M3 13C10 19 18 17 22 9" stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M20 3L28 7L20 14L22 8.5L20 3Z" fill="#F43F5E" stroke="#FDA4AF" strokeWidth="1.1" />
          </svg>
        </>
      );

    case 'pixel-arcade':
      return (
        <>
          {/* 8-Bit pixel star top-right */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3.5 z-20 ${wingCls}`}>
            <rect x="11" y="2" width="6" height="6" fill="#FACC15" />
            <rect x="11" y="20" width="6" height="6" fill="#06B6D4" />
            <rect x="2" y="11" width="6" height="6" fill="#EC4899" />
            <rect x="20" y="11" width="6" height="6" fill="#10B981" />
            <rect x="8" y="8" width="12" height="12" fill="#8B5CF6" />
            <rect x="11" y="11" width="6" height="6" fill="#FFFFFF" />
          </svg>
          {/* 8-Bit pixel heart bottom-left */}
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true" className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 ${wingCls}`}>
            <rect x="4" y="3" width="6" height="5" fill="#EC4899" />
            <rect x="14" y="3" width="6" height="5" fill="#EC4899" />
            <rect x="2" y="7" width="20" height="5" fill="#F472B6" />
            <rect x="5" y="12" width="14" height="4" fill="#EC4899" />
            <rect x="9" y="16" width="6" height="4" fill="#EC4899" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
