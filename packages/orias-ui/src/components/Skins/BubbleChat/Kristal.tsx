import type { ReactNode } from 'react';
import type { BubbleArtProps, BubbleThemeSpec } from './shared';

export const KRISTAL_BUBBLE_SPECS: Record<string, BubbleThemeSpec> = {
'crystal-crown': {
    surfaceBg:
      'radial-gradient(circle at 50% 0%, rgba(250,204,21,0.32) 0%, transparent 46%), radial-gradient(circle at 90% 90%, rgba(124,58,237,0.18) 0%, transparent 46%), linear-gradient(145deg, #FFFFFF 0%, #FAF5FF 48%, #FEF9C3 100%)',
    rimGradient: 'linear-gradient(125deg, #5227CC 0%, #F59E0B 38%, #FDE047 68%, #7C3AED 100%)',
    innerBorder: 'rgba(217, 119, 6, 0.32)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(250,204,21,0.5) 0%, rgba(124,58,237,0.36) 58%, transparent 80%)',
    text: '#1E1433',
    metaText: '#B45309',
    shadow: '0 18px 38px -18px rgba(82,39,204,0.45), 0 0 24px -6px rgba(250,204,21,0.55), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.82)',
    sparkA: '#FFD426',
    sparkB: '#7C3AED',
  },
  'frost-aurora': {
    surfaceBg:
      'radial-gradient(circle at 18% 8%, rgba(45,212,191,0.28) 0%, transparent 48%), radial-gradient(circle at 86% 18%, rgba(56,189,248,0.34) 0%, transparent 48%), linear-gradient(145deg, #FFFFFF 0%, #DFF4FF 48%, #E9E5FF 100%)',
    rimGradient: 'linear-gradient(125deg, #0284C7 0%, #38BDF8 36%, #2DD4BF 66%, #818CF8 100%)',
    innerBorder: 'rgba(14, 165, 233, 0.36)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(56,189,248,0.54) 0%, rgba(45,212,191,0.36) 58%, transparent 80%)',
    text: '#0C2D48',
    metaText: '#0369A1',
    shadow: '0 18px 38px -18px rgba(2,132,199,0.48), 0 0 24px -5px rgba(56,189,248,0.56), inset 0 1.5px 0 rgba(255,255,255,0.98)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.88)',
    sparkA: '#38BDF8',
    sparkB: '#2DD4BF',
  },
  'royal-laurel': {
    surfaceBg:
      'radial-gradient(circle at 12% 12%, rgba(250,204,21,0.28) 0%, transparent 48%), radial-gradient(circle at 90% 88%, rgba(16,185,129,0.24) 0%, transparent 48%), linear-gradient(145deg, #FFFDF4 0%, #FEF3C7 52%, #DCFCE7 100%)',
    rimGradient: 'linear-gradient(125deg, #B45309 0%, #FACC15 38%, #10B981 74%, #D97706 100%)',
    innerBorder: 'rgba(180, 83, 9, 0.3)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(245,158,11,0.46) 0%, rgba(16,185,129,0.34) 58%, transparent 80%)',
    text: '#1C1917',
    metaText: '#92400E',
    shadow: '0 18px 38px -18px rgba(180,83,9,0.44), 0 0 22px -6px rgba(16,185,129,0.4), inset 0 1.5px 0 rgba(255,255,255,0.95)',
    dark: false,
    sheenColor: 'rgba(255, 255, 255, 0.78)',
    sparkA: '#FACC15',
    sparkB: '#10B981',
  },
  'cyber-prism': {
    surfaceBg:
      'radial-gradient(circle at 12% 12%, rgba(6,182,212,0.28) 0%, transparent 46%), radial-gradient(circle at 90% 88%, rgba(236,72,153,0.24) 0%, transparent 46%), linear-gradient(145deg, #070D20 0%, #111F42 54%, #25134B 100%)',
    rimGradient: 'linear-gradient(125deg, #06B6D4 0%, #38BDF8 34%, #EC4899 68%, #8B5CF6 100%)',
    innerBorder: 'rgba(34, 211, 238, 0.42)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(6,182,212,0.56) 0%, rgba(236,72,153,0.4) 58%, transparent 82%)',
    text: '#ECFEFF',
    metaText: '#67E8F9',
    shadow: '0 20px 42px -18px rgba(6,182,212,0.65), 0 0 26px -6px rgba(236,72,153,0.48), inset 0 1px 0 rgba(103,232,249,0.42)',
    dark: true,
    sheenColor: 'rgba(34, 211, 238, 0.36)',
    sparkA: '#22D3EE',
    sparkB: '#F472B6',
  },
  'amethyst-geode': {
    surfaceBg:
      'radial-gradient(circle at 14% 12%, rgba(217,70,239,0.28) 0%, transparent 48%), radial-gradient(circle at 88% 88%, rgba(168,85,247,0.3) 0%, transparent 48%), linear-gradient(145deg, #1E0B3B 0%, #3F1678 54%, #6B21A8 100%)',
    rimGradient: 'linear-gradient(125deg, #A855F7 0%, #F0ABFC 40%, #7C3AED 72%, #E879F9 100%)',
    innerBorder: 'rgba(240, 171, 252, 0.38)',
    auraGradient: 'radial-gradient(ellipse at center, rgba(192,132,252,0.56) 0%, rgba(126,34,206,0.46) 58%, transparent 82%)',
    text: '#FAF5FF',
    metaText: '#E9D5FF',
    shadow: '0 20px 42px -18px rgba(88,28,135,0.88), 0 0 26px -5px rgba(217,70,239,0.54), inset 0 1px 0 rgba(245,208,254,0.38)',
    dark: true,
    sheenColor: 'rgba(245, 208, 254, 0.34)',
    sparkA: '#F0ABFC',
    sparkB: '#C084FC',
  },
};

