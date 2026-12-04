import type { ReactNode } from 'react';
import { ThickBezel, type FrameArtProps } from '../shared';

export function NightmareArt({ uid, animated }: FrameArtProps): ReactNode {
  const thornAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-nm-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0A0208" />
          <stop offset="35%" stopColor="#7F1D1D" />
          <stop offset="70%" stopColor="#4C0519" />
          <stop offset="100%" stopColor="#0A0208" />
        </linearGradient>
        <radialGradient id={`${uid}-nm-iris`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>
      </defs>

      {/* Razor-sharp iron & crimson briar thorns spiking outward all around */}
      <g>
        {thornAngles.map((deg, idx) => (
          <path
            key={deg}
            d={idx % 2 === 0 ? 'M 70 18 Q 74 9 79 1 Q 80 12 78 20 Z' : 'M 71 19 Q 74 12 71 5 Q 78 13 77 20 Z'}
            fill="#0A0208"
            stroke="#EF4444"
            strokeWidth="1.4"
            strokeLinejoin="round"
            transform={`rotate(${deg} 74 74)`}
          />
        ))}
      </g>

      {/* Creeping dark-crimson nightmare mist flanks */}
      <g className={animated ? 'orias-fx-flame-l' : undefined}>
        <path d="M 22 104 C 6 88 6 58 20 38 C 22 58 25 80 28 100 Z" fill="#4C0519" fillOpacity="0.88" stroke="#0A0208" strokeWidth="1.6" />
      </g>
      <g className={animated ? 'orias-fx-flame-r' : undefined}>
        <path d="M 126 104 C 142 88 142 58 128 38 C 126 58 123 80 120 100 Z" fill="#4C0519" fillOpacity="0.88" stroke="#0A0208" strokeWidth="1.6" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-nm-ring)`} outline="#050104" width={8.2} innerGleam="#FB7185" />

      {/* Pulsing arterial fear-vein flowing around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#EF4444"
        strokeWidth="2.6"
        strokeDasharray="18 34 8 34"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* Terrifying wide Abyssal Eye crowning top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path d="M 48 16 Q 74 1 100 16 Q 74 31 48 16 Z" fill="#090208" stroke="#EF4444" strokeWidth="2.2" />
        <path d="M 55 16 Q 74 6 93 16 Q 74 26 55 16 Z" fill="#1F0410" />
        <circle cx="74" cy="16" r="7.2" fill={`url(#${uid}-nm-iris)`} stroke="#450A0A" strokeWidth="1.2" />
        <ellipse cx="74" cy="16" rx="2" ry="6.2" fill="#050104" />
        <circle cx="76.5" cy="13.5" r="1.6" fill="#FFFFFF" />
      </g>

      {/* Smaller watching sinister eyes on left, right & bottom */}
      {[
        { x: 14, y: 74 },
        { x: 134, y: 74 },
        { x: 74, y: 135 },
      ].map((pt, i) => (
        <g key={i} transform={`translate(${pt.x} ${pt.y})`}>
          <path d="M -10 0 Q 0 -6 10 0 Q 0 6 -10 0 Z" fill="#090208" stroke="#DC2626" strokeWidth="1.5" />
          <circle r="3.4" fill="#EF4444" />
          <ellipse rx="1" ry="3" fill="#050104" />
        </g>
      ))}
    </>
  );
}
