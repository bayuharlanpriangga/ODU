import { useId, type CSSProperties } from 'react';

export type OriasProgressTone = 'prism' | 'royal' | 'ice' | 'citrine';
export type OriasProgressSize = 'sm' | 'md' | 'lg';

export interface OriasProgressMilestone {
  value: number;
  label: string;
}

export interface OriasProgressProps {
  /** Progress percentage between 0 and 100 */
  value?: number;
  /** Indeterminate comet sweep when exact percentage is unknown */
  indeterminate?: boolean;
  /** Primary action label shown above the track */
  label?: string;
  /** Optional status caption beneath or beside the label */
  statusText?: string;
  /** Color family matching Orias 4-color palette */
  tone?: OriasProgressTone;
  /** Track thickness preset */
  size?: OriasProgressSize;
  /** Show numeric percentage readout (default true) */
  showValue?: boolean;
  /** Optional milestone markers along the track (0-100) */
  milestones?: readonly OriasProgressMilestone[];
  /** Accessible label fallback */
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

export interface OriasProgressRingProps {
  /** Progress percentage between 0 and 100 */
  value?: number;
  /** Indeterminate spinning ring mode */
  indeterminate?: boolean;
  /** Ring outer diameter in pixels (default 104) */
  size?: number;
  /** Stroke thickness in pixels (default 8) */
  strokeWidth?: number;
  /** Optional short label inside or under the percentage */
  label?: string;
  tone?: OriasProgressTone;
  className?: string;
  testId?: string;
}

const TONE_GRADIENTS: Record<OriasProgressTone, string> = {
  prism: 'linear-gradient(95deg, #5227CC 0%, #4E6BE8 36%, #49A6F2 68%, #93D2FF 84%, #FFD426 100%)',
  royal: 'linear-gradient(95deg, #421BA8 0%, #5227CC 52%, #7C5AF0 100%)',
  ice: 'linear-gradient(95deg, #0A549E 0%, #49A6F2 56%, #93D2FF 100%)',
  citrine: 'linear-gradient(95deg, #D99B00 0%, #F5BE00 54%, #FFD426 100%)',
};

const TONE_GLOW: Record<OriasProgressTone, string> = {
  prism: '0 0 14px rgba(73, 166, 242, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
  royal: '0 0 14px rgba(82, 39, 204, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
  ice: '0 0 14px rgba(73, 166, 242, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
  citrine: '0 0 14px rgba(255, 212, 38, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.55)',
};

const TRACK_HEIGHT: Record<OriasProgressSize, string> = {
  sm: 'h-2.5',
  md: 'h-3.5',
  lg: 'h-5',
};

const COMET_SIZE: Record<OriasProgressSize, number> = {
  sm: 14,
  md: 18,
  lg: 22,
};

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

function CitrineCometStar({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 0.5L10 6L15.5 8L10 10L8 15.5L6 10L0.5 8L6 6L8 0.5Z"
        fill="#FFD426"
        stroke="#5227CC"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * OriasProgress — "Komet Prisma Aksi"
 * Magical & playful action progress bar with:
 * - Recessed silver-crystal track
 * - 4-color liquid prism fill + flowing diagonal shimmer wave
 * - Riding Citrine Star comet with drifting stardust trail while active
 * - Celebratory halo burst when reaching 100%
 * - Optional interactive crystal milestone nodes & indeterminate comet mode
 */
export function OriasProgress({
  value = 0,
  indeterminate = false,
  label,
  statusText,
  tone = 'prism',
  size = 'md',
  showValue = true,
  milestones,
  ariaLabel,
  className = '',
  testId = 'orias-progress',
}: OriasProgressProps) {
  const pct = clampPct(value);
  const isComplete = !indeterminate && pct >= 100;
  const isActive = !indeterminate && pct > 0 && pct < 100;
  const starSize = COMET_SIZE[size];

  return (
    <div
      data-testid={testId}
      data-state={indeterminate ? 'indeterminate' : isComplete ? 'complete' : 'active'}
      className={`w-full space-y-2 ${className}`}
    >
      {(label || showValue || statusText) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            {label && (
              <p className="text-xs font-bold text-[#1A1429] truncate">{label}</p>
            )}
            {statusText && (
              <p className="text-[11px] font-medium text-[#545A6E] mt-0.5 truncate">
                {statusText}
              </p>
            )}
          </div>

          {showValue && (
            <span
              data-testid={`${testId}-value`}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums transition-colors ${
                isComplete
                  ? 'bg-[#FFF9DB] text-[#5227CC] border border-[#FFD426]'
                  : indeterminate
                  ? 'bg-[#E5F4FF] text-[#0A549E] border border-[#93D2FF]'
                  : 'bg-[#F4F5F8] text-[#5227CC] border border-[#D4DBE6]'
              }`}
            >
              {isComplete ? (
                <>
                  <CitrineCometStar size={11} />
                  <span>100% · Selesai</span>
                </>
              ) : indeterminate ? (
                <span>Memproses...</span>
              ) : (
                <span>{pct}%</span>
              )}
            </span>
          )}
        </div>
      )}

      {/* Track + Comet Tip Container */}
      <div className="relative py-1">
        <div
          role="progressbar"
          aria-label={ariaLabel ?? label ?? 'Progres aksi'}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={indeterminate ? undefined : pct}
          className={`orias-progress-track w-full overflow-hidden ${TRACK_HEIGHT[size]}`}
        >
          {indeterminate ? (
            <div
              className="orias-progress-indeterminate-bar relative h-full rounded-full"
              style={{
                background: TONE_GRADIENTS[tone],
                boxShadow: TONE_GLOW[tone],
              }}
            >
              <span aria-hidden="true" className="orias-progress-fill-shimmer" />
            </div>
          ) : (
            <div
              className="relative h-full rounded-full overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${pct}%`,
                background: TONE_GRADIENTS[tone],
                boxShadow: pct > 0 ? TONE_GLOW[tone] : 'none',
              }}
            >
              {pct > 0 && <span aria-hidden="true" className="orias-progress-fill-shimmer" />}
            </div>
          )}
        </div>

        {/* Riding Glowing Citrine Star Comet Tip + Stardust Trail */}
        {isActive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 inline-flex items-center justify-center transition-[left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ left: `${pct}%` }}
          >
            {/* Trailing Stardust Sparkles */}
            <span
              className="orias-progress-spark absolute w-1.5 h-1.5 rounded-full bg-[#FFD426]"
              style={{ '--py': '-6px', animationDelay: '0ms' } as CSSProperties}
            />
            <span
              className="orias-progress-spark absolute w-1 h-1 rounded-full bg-[#49A6F2]"
              style={{ '--py': '5px', animationDelay: '360ms' } as CSSProperties}
            />
            <span
              className="orias-progress-spark absolute w-1 h-1 rounded-full bg-[#93D2FF]"
              style={{ '--py': '-2px', animationDelay: '720ms' } as CSSProperties}
            />
            <span className="drop-shadow-[0_0_6px_rgba(255,212,38,0.85)]">
              <CitrineCometStar size={starSize} className="orias-progress-comet-star" />
            </span>
          </span>
        )}

        {/* Celebratory Starlight Burst at 100% */}
        {isComplete && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 z-10 inline-flex items-center justify-center"
          >
            <span className="orias-progress-burst absolute w-7 h-7 rounded-full border-2 border-[#FFD426] bg-[#FFD426]/25" />
            <span className="drop-shadow-[0_0_8px_rgba(255,212,38,0.9)]">
              <CitrineCometStar size={starSize + 2} />
            </span>
          </span>
        )}
      </div>

