import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const ArcadeNameSpec: NameplateSpec = {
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
};

export function ArcadeNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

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
}
