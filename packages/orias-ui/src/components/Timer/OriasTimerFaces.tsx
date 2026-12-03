import { useId } from 'react';
import {
  DOT_MATRIX_DIGITS,
  buildWedgeSectorPath,
  formatTimerClock,
  getPomodoroPhaseMeta,
  type OriasPomodoroPhase,
  type OriasTimerMode,
  type OriasTimerSize,
  type OriasTimerStatus,
  type OriasTimerStyle,
} from '../../tokens/timerUtils';

export interface OriasTimerFaceProps {
  /** Which of the 8 iconic Orias visual styles to render */
  variant: OriasTimerStyle;
  /** Remaining ms (countdown/pomodoro) or elapsed ms (stopwatch) */
  currentMs: number;
  /** Total duration ms for progress ratio */
  totalMs: number;
  /** Normalized progress in [0, 1] */
  progress: number;
  mode: OriasTimerMode;
  phase?: OriasPomodoroPhase;
  status: OriasTimerStatus;
  size?: OriasTimerSize;
  /** Incremented on reset/phase switch to trigger the 180deg hourglass flip! */
  flipNonce?: number;
  className?: string;
  testId?: string;
}

const SIZE_SCALE: Record<OriasTimerSize, number> = {
  compact: 0.76,
  md: 1,
  lg: 1.18,
};

/**
 * 1. JAM PASIR KRISTAL (Crystal Hourglass)
 * Flowing golden-ice star sand + dynamic top drain & bottom pyramid heap + 180deg flip on reset!
 */