      {/* Optional Milestone Nodes */}
      {milestones && milestones.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          {milestones.map((ms) => {
            const reached = !indeterminate && pct >= ms.value;
            return (
              <div
                key={`${ms.value}-${ms.label}`}
                className={`flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 border text-[11px] font-semibold transition-all duration-200 ${
                  reached
                    ? 'bg-[#F5F2FF] border-[#93D2FF] text-[#1A1429] shadow-[0_2px_0_0_rgba(147,210,255,0.45)]'
                    : 'bg-white/75 border-[#E2E8F2] text-[#646B82]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex w-3.5 h-3.5 items-center justify-center rounded-full shrink-0 transition-transform duration-200 ${
                    reached ? 'scale-105' : 'bg-[#E2E8F2]'
                  }`}
                >
                  {reached ? (
                    <CitrineCometStar size={12} />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B7C2D6]" />
                  )}
                </span>
                <span className="truncate">{ms.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * OriasProgressRing — Circular Crystal Action Progress with Orbiting Citrine Star Tip
 */
export function OriasProgressRing({
  value = 0,
  indeterminate = false,
  size = 104,
  strokeWidth = 8,
  label,
  tone = 'prism',
  className = '',
  testId = 'orias-progress-ring',
}: OriasProgressRingProps) {
  const uid = useId().replace(/:/g, '');
  const pct = clampPct(value);
  const isComplete = !indeterminate && pct >= 100;

  const center = size / 2;
  const radius = center - strokeWidth - 6;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = indeterminate
    ? circumference * 0.68
    : circumference * (1 - pct / 100);

  // Leading star orb coordinates along the circular arc (starting from 12 o'clock)
  const angleRad = ((pct / 100) * 360 - 90) * (Math.PI / 180);
  const starX = center + radius * Math.cos(angleRad);
  const starY = center + radius * Math.sin(angleRad);

  const stops =
    tone === 'royal'
      ? ['#421BA8', '#5227CC', '#7C5AF0']
      : tone === 'ice'
      ? ['#0A549E', '#49A6F2', '#93D2FF']
      : tone === 'citrine'
      ? ['#D99B00', '#F5BE00', '#FFD426']
      : ['#5227CC', '#49A6F2', '#FFD426'];

  return (
    <div
      role="progressbar"
      aria-label={label ?? 'Progres aksi melingkar'}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : pct}
      data-testid={testId}
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={`orias-ring-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={stops[0]} />
            <stop offset="52%" stopColor={stops[1]} />
            <stop offset="100%" stopColor={stops[2]} />
          </linearGradient>
        </defs>

        {/* Silver Crystal Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="#E4EAF5"
          strokeWidth={strokeWidth}
        />

        {/* Progress Arc */}
        <g
          className={indeterminate ? 'orias-orbit-cw' : undefined}
          style={indeterminate ? { transformOrigin: `${center}px ${center}px` } : undefined}
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke={`url(#orias-ring-grad-${uid})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform={`rotate(-90 ${center} ${center})`}
            style={{
              transition: indeterminate
                ? undefined
                : 'stroke-dashoffset 320ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </g>

        {/* Orbiting Citrine Star Riding the Arc Tip */}
        {!indeterminate && pct > 0 && pct < 100 && (
          <g
            transform={`translate(${starX}, ${starY})`}
            style={{ transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <circle r={6.5} fill="#FFD426" fillOpacity="0.28" />
            <path
              d="M0 -6L1.5 -1.5L6 0L1.5 1.5L0 6L-1.5 1.5L-6 0L-1.5 -1.5Z"
              fill="#FFD426"
              stroke="#5227CC"
              strokeWidth="0.85"
            />
          </g>
        )}
      </svg>

      {/* Center Readout */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-2">
        {isComplete ? (
          <>
            <CitrineCometStar size={20} />
            <span className="font-mono text-[11px] font-bold text-[#5227CC] mt-0.5 tabular-nums">
              100%
            </span>
          </>
        ) : indeterminate ? (
          <span className="font-mono text-[10px] font-bold text-[#0A549E]">Proses</span>
        ) : (
          <>
            <span className="font-display text-lg font-bold text-[#1A1429] leading-none tabular-nums">
              {pct}%
            </span>
            {label && (
              <span className="text-[10px] font-medium text-[#545A6E] mt-1 truncate max-w-[74px]">
                {label}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}
