import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from './shared';

export function UmbraEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <rect x="0" y="0" width="520" height="540" fill="#04020A" fillOpacity="0.7" className={`orias-pe-curtain-l ${loopCls}`} />
      <rect x="480" y="0" width="520" height="540" fill="#04020A" fillOpacity="0.7" className={`orias-pe-curtain-r ${loopCls}`} />
      <circle cx="500" cy="270" r="155" stroke="#7C3AED" strokeWidth="9" strokeDasharray="55 24" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill={i % 2 === 0 ? '#C4B5FD' : '#7C3AED'}
          stroke="#04020A"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function NightmareEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <path d="M310 270 Q500 135 690 270 Q500 405 310 270 Z" fill="#12061E" fillOpacity="0.88" stroke="#FB7185" strokeWidth="6" />
        <circle cx="500" cy="270" r="56" fill="#E11D48" />
        <ellipse cx="500" cy="270" rx="16" ry="48" fill="#090312" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 12 * p.s} ${p.x + 6 * p.s},${p.y + 8 * p.s} ${p.x - 6 * p.s},${p.y + 8 * p.s}`}
          fill={i % 2 === 0 ? '#F43F5E' : '#581C87'}
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function PhantomEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <circle cx="500" cy="270" r="150" stroke="#7DD3FC" strokeWidth="6" opacity="0.82" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M${p.x - 8 * p.s} ${p.y + 6 * p.s} C${p.x - 9 * p.s} ${p.y - 8 * p.s} ${p.x} ${p.y - 16 * p.s} ${p.x} ${p.y - 24 * p.s} C${p.x + 10 * p.s} ${p.y - 12 * p.s} ${p.x + 12 * p.s} ${p.y + 2 * p.s} ${p.x + 4 * p.s} ${p.y + 12 * p.s} Z`}
          fill={i % 2 === 0 ? '#7DD3FC' : '#A5B4FC'}
          fillOpacity="0.85"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function CrimsonEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <path d="M500 130 C550 215 570 265 570 305 A70 70 0 0 1 430 305 C430 265 450 215 500 130 Z" fill="#E11D48" fillOpacity="0.86" stroke="#FFE4E6" strokeWidth="5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M${p.x} ${p.y - 10 * p.s} C${p.x + 7 * p.s} ${p.y} ${p.x + 8 * p.s} ${p.y + 6 * p.s} ${p.x + 8 * p.s} ${p.y + 9 * p.s} A8 8 0 0 1 ${p.x - 8 * p.s} ${p.y + 9 * p.s} Z`}
          fill={i % 2 === 0 ? '#E11D48' : '#FDA4AF'}
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function MirageEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <polygon points="500,115 620,270 500,425 380,270" fill="#FFFFFF" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="5" />
        <polygon points="500,155 585,270 500,385 415,270" fill="#F472B6" fillOpacity="0.24" stroke="#FDE047" strokeWidth="4" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 12 * p.s} ${p.x + 10 * p.s},${p.y + 4 * p.s} ${p.x - 6 * p.s},${p.y + 10 * p.s}`}
          fill={['#FFFFFF', '#F472B6', '#38BDF8', '#FDE047'][i % 4]}
          fillOpacity="0.8"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          className={`orias-pe-swoop ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function DemonEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <path d="M460 320 C350 290 295 205 335 120 C375 190 420 220 495 255 Z" fill="#18181B" stroke="#FB7185" strokeWidth="5" />
        <path d="M540 320 C650 290 705 205 665 120 C625 190 580 220 505 255 Z" fill="#18181B" stroke="#FB7185" strokeWidth="5" />
        <polygon points="500,220 545,275 500,335 455,275" fill="#E11D48" stroke="#FDE047" strokeWidth="4" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#F97316' : '#F43F5E'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