export function renderKristalBubbleArt({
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
case 'crystal-crown':
      return (
        <>
          {/* Grand royal crown perched atop */}
          <svg width="44" height="28" viewBox="0 0 44 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 left-5 z-20 ${wingCls}`}>
            <path d="M4 24L7 8L15 15L22 3.5L29 15L37 8L40 24H4Z" fill="#FFD426" stroke="#B45309" strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="22" cy="17" r="2.8" fill="#5227CC" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="12.5" cy="19" r="1.8" fill="#38BDF8" />
            <circle cx="31.5" cy="19" r="1.8" fill="#38BDF8" />
          </svg>
          {/* Twin faceted crystal gems on bottom corners */}
          <svg width="22" height="24" viewBox="0 0 22 24" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -right-2 z-20">
            <path d="M11 2L19 12L11 22L3 12L11 2Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.5" />
            <path d="M11 6L15 12L11 18L7 12L11 6Z" fill="#7C3AED" />
          </svg>
        </>
      );

    case 'frost-aurora':
      return (
        <>
          {/* Glacial icicle spires top-right */}
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4 -right-3.5 z-20 ${spinCls}`}>
            <path d="M21 3V39M3 21H39M8.5 8.5L33.5 33.5M33.5 8.5L8.5 33.5" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M21 8L25 13M21 8L17 13M21 34L25 29M21 34L17 29M8 21L13 17M8 21L13 25M34 21L29 17M34 21L29 25" stroke="#2DD4BF" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="21" cy="21" r="4.2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
          </svg>
          {/* Hanging crystalline icicle cluster bottom-left */}
          <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-4 z-20">
            <path d="M4 4L9 20L14 4L19 24L25 4L29 16L32 4H4Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </>
      );

    case 'royal-laurel':
      return (
        <>
          {/* Grand champion laurel crown crest top-right */}
          <svg width="44" height="32" viewBox="0 0 44 32" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-3.5 -right-3 z-20 ${wingCls}`}>
            <path d="M13 27C5 21 5 10 13 4M31 27C39 21 39 10 31 4" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="9" cy="15" rx="4.5" ry="2.2" transform="rotate(-24 9 15)" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
            <ellipse cx="35" cy="15" rx="4.5" ry="2.2" transform="rotate(24 35 15)" fill="#34D399" stroke="#047857" strokeWidth="0.9" />
            <path d="M22 6L24.5 13.5L32 16L24.5 18.5L22 26L19.5 18.5L12 16L19.5 13.5L22 6Z" fill="#FFD426" stroke="#B45309" strokeWidth="1" />
          </svg>
          {/* Emerald-gold laurel branch hugging bottom-left */}
          <svg width="42" height="24" viewBox="0 0 42 24" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20">
            <path d="M4 6C7 16 17 20 38 19" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="14" cy="15" rx="5" ry="2.4" transform="rotate(18 14 15)" fill="#34D399" stroke="#047857" strokeWidth="1" />
            <ellipse cx="26" cy="18" rx="5" ry="2.4" transform="rotate(5 26 18)" fill="#FACC15" stroke="#B45309" strokeWidth="1" />
          </svg>
        </>
      );

    case 'cyber-prism':
      return (
        <>
          {/* 4-Corner Neon Sci-Fi HUD Targeting Brackets */}
          <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 z-20">
            <path d="M4 22V8L9 3H28" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="square" />
            <rect x="10" y="7" width="8" height="2.5" fill="#EC4899" />
          </svg>
          <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -top-2 -right-2 -scale-x-100 z-20">
            <path d="M4 22V8L9 3H28" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="square" />
            <rect x="10" y="7" width="4" height="4" fill="#FACC15" />
          </svg>
          <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 rotate-180 z-20">
            <path d="M4 22V8L9 3H28" stroke="#EC4899" strokeWidth="2.4" strokeLinecap="square" />
          </svg>
        </>
      );

    case 'amethyst-geode':
      return (
        <>
          {/* Dramatic protruding amethyst crystal spires top-right */}
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className={`pointer-events-none absolute -top-4.5 -right-3.5 z-20 ${wingCls}`}>
            <path d="M22 3L32 14L28 34H15L11 14L22 3Z" fill="#C084FC" stroke="#F5D0FE" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M22 3V34" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.6" />
            <path d="M10 15L16 23L12 34H6L10 15Z" fill="#9333EA" stroke="#E9D5FF" strokeWidth="1.2" />
            <path d="M33 17L38 25L34 34H29L33 17Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="1.1" />
          </svg>
          {/* Secondary crystal cluster bottom-left */}
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" className="pointer-events-none absolute -bottom-3 -left-2.5 z-20">
            <path d="M8 26L4 14L11 6L18 16L15 26H8Z" fill="#A855F7" stroke="#F5D0FE" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M17 26L15 17L22 12L26 20L22 26H17Z" fill="#E879F9" stroke="#FFFFFF" strokeWidth="1.1" />
          </svg>
        </>
      );
    default:
      return null;
  }
}
