import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const OrbitNameSpec: NameplateSpec = {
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
};

export function OrbitNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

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
}
