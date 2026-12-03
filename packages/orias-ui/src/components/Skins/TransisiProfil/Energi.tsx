import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from './shared';

export function PlasmaEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <polyline points="0,270 190,190 360,330 520,170 690,340 860,185 1000,270" stroke="#22D3EE" strokeWidth="9" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} />
      <polyline points="0,290 190,210 360,350 520,190 690,360 860,205 1000,290" stroke="#E879F9" strokeWidth="5" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} style={{ animationDelay: '0.08s' }} />
      <circle cx="500" cy="270" r="145" stroke="#22D3EE" strokeWidth="6" strokeDasharray="38 18" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill={i % 2 === 0 ? '#22D3EE' : '#E879F9'}
          stroke="#FFFFFF"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function PulseEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {[95, 165, 235].map((r, idx) => (
        <circle
          key={r}
          cx="500"
          cy="270"
          r={r}
          stroke={['#38BDF8', '#A855F7', '#EC4899'][idx]}
          strokeWidth={7 - idx * 1.5}
          className={`orias-pe-ring ${loopCls}`}
          style={{ transformBox: 'view-box', transformOrigin: '500px 270px', animationDelay: `${idx * 0.1}s` }}
        />
      ))}
      {RICH_PARTICLES.map((p, i) => (
        <rect
          key={i}
          x={p.x - 4}
          y={p.y - 16 * p.s}
          width="8"
          height={32 * p.s}
          rx="4"
          fill={['#38BDF8', '#A855F7', '#EC4899'][i % 3]}
          className={`orias-pe-pixel ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function ReactorEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="270" rx="220" ry="78" stroke="#4ADE80" strokeWidth="6" />
        <ellipse cx="500" cy="270" rx="220" ry="78" transform="rotate(60 500 270)" stroke="#FACC15" strokeWidth="6" />
        <ellipse cx="500" cy="270" rx="220" ry="78" transform="rotate(120 500 270)" stroke="#86EFAC" strokeWidth="6" />
        <circle cx="500" cy="270" r="34" fill="#FEF08A" stroke="#16A34A" strokeWidth="5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#4ADE80' : '#FACC15'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function VitalisEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <circle cx="500" cy="270" r="118" fill="#ECFDF5" fillOpacity="0.34" stroke="#6EE7B7" strokeWidth="5" />
        <rect x="482" y="205" width="36" height="130" rx="12" fill="#FFFFFF" stroke="#10B981" strokeWidth="4" />
        <rect x="435" y="252" width="130" height="36" rx="12" fill="#FFFFFF" stroke="#10B981" strokeWidth="4" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <g className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
            <rect x="-3" y="-10" width="6" height="20" rx="2" fill={i % 2 === 0 ? '#6EE7B7' : '#FEF08A'} />
            <rect x="-10" y="-3" width="20" height="6" rx="2" fill={i % 2 === 0 ? '#6EE7B7' : '#FEF08A'} />
          </g>
        </g>
      ))}
    </>
  );
}

export function GravityEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="270" rx="270" ry="62" transform="rotate(-12 500 270)" stroke="#FBBF24" strokeWidth="10" />
        <circle cx="500" cy="270" r="90" fill="#03020A" stroke="#F59E0B" strokeWidth="5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 8 * p.s} ${p.x + 10 * p.s},${p.y + 4 * p.s} ${p.x - 4 * p.s},${p.y + 9 * p.s}`}
          fill={i % 2 === 0 ? '#FBBF24' : '#818CF8'}
          className={`orias-pe-comet ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function AetherEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="340" rx="180" ry="38" stroke="#E0F2FE" strokeWidth="4" />
        <polygon points="500,130 578,270 500,410 422,270" fill="#EFF6FF" fillOpacity="0.88" stroke="#4F46E5" strokeWidth="5" />
        <polygon points="500,190 542,270 500,350 458,270" fill="#6366F1" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 10 * p.s} ${p.x + 7 * p.s},${p.y} ${p.x},${p.y + 10 * p.s} ${p.x - 7 * p.s},${p.y}`}
          fill={i % 2 === 0 ? '#E0F2FE' : '#818CF8'}
          stroke="#4F46E5"
          strokeWidth="1.2"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
