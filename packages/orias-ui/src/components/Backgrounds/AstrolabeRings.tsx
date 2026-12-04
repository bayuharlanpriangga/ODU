import type { BackgroundLayerProps } from './shared';

export function AstrolabeRingsBg({ isTwilight, animated }: BackgroundLayerProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 800 800" fill="none" className="w-[125%] max-w-[780px] h-auto opacity-85">
        <g className={animated ? 'orias-portal-spin-slow' : ''} style={{ transformOrigin: '400px 400px' }}>
          <circle cx="400" cy="400" r="345" stroke={isTwilight ? '#93D2FF' : '#7C5AF0'} strokeWidth="1.6" strokeDasharray="8 10" opacity="0.55" />
          <circle cx="400" cy="55" r="7" fill="#FFD426" />
          <circle cx="745" cy="400" r="6" fill="#49A6F2" />
          <circle cx="400" cy="745" r="7" fill="#7C5AF0" />
          <circle cx="55" cy="400" r="6" fill="#FFD426" />
        </g>
        <g className={animated ? 'orias-portal-spin-reverse' : ''} style={{ transformOrigin: '400px 400px' }}>
          <circle cx="400" cy="400" r="258" stroke="#49A6F2" strokeWidth="1.8" opacity="0.55" />
          <circle cx="400" cy="400" r="238" stroke="#FFD426" strokeWidth="1.2" strokeDasharray="3 12" opacity="0.65" />
          <path d="M400 132 L408 144 L400 156 L392 144 Z" fill="#FFD426" />
          <path d="M400 644 L408 656 L400 668 L392 656 Z" fill="#5227CC" />
        </g>
        <g className={animated ? 'orias-portal-spin-mid' : ''} style={{ transformOrigin: '400px 400px' }}>
          <circle cx="400" cy="400" r="152" stroke="#5227CC" strokeWidth="1.6" strokeDasharray="16 10" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}