function HourglassFace({
  progress,
  status,
  display,
  phaseAccent,
  scale,
  flipNonce = 0,
}: {
  progress: number;
  status: OriasTimerStatus;
  display: string;
  phaseAccent: string;
  scale: number;
  flipNonce?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const running = status === 'running';
  const remaining = Math.max(0, Math.min(1, 1 - progress));
  const filled = Math.max(0, Math.min(1, progress));

  // Top bulb interior spans y: 40..112 (height 72)
  const topSandH = Math.max(0, remaining * 64);
  const topSandY = 112 - topSandH;

  // Bottom bulb interior spans y: 128..200 (height 72)
  const botSandH = Math.max(0, filled * 64);
  const botSandY = 200 - botSandH;

  const width = Math.round(210 * scale);
  const height = Math.round(236 * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        key={`hg-${flipNonce}`}
        className={`relative flex items-center justify-center ${
          flipNonce > 0 ? 'orias-timer-flip-180' : ''
        }`}
        style={{ width, height }}
      >
        <svg
          viewBox="0 0 210 240"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_18px_28px_rgba(82,39,204,0.22)]"
        >
          <defs>
            <linearGradient id={`${uid}-cap`} x1="34" y1="16" x2="176" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D44EA" />
              <stop offset="50%" stopColor="#5227CC" />
              <stop offset="100%" stopColor="#3B1899" />
            </linearGradient>
            <linearGradient id={`${uid}-sand`} x1="60" y1="40" x2="150" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF2A6" />
              <stop offset="48%" stopColor="#FFD426" />
              <stop offset="100%" stopColor={phaseAccent} />
            </linearGradient>
            <linearGradient id={`${uid}-glass`} x1="56" y1="36" x2="154" y2="204" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#EBF6FF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#EFEAFE" stopOpacity="0.72" />
            </linearGradient>
            <clipPath id={`${uid}-top-bulb`}>
              <path d="M58 38 C58 80, 96 104, 102 115 L108 115 C114 104, 152 80, 152 38 Z" />
            </clipPath>
            <clipPath id={`${uid}-bot-bulb`}>
              <path d="M102 125 C96 136, 58 160, 58 202 L152 202 C152 160, 114 136, 108 125 Z" />
            </clipPath>
          </defs>

          {/* Soft Aura Behind Waist */}
          <circle
            cx="105"
            cy="120"
            r="68"
            fill={phaseAccent}
            opacity={running ? '0.14' : '0.07'}
            className="transition-opacity duration-500"
          />

          {/* Twin Crystal Side Pillars */}
          <rect x="44" y="34" width="6" height="172" rx="3" fill="#93D2FF" stroke="#1A1429" strokeWidth="1.8" />
          <rect x="160" y="34" width="6" height="172" rx="3" fill="#93D2FF" stroke="#1A1429" strokeWidth="1.8" />
          <circle cx="47" cy="120" r="5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.6" />
          <circle cx="163" cy="120" r="5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.6" />

          {/* Hourglass Glass Bulbs Backdrop */}
          <path
            d="M56 36 C56 80, 96 105, 101 118 L101 122 C96 135, 56 160, 56 204 L154 204 C154 160, 114 135, 109 122 L109 118 C114 105, 154 80, 154 36 Z"
            fill={`url(#${uid}-glass)`}
            stroke="#1A1429"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Top Bulb Star-Sand (Draining) */}
          <g clipPath={`url(#${uid}-top-bulb)`}>
            {topSandH > 0.5 && (
              <>
                <rect
                  x="52"
                  y={topSandY}
                  width="106"
                  height={topSandH + 6}
                  fill={`url(#${uid}-sand)`}
                />
                {/* Top Sand Surface Concave Dip */}
                <ellipse
                  cx="105"
                  cy={topSandY}
                  rx="42"
                  ry="4"
                  fill="#FFF8D4"
                  opacity="0.8"
                />
              </>
            )}
          </g>

          {/* Falling Shimmering Star-Sand Stream (Active When Running & Sand Remains) */}
          {running && remaining > 0.005 && (
            <g>
              <line
                x1="105"
                y1="114"
                x2="105"
                y2={Math.max(126, botSandY + 4)}
                stroke="#FFD426"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="6 5"
                className="orias-sand-stream"
              />
              <circle cx="105" cy="148" r="2.2" fill="#FFFFFF" className="orias-sand-grain" />
              <circle cx="103" cy="166" r="1.8" fill="#93D2FF" className="orias-sand-grain" style={{ animationDelay: '220ms' }} />
            </g>
          )}

          {/* Bottom Bulb Sand Pyramid (Filling Up) */}
          <g clipPath={`url(#${uid}-bot-bulb)`}>
            {botSandH > 0.5 && (
              <path
                d={`M 54 204 L 54 ${Math.min(202, botSandY + 14)} Q 105 ${Math.max(128, botSandY - 8)} 156 ${Math.min(202, botSandY + 14)} L 156 204 Z`}
                fill={`url(#${uid}-sand)`}
              />
            )}
            {/* Sparkling Grain Highlights in Bottom Mound */}
            {botSandH > 14 && (
              <>
                <circle cx="92" cy="192" r="2" fill="#FFFFFF" opacity="0.85" />
                <circle cx="118" cy="188" r="1.8" fill="#FFF8D4" opacity="0.9" />
              </>
            )}
          </g>

          {/* Glossy Curved Glass Specular Highlights */}
          <path
            d="M68 48 C68 72, 82 90, 93 102"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M68 192 C68 168, 82 150, 93 138"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Top & Bottom Sculpted Ornate Crystal End-Caps */}
          <rect x="34" y="18" width="142" height="18" rx="9" fill={`url(#${uid}-cap)`} stroke="#1A1429" strokeWidth="2.3" />
          <path d="M105 21 L107.2 25.5 L111.8 27 L107.2 28.5 L105 33 L102.8 28.5 L98.2 27 L102.8 25.5 Z" fill="#FFD426" />

          <rect x="34" y="204" width="142" height="18" rx="9" fill={`url(#${uid}-cap)`} stroke="#1A1429" strokeWidth="2.3" />
          <path d="M105 207 L107.2 211.5 L111.8 213 L107.2 214.5 L105 219 L102.8 214.5 L98.2 213 L102.8 211.5 Z" fill="#FFD426" />
        </svg>
      </div>

      <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1A1429] tabular-nums tracking-tight">
        {display}
      </p>
    </div>
  );
}

/**
 * 2. FLIP CLOCK 3D (Split-Flap Crystal Mechanical Cards)
 * Authentic 3D perspective split-flap digit tiles that fold whenever each digit updates!
 */
