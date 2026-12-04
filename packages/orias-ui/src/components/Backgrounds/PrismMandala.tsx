import type { BackgroundLayerProps } from './shared';

export function PrismMandalaBg({ animated }: BackgroundLayerProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg
        viewBox="0 0 700 700"
        fill="none"
        className={`w-[115%] max-w-[680px] h-auto ${
          animated ? 'orias-bg-mandala-breathe' : ''
        }`}
      >
        <g
          className={animated ? 'orias-portal-spin-slow' : ''}
          style={{ transformOrigin: '350px 350px' }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <g key={`o-${i}`} transform={`rotate(${i * 30} 350 350)`}>
              <path
                d="M350 76 C 384 150, 384 220, 350 282 C 316 220, 316 150, 350 76 Z"
                fill={i % 2 === 0 ? 'rgba(124,90,240,0.14)' : 'rgba(73,166,242,0.14)'}
                stroke={i % 2 === 0 ? '#7C5AF0' : '#49A6F2'}
                strokeWidth="1.4"
              />
              <circle cx="350" cy="60" r="4" fill="#FFD426" />
            </g>
          ))}
        </g>

        <g
          className={animated ? 'orias-portal-spin-reverse' : ''}
          style={{ transformOrigin: '350px 350px' }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <g key={`m-${i}`} transform={`rotate(${i * 30 + 15} 350 350)`}>
              <path
                d="M350 156 L368 242 L350 294 L332 242 Z"
                fill="rgba(255,212,38,0.14)"
                stroke="#E5B800"
                strokeWidth="1.2"
              />
            </g>
          ))}
          <circle
            cx="350"
            cy="350"
            r="196"
            stroke="#93D2FF"
            strokeWidth="1.3"
            strokeDasharray="6 8"
          />
        </g>

        <circle
          cx="350"
          cy="350"
          r="76"
          fill="rgba(255,212,38,0.12)"
          stroke="#5227CC"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
