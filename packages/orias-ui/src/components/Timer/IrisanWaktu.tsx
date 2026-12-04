import { useId } from 'react';
import { buildWedgeSectorPath, type OriasTimerMode } from '../../tokens/timerUtils';

/**
 * 3. IRISAN WAKTU (Astral Time Timer Wedge Dial)
 * Classic productivity Time Timer with glowing shrinking crystal pie-wedge & star hand!
 */
export function WedgeFace({
  progress,
  mode,
  display,
  scale,
}: {
  progress: number;
  mode: OriasTimerMode;
  display: string;
  scale: number;
}) {
  const uid = useId().replace(/:/g, '');
  const wedgeFraction = mode === 'stopwatch' ? progress : Math.max(0, 1 - progress);
  const wedgePath = buildWedgeSectorPath(120, 120, 82, wedgeFraction);
  const handAngle = wedgeFraction * 360 - 90;
  const handRad = (handAngle * Math.PI) / 180;
  const handX = 120 + 78 * Math.cos(handRad);
  const handY = 120 + 78 * Math.sin(handRad);

  const dim = Math.round(236 * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div style={{ width: dim, height: dim }}>
        <svg
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_18px_28px_rgba(82,39,204,0.2)]"
        >
          <defs>
            <linearGradient id={`${uid}-wedge`} x1="40" y1="30" x2="200" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D44EA" />
              <stop offset="52%" stopColor="#49A6F2" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>
          </defs>

          {/* Sculpted Silver-Crystal Bezel */}
          <circle cx="120" cy="120" r="108" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="3" />
          <circle cx="120" cy="120" r="98" fill="#F8FAFF" stroke="#DCE6F7" strokeWidth="1.5" />

          {/* 60 Precision Dial Ticks */}
          {Array.from({ length: 60 }, (_, i) => {
            const major = i % 5 === 0;
            const rad = ((i * 6 - 90) * Math.PI) / 180;
            const r1 = major ? 86 : 91;
            const r2 = 96;
            return (
              <line
                key={i}
                x1={120 + r1 * Math.cos(rad)}
                y1={120 + r1 * Math.sin(rad)}
                x2={120 + r2 * Math.cos(rad)}
                y2={120 + r2 * Math.sin(rad)}
                stroke={major ? '#5227CC' : '#B8C5DF'}
                strokeWidth={major ? '2.2' : '1.2'}
                strokeLinecap="round"
              />
            );
          })}

          {/* Glowing Remaining Time Pie Wedge */}
          {wedgePath && (
            <path
              d={wedgePath}
              fill={`url(#${uid}-wedge)`}
              fillOpacity="0.88"
              stroke="#1A1429"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          )}

          {/* Leading Edge Star Pointer Hand */}
          <line
            x1="120"
            y1="120"
            x2={handX}
            y2={handY}
            stroke="#1A1429"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx={handX} cy={handY} r="5.5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.8" />

          {/* Center Crystal Cap */}
          <circle cx="120" cy="120" r="13" fill="#FFFFFF" stroke="#5227CC" strokeWidth="2.4" />
          <path
            d="M120 113 L122 118 L127 120 L122 122 L120 127 L118 122 L113 120 L118 118 Z"
            fill="#FFD426"
          />
        </svg>
      </div>

      <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1A1429] tabular-nums tracking-tight">
        {display}
      </p>
    </div>
  );
}

/**