function FlipClockFace({
  digits,
  status,
  scale,
}: {
  digits: [string, string, string, string];
  status: OriasTimerStatus;
  scale: number;
}) {
  const running = status === 'running';
  const tileW = Math.round(64 * scale);
  const tileH = Math.round(88 * scale);
  const fontSize = Math.round(46 * scale);

  const renderTile = (digit: string, slotKey: string, tone: 'amethyst' | 'ice') => {
    const borderHex = tone === 'amethyst' ? '#7C5AF0' : '#49A6F2';
    const topBg =
      tone === 'amethyst'
        ? 'linear-gradient(180deg, #271952 0%, #1F1442 100%)'
        : 'linear-gradient(180deg, #163661 0%, #112A4D 100%)';
    const botBg =
      tone === 'amethyst'
        ? 'linear-gradient(180deg, #1B123A 0%, #2C1C5C 100%)'
        : 'linear-gradient(180deg, #0E2340 0%, #1A3F70 100%)';

    return (
      <div
        key={slotKey}
        className="relative select-none"
        style={{ width: tileW, height: tileH, perspective: '420px' }}
      >
        <div
          key={`${slotKey}-${digit}`}
          className="orias-flip-flap relative w-full h-full rounded-[16px] overflow-hidden shadow-[0_7px_0_rgba(26,20,41,0.2),0_16px_28px_-12px_rgba(82,39,204,0.42)]"
          style={{ border: `2px solid ${borderHex}` }}
        >
          {/* Upper Half */}
          <div
            className="absolute inset-x-0 top-0 h-1/2 border-b border-black/45"
            style={{ background: topBg }}
          />
          {/* Lower Half */}
          <div
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{ background: botBg }}
          />
          {/* Crisp Centered Digit */}
          <span
            className="relative z-10 w-full h-full flex items-center justify-center font-mono font-extrabold text-white tabular-nums leading-none drop-shadow-[0_2px_8px_rgba(147,210,255,0.35)]"
            style={{ fontSize }}
          >
            {digit}
          </span>
          {/* Center Split Hinge Line & Side Pins */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#0B0718]/75 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-3 rounded-full bg-[#FFD426] z-30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-3 rounded-full bg-[#FFD426] z-30"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 py-4">
      <div className="flex items-center gap-1.5 sm:gap-2">
        {renderTile(digits[0], 'd0', 'amethyst')}
        {renderTile(digits[1], 'd1', 'amethyst')}
      </div>

      {/* Pulsing Citrine Star Colon */}
      <div
        aria-hidden="true"
        className={`flex flex-col items-center gap-3 px-0.5 ${
          running ? 'orias-colon-pulse' : ''
        }`}
      >
        <span className="text-[#FFD426] text-base leading-none drop-shadow-[0_0_8px_rgba(255,212,38,0.85)]">✦</span>
        <span className="text-[#49A6F2] text-base leading-none drop-shadow-[0_0_8px_rgba(73,166,242,0.85)]">✦</span>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {renderTile(digits[2], 'd2', 'ice')}
        {renderTile(digits[3], 'd3', 'ice')}
      </div>
    </div>
  );
}

/**
 * 3. IRISAN WAKTU (Astral Time Timer Wedge Dial)
 * Classic productivity Time Timer with glowing shrinking crystal pie-wedge & star hand!
 */
function WedgeFace({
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
 * 4. ORBIT KOMET (Orbital Prism Ring)
 * Glowing 360-degree prism ring led by a blazing 4-point Citrine Comet Star!
 */
function OrbitFace({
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

/**
 * 5. TABUNG RAMUAN CAIR (Alchemist Potion Liquid Vial)
 * Plump crystal potion bottle with dual animated SVG liquid waves & rising star-bubbles!
 */
function PotionFace({
  progress,
  mode,
  status,
  display,
  scale,
}: {
  progress: number;
  mode: OriasTimerMode;
  status: OriasTimerStatus;
  display: string;
  scale: number;
}) {
  const uid = useId().replace(/:/g, '');
  const level = mode === 'stopwatch' ? progress : Math.max(0.04, 1 - progress);
  // Flask liquid cavity spans y: 84 (full) .. 204 (empty) -> height 120
  const liquidY = 204 - level * 116;
  const running = status === 'running';

  const w = Math.round(212 * scale);
  const h = Math.round(238 * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: w, height: h }}>
        <svg
          viewBox="0 0 212 238"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_18px_28px_rgba(82,39,204,0.22)]"
        >
          <defs>
            <linearGradient id={`${uid}-elixir-back`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#93D2FF" />
              <stop offset="100%" stopColor="#49A6F2" />
            </linearGradient>
            <linearGradient id={`${uid}-elixir-front`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#5227CC" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#3B1899" />
            </linearGradient>
            <clipPath id={`${uid}-flask-clip`}>
              <path d="M84 56 L84 80 C50 94, 34 126, 36 158 C38 190, 66 208, 106 208 C146 208, 174 190, 176 158 C178 126, 162 94, 128 80 L128 56 Z" />
            </clipPath>
          </defs>

          {/* Crystal Stopper Gem */}
          <path
            d="M106 10 L122 28 L116 44 L96 44 L90 28 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="78" y="42" width="56" height="14" rx="7" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2.2" />

          {/* Empty Translucent Glass Body */}
          <path
            d="M84 56 L84 80 C50 94, 34 126, 36 158 C38 190, 66 208, 106 208 C146 208, 174 190, 176 158 C178 126, 162 94, 128 80 L128 56 Z"
            fill="#F4F9FF"
            stroke="#1A1429"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Live Dual-Layer Animated Elixir Waves Inside Flask */}
          <g clipPath={`url(#${uid}-flask-clip)`}>
            {/* Back Ice Wave */}
            <g
              style={{
                transform: `translateY(${liquidY - 6}px)`,
                transition: 'transform 320ms ease',
              }}
            >
              <path
                d="M-60 6 Q -20 -4, 20 6 T 100 6 T 180 6 T 260 6 T 340 6 L 340 160 L -60 160 Z"
                fill={`url(#${uid}-elixir-back)`}
                className={running ? 'orias-potion-wave-slow' : ''}
              />
            </g>

            {/* Front Amethyst Wave */}
            <g
              style={{
                transform: `translateY(${liquidY}px)`,
                transition: 'transform 320ms ease',
              }}
            >
              <path
                d="M-60 6 Q -20 16, 20 6 T 100 6 T 180 6 T 260 6 T 340 6 L 340 160 L -60 160 Z"
                fill={`url(#${uid}-elixir-front)`}
                className={running ? 'orias-potion-wave' : ''}
              />
            </g>

            {/* Rising Glowing Bubbles */}
            {running && (
              <>
                <circle cx="82" cy={Math.min(195, liquidY + 34)} r="4" fill="#FFD426" opacity="0.85" className="orias-potion-bubble" />
                <circle cx="126" cy={Math.min(198, liquidY + 46)} r="3.2" fill="#93D2FF" opacity="0.9" className="orias-potion-bubble" style={{ animationDelay: '450ms' }} />
                <circle cx="104" cy={Math.min(196, liquidY + 28)} r="2.5" fill="#FFFFFF" opacity="0.85" className="orias-potion-bubble" style={{ animationDelay: '900ms' }} />
              </>
            )}
          </g>

          {/* Glossy Curved Glass Shine & Measurement Ticks */}
          <path
            d="M54 128 C48 148, 52 172, 68 186"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.72"
          />
          <g stroke="#1A1429" strokeWidth="1.6" strokeLinecap="round" opacity="0.45">
            <line x1="146" y1="126" x2="156" y2="126" />
            <line x1="150" y1="146" x2="160" y2="146" />
            <line x1="146" y1="166" x2="156" y2="166" />
          </g>
        </svg>

        {/* Floating Crystal Pill Readout Overlaid Over Flask Belly */}
        <div className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center">
          <span className="rounded-full bg-white/94 border-[1.5px] border-[#93D2FF] px-3.5 py-1 font-mono text-lg font-extrabold text-[#1A1429] tabular-nums shadow-[0_6px_16px_-6px_rgba(26,20,41,0.38)]">
            {display}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * 6. LILIN SIHIR (Arcane Melting Starlight Candle)
 * Enchanted wax pillar that literally melts shorter over time with a dancing flame & star saucer!
 */
function CandleFace({
  progress,
  mode,
  status,
  display,
  scale,
}: {
  progress: number;
  mode: OriasTimerMode;
  status: OriasTimerStatus;
  display: string;
  scale: number;
}) {
  const uid = useId().replace(/:/g, '');
  const remaining = mode === 'stopwatch' ? 1 - progress : Math.max(0.08, 1 - progress);
  const candleH = Math.round(28 + remaining * 102); // 28px..130px
  const candleTopY = 198 - candleH;
  const lit = status === 'running' || (status === 'idle' && remaining > 0.1);

  const w = Math.round(212 * scale);
  const h = Math.round(236 * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div style={{ width: w, height: h }}>
        <svg
          viewBox="0 0 212 236"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_16px_26px_rgba(82,39,204,0.2)]"
        >
          <defs>
            <linearGradient id={`${uid}-wax`} x1="72" y1="60" x2="140" y2="198" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#EFEAFE" />
              <stop offset="100%" stopColor="#C8E4FF" />
            </linearGradient>
            <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD426" stopOpacity="0.58" />
              <stop offset="60%" stopColor="#FFE678" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Warm Radiant Halo Around Flame */}
          {lit && (
            <circle
              cx="106"
              cy={candleTopY - 26}
              r="52"
              fill={`url(#${uid}-glow)`}
              className={status === 'running' ? 'orias-zen-breathe' : ''}
            />
          )}

          {/* Golden Star Saucer Dish */}
          <ellipse cx="106" cy="204" rx="68" ry="13" fill="#FFD426" stroke="#1A1429" strokeWidth="2.3" />
          <ellipse cx="106" cy="201" rx="50" ry="7" fill="#FFF8D4" opacity="0.85" />
          <path d="M168 198 C184 196, 184 212, 166 210" stroke="#1A1429" strokeWidth="3.5" strokeLinecap="round" fill="none" />

          {/* Enchanted Melting Wax Pillar */}
          <g style={{ transition: 'all 320ms ease' }}>
            <rect
              x="76"
              y={candleTopY}
              width="60"
              height={candleH}
              rx="14"
              fill={`url(#${uid}-wax)`}
              stroke="#1A1429"
              strokeWidth="2.3"
            />
            {/* Cute Dripping Wax Tears */}
            <path
              d={`M 82 ${candleTopY + 10} C 82 ${candleTopY + 26}, 92 ${candleTopY + 26}, 92 ${candleTopY + 12}`}
              fill="#FFFFFF"
              stroke="#93D2FF"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d={`M 120 ${candleTopY + 10} C 120 ${candleTopY + 34}, 130 ${candleTopY + 34}, 130 ${candleTopY + 12}`}
              fill="#FFFFFF"
              stroke="#C7B4FA"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Carved Star Rune on Candle Wax */}
            {candleH > 52 && (
              <path
                d={`M 106 ${candleTopY + candleH / 2 - 8} L 108.4 ${candleTopY + candleH / 2 - 2.4} L 114 ${candleTopY + candleH / 2} L 108.4 ${candleTopY + candleH / 2 + 2.4} L 106 ${candleTopY + candleH / 2 + 8} L 103.6 ${candleTopY + candleH / 2 + 2.4} L 98 ${candleTopY + candleH / 2} L 103.6 ${candleTopY + candleH / 2 - 2.4} Z`}
                fill="#7C5AF0"
                opacity="0.65"
              />
            )}

            {/* Wick */}
            <line
              x1="106"
              y1={candleTopY}
              x2="106"
              y2={candleTopY - 10}
              stroke="#1A1429"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Dancing Flame or Gentle Curling Smoke Wisp */}
            {lit ? (
              <g
                className={status === 'running' ? 'orias-candle-flame' : ''}
                style={{ transformOrigin: `106px ${candleTopY - 10}px` }}
              >
                <path
                  d={`M 106 ${candleTopY - 44} C 121 ${candleTopY - 26}, 120 ${candleTopY - 10}, 106 ${candleTopY - 9} C 92 ${candleTopY - 10}, 91 ${candleTopY - 26}, 106 ${candleTopY - 44} Z`}
                  fill="#FFD426"
                  stroke="#1A1429"
                  strokeWidth="2"
                />
                <path
                  d={`M 106 ${candleTopY - 30} C 113 ${candleTopY - 20}, 112 ${candleTopY - 12}, 106 ${candleTopY - 11} C 100 ${candleTopY - 12}, 99 ${candleTopY - 20}, 106 ${candleTopY - 30} Z`}
                  fill="#FFFFFF"
                />
              </g>
            ) : (
              <path
                d={`M 106 ${candleTopY - 14} C 98 ${candleTopY - 24}, 114 ${candleTopY - 32}, 104 ${candleTopY - 44}`}
                stroke="#94A3B8"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>
        </svg>
      </div>

      <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1A1429] tabular-nums tracking-tight">
        {display}
      </p>
    </div>
  );
}

/**
 * 7. ZEN DIGITAL MINIMALIS (Breathing Prism Sanctuary)
 * Giant crisp tabular typography over a gentle breathing 4-color halo + horizon progress thread.
 */
function ZenFace({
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
  const running = status === 'running';
  const remainingPct = Math.round(Math.max(0, Math.min(1, 1 - progress)) * 100);

  return (
    <div className="relative flex flex-col items-center justify-center py-8 px-6 w-full max-w-[440px]">
      {/* Breathing 4-Color Orias Aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 inset-y-2 rounded-full blur-2xl opacity-55 ${
          running ? 'orias-zen-breathe' : ''
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 35% 50%, rgba(124,90,240,0.26), transparent 62%), radial-gradient(ellipse at 65% 50%, rgba(73,166,242,0.28), transparent 62%), radial-gradient(ellipse at 50% 60%, rgba(255,212,38,0.22), transparent 60%)',
        }}
      />

      <span className="relative z-10 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#5227CC]">
        ✦ {phaseLabel}
      </span>

      <p
        className="relative z-10 font-display font-extrabold text-[#1A1429] tabular-nums tracking-[-0.04em] leading-none my-3"
        style={{ fontSize: `${Math.round(72 * scale)}px` }}
      >
        {display}
      </p>

      {/* Razor-Thin Prism Horizon Progress Thread */}
      <div className="relative z-10 w-full max-w-[280px] h-1.5 rounded-full bg-[#E5EAF5] overflow-hidden mt-2">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${remainingPct}%`,
            background:
              'linear-gradient(90deg, #5227CC 0%, #49A6F2 55%, #FFD426 100%)',
          }}
        />
      </div>
    </div>
  );
}

/**
 * 8. MATRIKS BINTANG (Starlight 5x7 Crystal LED Matrix)
 * Retro-futuristic glowing dot-matrix board where active cells shine as Orias crystal stars!
 */
function MatrixFace({
  digits,
  status,
  scale,
}: {
  digits: [string, string, string, string];
  status: OriasTimerStatus;
  scale: number;
}) {
  const running = status === 'running';
  const dotPx = Math.max(5, Math.round(7.5 * scale));
  const gapPx = Math.max(2, Math.round(3.5 * scale));

  const renderDigitGrid = (digit: string, color: string, glow: string) => {
    const rows = DOT_MATRIX_DIGITS[digit] ?? DOT_MATRIX_DIGITS['0'];
    return (
      <div
        className="grid grid-cols-5"
        style={{ gap: `${gapPx}px` }}
        aria-hidden="true"
      >
        {rows.flatMap((row, rIdx) =>
          row.split('').map((bit, cIdx) => {
            const lit = bit === '1';
            return (
              <span
                key={`${rIdx}-${cIdx}`}
                className="rounded-full transition-all duration-200"
                style={{
                  width: dotPx,
                  height: dotPx,
                  backgroundColor: lit ? color : 'rgba(147, 210, 255, 0.14)',
                  boxShadow: lit ? `0 0 8px ${glow}` : 'none',
                  transform: lit ? 'scale(1)' : 'scale(0.75)',
                }}
              />
            );
          })
        )}
      </div>
    );
  };

  return (
    <div className="py-3">
      <div className="relative rounded-[22px] border-2 border-[#7C5AF0]/55 bg-gradient-to-br from-[#1A1335] via-[#211847] to-[#14294D] px-5 sm:px-7 py-5 sm:py-6 shadow-[0_8px_0_rgba(82,39,204,0.22),0_20px_38px_-16px_rgba(26,20,41,0.5)]">
        {/* Corner Crystal Bolts */}
        <span aria-hidden="true" className="absolute top-2.5 left-3 text-[9px] text-[#93D2FF]/60">✦</span>
        <span aria-hidden="true" className="absolute top-2.5 right-3 text-[9px] text-[#FFD426]/65">✦</span>

        <div className="flex items-center justify-center gap-3 sm:gap-4">
          {renderDigitGrid(digits[0], '#93D2FF', 'rgba(147,210,255,0.85)')}
          {renderDigitGrid(digits[1], '#A78BFA', 'rgba(167,139,250,0.85)')}

          {/* Colon LED Dots */}
          <div
            className={`flex flex-col gap-3 px-0.5 ${
              running ? 'orias-colon-pulse' : ''
            }`}
          >
            <span
              className="rounded-full bg-[#FFD426]"
              style={{
                width: dotPx + 1,
                height: dotPx + 1,
                boxShadow: '0 0 10px rgba(255,212,38,0.95)',
              }}
            />
            <span
              className="rounded-full bg-[#FFD426]"
              style={{
                width: dotPx + 1,
                height: dotPx + 1,
                boxShadow: '0 0 10px rgba(255,212,38,0.95)',
              }}
            />
          </div>

          {renderDigitGrid(digits[2], '#FFD426', 'rgba(255,212,38,0.85)')}
          {renderDigitGrid(digits[3], '#49A6F2', 'rgba(73,166,242,0.85)')}
        </div>
      </div>
    </div>
  );
}

/**
 * OriasTimerFace — Pure Stateless Renderer for All 8 Iconic Orias Timer Styles
 * Plugs seamlessly into `OriasTimer` OR your own custom Habit Tracker / Pomodoro state!
 */
export function OriasTimerFace({
  variant,
  currentMs,
  progress,
  mode,
  phase = 'focus',
  status,
  size = 'md',
  flipNonce = 0,
  className = '',
  testId = `orias-timer-face-${variant}`,
}: OriasTimerFaceProps) {
  const formatted = formatTimerClock(currentMs, mode);
  const phaseMeta = getPomodoroPhaseMeta(phase);
  const scale = SIZE_SCALE[size];

  const phaseLabel =
    mode === 'pomodoro'
      ? phaseMeta.label
      : mode === 'stopwatch'
        ? 'Stopwatch'
        : 'Hitung Mundur';

  return (
    <div
      data-testid={testId}
      data-timer-style={variant}
      data-timer-status={status}
      aria-live="off"
      className={`flex items-center justify-center ${className}`}
    >
      {variant === 'hourglass' && (
        <HourglassFace
          progress={progress}
          status={status}
          display={formatted.display}
          phaseAccent={phaseMeta.accentHex}
          scale={scale}
          flipNonce={flipNonce}
        />
      )}
      {variant === 'flip' && (
        <FlipClockFace
          digits={formatted.fourDigits}
          status={status}
          scale={scale}
        />
      )}
      {variant === 'wedge' && (
        <WedgeFace
          progress={progress}
          mode={mode}
          display={formatted.display}
          scale={scale}
        />
      )}
      {variant === 'orbit' && (
        <OrbitFace
          progress={progress}
          display={formatted.display}
          phaseLabel={phaseLabel}
          status={status}
          scale={scale}
        />
      )}
      {variant === 'potion' && (
        <PotionFace
          progress={progress}
          mode={mode}
          status={status}
          display={formatted.display}
          scale={scale}
        />
      )}
      {variant === 'candle' && (
        <CandleFace
          progress={progress}
          mode={mode}
          status={status}
          display={formatted.display}
          scale={scale}
        />
      )}
      {variant === 'zen' && (
        <ZenFace
          progress={progress}
          display={formatted.display}
          phaseLabel={phaseLabel}
          status={status}
          scale={scale}
        />
      )}
      {variant === 'matrix' && (
        <MatrixFace
          digits={formatted.fourDigits}
          status={status}
          scale={scale}
        />
      )}
    </div>
  );
}
