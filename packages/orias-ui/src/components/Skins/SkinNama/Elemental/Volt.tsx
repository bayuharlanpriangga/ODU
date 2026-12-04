import type { ReactNode } from 'react';
import { type NameplateSpec, type NameStyleArtProps } from '../shared';

export const VoltNameSpec: NameplateSpec = {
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
};

export function VoltNameArt({ animated, scaleClass }: NameStyleArtProps): ReactNode {
  const voltCls = animated ? 'orias-skin-volt' : '';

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
}
