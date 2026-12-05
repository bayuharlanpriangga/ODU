import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const ImpNameSpec: NameplateSpec = {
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
};

export function ImpNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const floatCls = animated ? 'orias-skin-wing' : '';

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
}
