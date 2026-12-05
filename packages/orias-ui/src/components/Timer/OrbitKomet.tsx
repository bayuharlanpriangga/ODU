import { useId } from 'react';
import type { OriasTimerStatus } from '../../lib/utils/Timer/timer';

/**
 * 4. ORBIT KOMET (Orbital Prism Ring)
 * Glowing 360-degree prism ring led by a blazing 4-point Citrine Comet Star!
 */
export function OrbitFace({
  progress,
  display,
  phaseLabel,
  status,
  scale,
}: {
  progress: number;
  display: string;
  phaseLabel: string;
  status: OriasTimerStatus;
  scale: number;
}) {
  const uid = useId().replace(/:/g, '');
  const r = 90;
  const circ = 2 * Math.PI * r;
  const filledRatio = Math.max(0.001, Math.min(1, 1 - progress));
  const dashOffset = circ * (1 - filledRatio);
  const cometAngleRad = filledRatio * Math.PI * 2 - Math.PI / 2;
  const cometX = 120 + r * Math.cos(cometAngleRad);
  const cometY = 120 + r * Math.sin(cometAngleRad);

  const dim = Math.round(244 * scale);

  return (
    <div className="relative flex items-center justify-center" style={{ width: dim, height: dim }}>
      <svg
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={`${uid}-orbit`} x1="20" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5227CC" />
            <stop offset="50%" stopColor="#49A6F2" />
            <stop offset="100%" stopColor="#FFD426" />
          </linearGradient>
        </defs>

        {/* Outer Dashed Celestial Constellation Halo */}
        <circle
          cx="120"
          cy="120"
          r="107"
          stroke="#C7D7F2"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          className={status === 'running' ? 'orias-portal-spin-slow' : ''}
          style={{ transformOrigin: '120px 120px' }}
        />

        {/* Track */}
        <circle cx="120" cy="120" r={r} stroke="#E9EFF9" strokeWidth="12" />

        {/* Glowing Prism Progress Ring */}
        <circle
          cx="120"
          cy="120"
          r={r}
          stroke={`url(#${uid}-orbit)`}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 120 120)"
          style={{ transition: 'stroke-dashoffset 220ms linear' }}
        />

        {/* Orbiting Blazing Citrine Comet Star */}
        <g style={{ transformOrigin: `${cometX}px ${cometY}px` }}>
          <circle cx={cometX} cy={cometY} r="13" fill="#FFD426" opacity="0.32" />
          <path
            d={`M ${cometX} ${cometY - 10} L ${cometX + 3} ${cometY - 3} L ${cometX + 10} ${cometY} L ${cometX + 3} ${cometY + 3} L ${cometX} ${cometY + 10} L ${cometX - 3} ${cometY + 3} L ${cometX - 10} ${cometY} L ${cometX - 3} ${cometY - 3} Z`}
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Center Readout Inside Orbit */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#5227CC]">
          {phaseLabel}
        </span>
        <span
          className="font-mono font-extrabold text-[#1A1429] tabular-nums tracking-tight mt-0.5"
          style={{ fontSize: Math.round(34 * scale) }}
        >
          {display}
        </span>
      </div>
    </div>
  );
}
