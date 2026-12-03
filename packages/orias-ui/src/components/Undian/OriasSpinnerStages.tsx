import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ORIAS_WHEEL_PALETTE,
  ROMAN_CARD_NUMERALS,
  clampCardDrawCount,
  clampSpinDurationMs,
  computeWheelSegments,
  computeWheelStopRotation,
  describeWheelSlicePath,
  getCardSpreadSlotLabel,
  getDefaultSpinDurationMs,
  getSegmentIndexAtPointer,
  type OriasSpinnerEntry,
  type OriasSpinnerStyle,
} from '../../tokens/spinnerUtils';

export interface OriasSpinnerStageProps {
  variant: OriasSpinnerStyle;
  entries: readonly OriasSpinnerEntry[];
  /** Incremented every time a new spin/draw is triggered */
  spinNonce: number;
  /** Pre-selected fair weighted winner index for single-winner styles */
  targetIndex: number;
  /** Pre-selected unique weighted winners (1..5) for multi-draw styles like Mystic Card Draw */
  targetWinners?: readonly OriasSpinnerEntry[];
  /** Requested spin / shuffle duration in milliseconds (1000..15000) */
  durationMs?: number;
  /** Number of cards to draw (1..5) for Mystic Card Draw */
  drawCount?: number;
  /** Called when user changes card draw count (1..5) inside Mystic Card Draw */
  onDrawCountChange?: (count: number) => void;
  /** Whether the stage is currently animating or in an active interactive ritual */
  spinning: boolean;
  /** Latest revealed primary winning entry */
  winner: OriasSpinnerEntry | null;
  /** All revealed winners from the latest draw */
  winners?: readonly OriasSpinnerEntry[];
  /** Called by the stage when its animation/ritual completes so winner banner & history commit */
  onSpinComplete: (revealedWinners?: readonly OriasSpinnerEntry[]) => void;
  /** Optional click-to-spin trigger (e.g. clicking wheel center hub, gacha crank, or vortex core) */
  onRequestSpin?: () => void;
  /** Optional callback to cancel/reset an active interactive ritual */
  onCancelRitual?: () => void;
  className?: string;
  testId?: string;
}

const BURST_PARTICLES = [
  { tx: '-92px', ty: '-74px', color: '#FFD426', size: 15, delay: '0ms' },
  { tx: '96px', ty: '-70px', color: '#49A6F2', size: 14, delay: '30ms' },
  { tx: '-108px', ty: '18px', color: '#7C5AF0', size: 12, delay: '60ms' },
  { tx: '110px', ty: '22px', color: '#FFD426', size: 13, delay: '20ms' },
  { tx: '-64px', ty: '86px', color: '#93D2FF', size: 12, delay: '70ms' },
  { tx: '72px', ty: '84px', color: '#5227CC', size: 14, delay: '45ms' },
  { tx: '0px', ty: '-106px', color: '#FFD426', size: 16, delay: '10ms' },
  { tx: '-42px', ty: '-94px', color: '#93D2FF', size: 10, delay: '85ms' },
  { tx: '48px', ty: '-92px', color: '#7C5AF0', size: 11, delay: '55ms' },
  { tx: '-86px', ty: '64px', color: '#FFD426', size: 10, delay: '95ms' },
  { tx: '88px', ty: '-30px', color: '#93D2FF', size: 10, delay: '40ms' },
  { tx: '0px', ty: '98px', color: '#49A6F2', size: 12, delay: '65ms' },
] as const;

const MINI_CARD_SPARKS = [
  { tx: '-46px', ty: '-44px', color: '#FFD426', size: 11, delay: '0ms' },
  { tx: '48px', ty: '-42px', color: '#49A6F2', size: 11, delay: '25ms' },
  { tx: '-54px', ty: '16px', color: '#7C5AF0', size: 10, delay: '40ms' },
  { tx: '54px', ty: '18px', color: '#FFD426', size: 10, delay: '20ms' },
  { tx: '0px', ty: '-58px', color: '#93D2FF', size: 12, delay: '10ms' },
  { tx: '0px', ty: '52px', color: '#FFD426', size: 10, delay: '55ms' },
] as const;

function WinnerEnergyBurst({ burstKey }: { burstKey: number }) {
  if (burstKey <= 0) return null;
  return (
    <div
      key={`burst-${burstKey}`}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-30"
    >
      <span className="orias-winner-shockwave absolute w-24 h-24 rounded-full border-2 border-[#FFD426]" />
      <span
        className="orias-winner-shockwave absolute w-20 h-20 rounded-full border-2 border-[#49A6F2]"
        style={{ animationDelay: '90ms' }}
      />

      {BURST_PARTICLES.map((p, idx) => (
        <svg
          key={idx}
          width={p.size}
          height={p.size}
          viewBox="0 0 16 16"
          fill="none"
          className="orias-winner-star-burst absolute"
          style={
            {
              animationDelay: p.delay,
              '--bx': p.tx,
              '--by': p.ty,
            } as CSSProperties
          }
        >
          <path
            d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z"
            fill={p.color}
          />
        </svg>
      ))}
    </div>
  );
}

function MiniCardBurst({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-40"
    >
      <span className="orias-winner-shockwave absolute w-14 h-14 rounded-full border-2 border-[#FFD426]" />
      {MINI_CARD_SPARKS.map((p, idx) => (
        <svg
          key={idx}
          width={p.size}
          height={p.size}
          viewBox="0 0 16 16"
          fill="none"
          className="orias-winner-star-burst absolute"
          style={
            {
              animationDelay: p.delay,
              '--bx': p.tx,
              '--by': p.ty,
            } as CSSProperties
          }
        >
          <path
            d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z"
            fill={p.color}
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * 1. CRYSTAL WHEEL — Astrolabe Wheel of Fate with real rAF physics & duration-scaled spins!
 */
function CrystalWheelStage({
  entries,
  spinNonce,
  targetIndex,
  durationMs,
  spinning,
  onSpinComplete,
  onRequestSpin,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const uid = useId().replace(/:/g, '');
  const segments = useMemo(() => computeWheelSegments(entries), [entries]);
  const [rotation, setRotation] = useState(0);
  const [pointerTick, setPointerTick] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const rotationRef = useRef(0);
  const lastSegRef = useRef(-1);
  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;

  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    const winnerSeg = segments[targetIndex] ?? segments[0];
    if (!winnerSeg) return;

    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('crystal-wheel')
    );
    const extraSpins = Math.max(3, Math.round((dur / 1000) * 1.65));
    const startDeg = rotationRef.current;
    const endDeg = computeWheelStopRotation(startDeg, winnerSeg, extraSpins);
    const startTs = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTs) / dur);
      const eased = 1 - Math.pow(1 - t, 4.2);
      const curDeg = startDeg + (endDeg - startDeg) * eased;
      rotationRef.current = curDeg;
      setRotation(curDeg);

      const segIdx = getSegmentIndexAtPointer(curDeg, segments);
      if (segIdx !== lastSegRef.current) {
        lastSegRef.current = segIdx;
        setPointerTick((k) => k + 1);
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setBurstKey((b) => b + 1);
        onCompleteRef.current();
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [spinNonce]);

  return (
    <div className="relative flex flex-col items-center justify-center py-3 select-none">
      <div className="relative w-[290px] sm:w-[344px] h-[290px] sm:h-[344px] flex items-center justify-center">
        <WinnerEnergyBurst burstKey={burstKey} />

        {/* Outer Orbiting Astrolabe Energy Halo */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-3 rounded-full border-2 border-dashed ${
            spinning
              ? 'border-[#FFD426] orias-portal-spin-fast shadow-[0_0_28px_rgba(255,212,38,0.4)]'
              : 'border-[#93D2FF]/65 orias-portal-spin-slow'
          }`}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FFD426] shadow-[0_0_10px_#FFD426]" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#49A6F2] shadow-[0_0_10px_#49A6F2]" />
        </div>

        {/* Top Golden Citrine Pointer Needle */}
        <div
          key={`ptr-${pointerTick}`}
          aria-hidden="true"
          className={`pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30 ${
            pointerTick > 0 && spinning ? 'orias-wheel-pointer-flick' : ''
          }`}
          style={{ transformOrigin: 'center 8px' }}
        >
          <svg width="42" height="48" viewBox="0 0 42 48" fill="none">
            <path
              d="M21 45 L7 14 C6 9, 10 4, 21 4 C32 4, 36 9, 35 14 Z"
              fill="#FFD426"
              stroke="#1A1429"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M21 10 L23.4 15.6 L29 18 L23.4 20.4 L21 26 L18.6 20.4 L13 18 L18.6 15.6 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* Rotating Sculpted Crystal Wheel SVG */}
        <svg
          viewBox="0 0 320 320"
          className="w-full h-full overflow-visible drop-shadow-[0_22px_34px_rgba(82,39,204,0.28)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E5F4FF" />
              <stop offset="100%" stopColor="#DDD2FF" />
            </linearGradient>
          </defs>

          <circle cx="160" cy="160" r="154" fill={`url(#${uid}-rim)`} stroke="#1A1429" strokeWidth="2.6" />

          <g style={{ transform: `rotate(${rotation}deg)`, transformOrigin: '160px 160px' }}>
            {segments.map((seg) => {
              const pathD = describeWheelSlicePath(160, 160, 140, seg.startDeg, seg.endDeg);
              const textRad = ((seg.midDeg - 90) * Math.PI) / 180;
              const tx = 160 + 88 * Math.cos(textRad);
              const ty = 160 + 88 * Math.sin(textRad);
              const pegRad = ((seg.startDeg - 90) * Math.PI) / 180;
              const px = 160 + 142 * Math.cos(pegRad);
              const py = 160 + 142 * Math.sin(pegRad);
              const shortLabel =
                seg.label.length > 12 ? `${seg.label.slice(0, 11)}…` : seg.label;

              return (
                <g key={seg.id}>
                  <path
                    d={pathD}
                    fill={seg.fill}
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <text
                    x={tx}
                    y={ty}
                    fill={seg.textColor}
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`rotate(${seg.midDeg - 90} ${tx} ${ty})`}
                    className="font-display text-[12px] font-extrabold select-none"
                  >
                    {shortLabel}
                  </text>
                  <circle
                    cx={px}
                    cy={py}
                    r="4.4"
                    fill="#FFD426"
                    stroke="#1A1429"
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}
          </g>
        </svg>

        {/* Tactile Clickable Center Star Hub Button */}
        <button
          type="button"
          disabled={spinning || entries.length === 0}
          onClick={onRequestSpin}
          aria-label="Putar Crystal Wheel"
          className="absolute z-20 w-[72px] h-[72px] rounded-full border-[2.6px] border-[#1A1429] bg-gradient-to-br from-[#FFFFFF] via-[#EFEAFE] to-[#93D2FF] shadow-[0_5px_0_#3B1899,0_12px_24px_-6px_rgba(82,39,204,0.48)] flex flex-col items-center justify-center transition-transform cursor-pointer hover:scale-106 active:scale-94 disabled:opacity-75 disabled:cursor-not-allowed"
        >
          <span className="text-[#FFD426] text-base leading-none drop-shadow-[0_1px_1px_#1A1429]">✦</span>
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-[#5227CC] mt-0.5">
            {spinning ? '...' : 'PUTAR'}
          </span>
        </button>
      </div>
    </div>
  );
}

/**
 * 2. ARCANE GACHAPON — Crystal Capsule Dome with duration-scaled tumbling & split-open reveal!
 */
function ArcaneGachaponStage({
  entries,
  spinNonce,
  targetIndex,
  durationMs,
  spinning,
  winner,
  onSpinComplete,
  onRequestSpin,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const uid = useId().replace(/:/g, '');
  const [gachaPhase, setGachaPhase] = useState<'idle' | 'churning' | 'dropping' | 'opened'>('idle');
  const [dropDurationMs, setDropDurationMs] = useState(650);
  const [burstKey, setBurstKey] = useState(0);
  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;

  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('arcane-gachapon')
    );
    const churnMs = Math.max(620, Math.round(dur * 0.72));
    const dropMs = Math.max(380, dur - churnMs);
    setDropDurationMs(Math.min(880, dropMs));
    setGachaPhase('churning');

    const t1 = window.setTimeout(() => setGachaPhase('dropping'), churnMs);
    const t2 = window.setTimeout(() => {
      setGachaPhase('opened');
      setBurstKey((b) => b + 1);
      onCompleteRef.current();
    }, dur);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [spinNonce]);

  const capsules = [
    { cx: 76, cy: 118, fill: '#5227CC', delay: '0ms' },
    { cx: 112, cy: 124, fill: '#49A6F2', delay: '90ms' },
    { cx: 148, cy: 116, fill: '#FFD426', delay: '180ms' },
    { cx: 92, cy: 96, fill: '#7C5AF0', delay: '60ms' },
    { cx: 132, cy: 98, fill: '#93D2FF', delay: '140ms' },
    { cx: 68, cy: 96, fill: '#FFD426', delay: '210ms' },
    { cx: 156, cy: 94, fill: '#5227CC', delay: '110ms' },
    { cx: 112, cy: 76, fill: '#49A6F2', delay: '40ms' },
  ];

  const prizeColor =
    ORIAS_WHEEL_PALETTE[Math.max(0, targetIndex) % ORIAS_WHEEL_PALETTE.length].fill;
  const shownWinner = winner ?? entries[targetIndex] ?? null;

  return (
    <div className="relative flex flex-col items-center justify-center py-2 select-none min-h-[344px]">
      <WinnerEnergyBurst burstKey={burstKey} />

      <div className="relative w-[240px] sm:w-[266px] h-[310px] flex items-center justify-center">
        <svg
          viewBox="0 0 240 310"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_22px_32px_rgba(82,39,204,0.24)]"
        >
          <defs>
            <linearGradient id={`${uid}-body`} x1="40" y1="150" x2="200" y2="296" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D44EA" />
              <stop offset="55%" stopColor="#5227CC" />
              <stop offset="100%" stopColor="#3B1899" />
            </linearGradient>
            <radialGradient id={`${uid}-dome`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#E5F4FF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#C7D7FA" stopOpacity="0.55" />
            </radialGradient>
          </defs>

          <path
            d="M120 6 L124.2 16.8 L135 21 L124.2 25.2 L120 36 L115.8 25.2 L105 21 L115.8 16.8 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="2"
            className={gachaPhase === 'churning' ? 'orias-portal-spin-fast' : 'orias-mascot-bob'}
            style={{ transformOrigin: '120px 21px' }}
          />
          <rect x="86" y="34" width="68" height="14" rx="7" fill="#FFD426" stroke="#1A1429" strokeWidth="2.2" />

          <circle cx="120" cy="112" r="72" fill={`url(#${uid}-dome)`} stroke="#1A1429" strokeWidth="2.5" />

          {gachaPhase === 'churning' && (
            <circle
              cx="120"
              cy="112"
              r="58"
              stroke="#FFD426"
              strokeWidth="3"
              strokeDasharray="16 12"
              className="orias-portal-spin-fast"
              style={{ transformOrigin: '120px 112px' }}
            />
          )}

          {capsules.map((cap, idx) => (
            <g
              key={idx}
              className={gachaPhase === 'churning' ? 'orias-gacha-chaos' : ''}
              style={{
                transformOrigin: '120px 112px',
                animationDelay: cap.delay,
              }}
            >
              <circle cx={cap.cx} cy={cap.cy} r="15" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2" />
              <path
                d={`M ${cap.cx - 15} ${cap.cy} A 15 15 0 0 1 ${cap.cx + 15} ${cap.cy} Z`}
                fill={cap.fill}
                stroke="#1A1429"
                strokeWidth="2"
              />
              <circle cx={cap.cx - 5} cy={cap.cy - 6} r="2.4" fill="#FFFFFF" opacity="0.85" />
            </g>
          ))}

          <path d="M68 82 C74 62, 92 50, 110 48" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />

          <path
            d="M54 166 L186 166 L198 282 C199 292, 190 298, 178 298 L62 298 C50 298, 41 292, 42 282 Z"
            fill={`url(#${uid}-body)`}
            stroke="#1A1429"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="48" y="158" width="144" height="16" rx="8" fill="#93D2FF" stroke="#1A1429" strokeWidth="2.3" />
          <rect x="74" y="242" width="92" height="44" rx="14" fill="#1A1429" stroke="#93D2FF" strokeWidth="2" />

          <g
            onClick={() => !spinning && onRequestSpin?.()}
            className={`cursor-pointer ${gachaPhase === 'churning' ? 'orias-gacha-crank' : ''}`}
            style={{ transformOrigin: '120px 206px' }}
          >
            <circle cx="120" cy="206" r="24" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2.4" />
            <rect x="98" y="200" width="44" height="12" rx="6" fill="#FFD426" stroke="#1A1429" strokeWidth="2.2" />
            <circle cx="120" cy="206" r="5" fill="#5227CC" stroke="#1A1429" strokeWidth="1.6" />
          </g>
        </svg>

        {(gachaPhase === 'dropping' || gachaPhase === 'opened') && shownWinner && (
          <div className="absolute inset-x-0 bottom-4 flex flex-col items-center justify-center z-20">
            {gachaPhase === 'dropping' ? (
              <div
                className="orias-gacha-drop w-16 h-16 rounded-full border-[2.5px] border-[#1A1429] overflow-hidden shadow-[0_10px_22px_rgba(82,39,204,0.45)]"
                style={{ animationDuration: `${dropDurationMs}ms` }}
              >
                <div className="h-1/2" style={{ backgroundColor: prizeColor }} />
                <div className="h-1/2 bg-white" />
              </div>
            ) : (
              <div className="relative flex flex-col items-center">
                <div
                  className="orias-capsule-top w-20 h-9 rounded-t-full border-[2.4px] border-[#1A1429]"
                  style={{ backgroundColor: prizeColor }}
                />
                <div className="orias-stat-star-pop my-1 rounded-[16px] border-2 border-[#FFD426] bg-white px-5 py-2.5 shadow-[0_6px_0_rgba(255,212,38,0.55),0_18px_36px_-10px_rgba(82,39,204,0.5)] text-center">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#5227CC]">
                    ✦ KAPSUL TERPILIH
                  </p>
                  <p className="font-display text-lg font-extrabold text-[#1A1429] mt-0.5">
                    {shownWinner.label}
                  </p>
                </div>
                <div className="orias-capsule-bot w-20 h-9 rounded-b-full border-[2.4px] border-[#1A1429] bg-white" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const FAN_OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;

const SHUFFLE_RUNES = [
  { glyph: '✦', left: '12%', top: '18%', color: '#FFD426', delay: '0ms', size: 15 },
  { glyph: '☾', left: '84%', top: '20%', color: '#93D2FF', delay: '220ms', size: 16 },
  { glyph: '✧', left: '20%', top: '76%', color: '#7C5AF0', delay: '440ms', size: 14 },
  { glyph: '◈', left: '78%', top: '74%', color: '#FFD426', delay: '140ms', size: 13 },
  { glyph: '✦', left: '50%', top: '8%', color: '#49A6F2', delay: '320ms', size: 14 },
  { glyph: '✧', left: '8%', top: '48%', color: '#7C5AF0', delay: '500ms', size: 13 },
  { glyph: '✦', left: '92%', top: '48%', color: '#FFD426', delay: '180ms', size: 14 },
  { glyph: '☾', left: '34%', top: '84%', color: '#49A6F2', delay: '380ms', size: 13 },
  { glyph: '◈', left: '66%', top: '84%', color: '#7C5AF0', delay: '260ms', size: 12 },
] as const;

interface ShuffleCardPose {
  x: number;
  y: number;
  rot: number;
  scale: number;
  z: number;
  glow: number;
}

/**
 * 3. MYSTIC CARD DRAW — Mystical Tarot & Gacha Ritual with 3D Orbital Energy Shuffle,
 *    1-5 Card Selection Step, and Dedicated Interactive Card-Flip Reveal Step!
 */
function MysticCardDrawStage({
  entries,
  spinNonce,
  targetIndex,
  targetWinners,
  durationMs,
  drawCount = 1,
  onDrawCountChange,
  spinning,
  winners,
  onSpinComplete,
  onRequestSpin,
  onCancelRitual,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const effectiveDrawCount = clampCardDrawCount(drawCount, Math.max(1, entries.length));
  const [phase, setPhase] = useState<'idle' | 'shuffling' | 'picking' | 'revealing' | 'revealed'>('idle');
  const [shufflePoses, setShufflePoses] = useState<ShuffleCardPose[]>(() =>
    FAN_OFFSETS.map((off) => ({
      x: off * 10,
      y: Math.abs(off) * 2,
      rot: off * 3.2,
      scale: 0.96,
      z: 10 - Math.abs(off),
      glow: 0,
    }))
  );
  const [shuffleProgress, setShuffleProgress] = useState(0);
  const [selectedFanIndices, setSelectedFanIndices] = useState<number[]>([]);
  const [hoveredFanIdx, setHoveredFanIdx] = useState<number | null>(null);
  const [assignedCards, setAssignedCards] = useState<OriasSpinnerEntry[]>([]);
  const [flippedSlots, setFlippedSlots] = useState<number[]>([]);
  const [burstKey, setBurstKey] = useState(0);

  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;
  const assignedRef = useRef<OriasSpinnerEntry[]>([]);
  assignedRef.current = assignedCards;
  const selectedFanRef = useRef<number[]>([]);
  selectedFanRef.current = selectedFanIndices;
  const flippedSlotsRef = useRef<number[]>([]);
  flippedSlotsRef.current = flippedSlots;
  const completedDrawRef = useRef(false);
  const cascadeTimersRef = useRef<number[]>([]);
  const transitionTimerRef = useRef<number | null>(null);

  const clearPendingTimers = useCallback(() => {
    cascadeTimersRef.current.forEach((id) => window.clearTimeout(id));
    cascadeTimersRef.current = [];
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimers, [clearPendingTimers]);

  // Trigger dramatic 60fps mystical orbital shuffle whenever spinNonce increments
  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    clearPendingTimers();

    const resolvedTargets =
      targetWinners && targetWinners.length > 0
        ? [...targetWinners]
        : entries[targetIndex]
          ? [entries[targetIndex]]
          : entries.slice(0, 1);

    setAssignedCards(resolvedTargets);
    assignedRef.current = resolvedTargets;
    setSelectedFanIndices([]);
    selectedFanRef.current = [];
    setFlippedSlots([]);
    flippedSlotsRef.current = [];
    completedDrawRef.current = false;
    setHoveredFanIdx(null);
    setPhase('shuffling');

    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('mystic-card-draw')
    );
    const weaveCycles = Math.max(2, Math.round(dur / 740));
    const startTs = performance.now();
    let rafId = 0;

    const animateShuffle = (now: number) => {
      const t = Math.min(1, (now - startTs) / dur);
      setShuffleProgress(t);

      const poses: ShuffleCardPose[] = FAN_OFFSETS.map((off, idx) => {
        const fanTargetX = off * 42;
        const fanTargetY = Math.abs(off) * Math.abs(off) * 3.4 + 4;
        const fanTargetRot = off * 8.2;

        if (t < 0.24) {
          // Sub-phase A: Mystical levitation & twin butterfly split
          const p = t / 0.24;
          const ease = 1 - Math.pow(1 - p, 3);
          const side = idx % 2 === 0 ? -1 : 1;
          return {
            x: side * ease * (76 + (idx % 3) * 14),
            y: -ease * 22 + Math.sin(p * Math.PI + idx) * 14,
            rot: side * ease * (18 + idx * 2.5),
            scale: 0.94 + ease * 0.08,
            z: 12 + idx,
            glow: ease,
          };
        }

        if (t < 0.82) {
          // Sub-phase B: Playful cosmic Figure-8 orbital weave & riffle crossings
          const p = (t - 0.24) / 0.58;
          const theta = p * Math.PI * 2 * weaveCycles + idx * ((Math.PI * 2) / FAN_OFFSETS.length);
          const orbitRadiusX = 112 + Math.sin(p * Math.PI * 3 + idx) * 18;
          const orbitRadiusY = 34 + Math.cos(p * Math.PI * 4 + idx) * 12;
          const x = Math.sin(theta) * orbitRadiusX;
          const y = Math.sin(theta * 2) * orbitRadiusY - 12;
          const depth = Math.cos(theta);
          return {
            x,
            y,
            rot: Math.sin(theta) * 26 + Math.cos(theta * 2) * 8,
            scale: 0.86 + (depth + 1) * 0.12,
            z: Math.round(20 + depth * 12),
            glow: 0.75 + 0.25 * Math.sin(theta * 2),
          };
        }

        // Sub-phase C: Graceful luminous unfurl right into the curved 7-card Tarot fan!
        const p = (t - 0.82) / 0.18;
        const ease = 1 - Math.pow(1 - p, 3);
        const startTheta = Math.PI * 2 * weaveCycles + idx * ((Math.PI * 2) / FAN_OFFSETS.length);
        const fromX = Math.sin(startTheta) * 112;
        const fromY = Math.sin(startTheta * 2) * 34 - 12;
        const fromRot = Math.sin(startTheta) * 26;
        return {
          x: fromX + (fanTargetX - fromX) * ease,
          y: fromY + (fanTargetY - fromY) * ease,
          rot: fromRot + (fanTargetRot - fromRot) * ease,
          scale: 0.94 + 0.06 * ease,
          z: 10 + idx,
          glow: 1 - ease * 0.65,
        };
      });

      setShufflePoses(poses);

      if (t < 1) {
        rafId = window.requestAnimationFrame(animateShuffle);
      } else {
        setPhase('picking');
      }
    };

    rafId = window.requestAnimationFrame(animateShuffle);
    return () => window.cancelAnimationFrame(rafId);
  }, [spinNonce]);

  const targetPickCount = Math.max(1, assignedCards.length || effectiveDrawCount);

  const enterRevealStep = useCallback(() => {
    clearPendingTimers();
    flippedSlotsRef.current = [];
    completedDrawRef.current = false;
    setFlippedSlots([]);
    setPhase('revealing');
  }, [clearPendingTimers]);

  const handleToggleFanCard = (fanIdx: number) => {
    if (phase !== 'picking') return;
    const prev = selectedFanRef.current;
    if (prev.includes(fanIdx)) {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      const next = prev.filter((i) => i !== fanIdx);
      selectedFanRef.current = next;
      setSelectedFanIndices(next);
      return;
    }
    if (prev.length >= targetPickCount) return;
    const next = [...prev, fanIdx];
    selectedFanRef.current = next;
    setSelectedFanIndices(next);
    if (next.length === targetPickCount) {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        flippedSlotsRef.current = [];
        completedDrawRef.current = false;
        setFlippedSlots([]);
        setPhase('revealing');
      }, 440);
    }
  };

  const handleAutoPickRemaining = () => {
    if (phase !== 'picking') return;
    const prev = selectedFanRef.current;
    const available = FAN_OFFSETS.map((_, i) => i).filter((i) => !prev.includes(i));
    const needed = targetPickCount - prev.length;
    const shuffledAvail = [...available].sort(() => Math.random() - 0.5);
    const next = [...prev, ...shuffledAvail.slice(0, needed)];
    selectedFanRef.current = next;
    setSelectedFanIndices(next);
    if (next.length >= targetPickCount) {
      clearPendingTimers();
      transitionTimerRef.current = window.setTimeout(() => {
        flippedSlotsRef.current = [];
        completedDrawRef.current = false;
        setFlippedSlots([]);
        setPhase('revealing');
      }, 360);
    }
  };

  const handleFlipSlot = useCallback((slotIdx: number) => {
    const prev = flippedSlotsRef.current;
    if (prev.includes(slotIdx)) return;
    const next = [...prev, slotIdx];
    flippedSlotsRef.current = next;
    setFlippedSlots(next);

    if (
      !completedDrawRef.current &&
      next.length >= assignedRef.current.length &&
      assignedRef.current.length > 0
    ) {
      completedDrawRef.current = true;
      const finishTimer = window.setTimeout(() => {
        setPhase('revealed');
        setBurstKey((b) => b + 1);
        onCompleteRef.current(assignedRef.current);
      }, 460);
      cascadeTimersRef.current.push(finishTimer);
    }
  }, []);

  const handleFlipAllRemaining = () => {
    if (phase !== 'revealing') return;
    const unflipped = assignedCards
      .map((_, idx) => idx)
      .filter((idx) => !flippedSlots.includes(idx));
    unflipped.forEach((slotIdx, order) => {
      const id = window.setTimeout(() => {
        handleFlipSlot(slotIdx);
      }, order * 230);
      cascadeTimersRef.current.push(id);
    });
  };

  const handleBackToPicking = () => {
    if (phase !== 'revealing' || flippedSlots.length > 0) return;
    clearPendingTimers();
    selectedFanRef.current = [];
    setSelectedFanIndices([]);
    setPhase('picking');
  };

  const handleResetRitual = () => {
    clearPendingTimers();
    selectedFanRef.current = [];
    flippedSlotsRef.current = [];
    completedDrawRef.current = false;
    setPhase('idle');
    setSelectedFanIndices([]);
    setFlippedSlots([]);
    onCancelRitual?.();
  };

  const displayCards =
    phase === 'revealed' && winners && winners.length > 0 ? winners : assignedCards;
  const activeStepNumber =
    phase === 'idle'
      ? 0
      : phase === 'shuffling'
        ? 1
        : phase === 'picking'
          ? 2
          : phase === 'revealing'
            ? 3
            : 4;

  const isCompactCards = displayCards.length >= 4;

  return (
    <div
      className="relative w-full flex flex-col items-center justify-center py-2 gap-3 select-none"
      style={{ perspective: '1100px' }}
    >
      <WinnerEnergyBurst burstKey={burstKey} />

      {/* TOP BAR: Card Draw Count (1..5) + Tarot Spread Hint */}
      <div className="w-full max-w-[460px] flex flex-col items-center gap-2 z-20">
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#DCE6F7] bg-white/90 px-2.5 py-1.5 shadow-[0_3px_0_rgba(147,210,255,0.28)]">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#545A6E] px-1.5">
            Tarik Kartu:
          </span>
          {[1, 2, 3, 4, 5].map((count) => {
            const disabled =
              (phase !== 'idle' && phase !== 'revealed') || entries.length < count;
            const active = effectiveDrawCount === count;
            return (
              <button
                key={count}
                type="button"
                disabled={disabled}
                onClick={() => onDrawCountChange?.(count)}
                className={`w-7 h-7 rounded-full font-mono text-xs font-extrabold transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                  active
                    ? 'bg-gradient-to-b from-[#6D44EA] to-[#5227CC] text-white shadow-[0_2px_0_#3B1899] scale-105'
                    : 'bg-[#F4F7FE] text-[#454D66] hover:bg-[#EFEAFE] hover:text-[#5227CC]'
                }`}
                aria-label={`Tarik ${count} kartu`}
              >
                {count}
              </button>
            );
          })}
        </div>

        {/* 3-Step Mystical Ritual Progress Indicator */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[10px] font-mono font-bold">
          {[
            { step: 1, label: '1. Kocok Energi' },
            {
              step: 2,
              label:
                phase === 'picking'
                  ? `2. Pilih (${selectedFanIndices.length}/${targetPickCount})`
                  : `2. Pilih ${effectiveDrawCount} Kartu`,
            },
            {
              step: 3,
              label:
                phase === 'revealing'
                  ? `3. Buka (${flippedSlots.length}/${displayCards.length})`
                  : '3. Buka Kartu',
            },
          ].map((item, idx) => {
            const isCurrent = activeStepNumber === item.step;
            const isDone = activeStepNumber > item.step;
            return (
              <div key={item.step} className="flex items-center gap-1.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 border transition-all ${
                    isCurrent
                      ? 'border-[#FFD426] bg-[#5227CC] text-white shadow-[0_0_14px_rgba(255,212,38,0.45)]'
                      : isDone
                        ? 'border-[#93D2FF] bg-[#E8F5FF] text-[#0A549E]'
                        : 'border-[#E2E8F5] bg-white/75 text-[#7C86A2]'
                  }`}
                >
                  {isDone ? '✦ ' : ''}
                  {item.label}
                </span>
                {idx < 2 && <span className="text-[#B8C4DC]">›</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* MAIN ENCHANTED TAROT ALTAR STAGE */}
      <div className="relative w-full max-w-[490px] min-h-[296px] rounded-[24px] border border-[#DCE6F7]/90 bg-[radial-gradient(circle_at_50%_46%,rgba(239,234,254,0.88)_0%,rgba(232,245,255,0.65)_48%,rgba(255,255,255,0.95)_100%)] overflow-hidden flex flex-col items-center justify-center px-3 py-4">
        {/* Sacred Arcane Constellation Circle Backdrop */}
        <svg
          viewBox="0 0 360 280"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
        >
          <defs>
            <radialGradient id="orias-tarot-aura" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={phase === 'shuffling' ? '#FFD426' : '#7C5AF0'}
                stopOpacity={phase === 'shuffling' ? '0.32' : '0.16'}
              />
              <stop
                offset="55%"
                stopColor="#49A6F2"
                stopOpacity={phase === 'shuffling' ? '0.2' : '0.09'}
              />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="180" cy="140" r="128" fill="url(#orias-tarot-aura)" />

          {/* Outer Rotating Sacred Star Ring */}
          <g
            className={
              phase === 'shuffling' ? 'orias-portal-spin-fast' : 'orias-portal-spin-slow'
            }
            style={{ transformOrigin: '180px 140px' }}
          >
            <circle
              cx="180"
              cy="140"
              r="116"
              stroke={phase === 'shuffling' ? '#5227CC' : '#93D2FF'}
              strokeWidth="1.6"
              strokeDasharray="6 8"
              opacity="0.7"
            />
            <polygon
              points="180,30 274,194 86,194"
              stroke="#7C5AF0"
              strokeWidth="1"
              opacity={phase === 'shuffling' ? '0.45' : '0.2'}
            />
            <polygon
              points="180,250 274,86 86,86"
              stroke="#49A6F2"
              strokeWidth="1"
              opacity={phase === 'shuffling' ? '0.45' : '0.2'}
            />
          </g>

          {/* Inner Counter-Rotating Citrine Halo */}
          <g
            className={
              phase === 'shuffling'
                ? 'orias-portal-spin-reverse-fast'
                : 'orias-portal-spin-reverse'
            }
            style={{ transformOrigin: '180px 140px' }}
          >
            <circle
              cx="180"
              cy="140"
              r="82"
              stroke="#FFD426"
              strokeWidth={phase === 'shuffling' ? '2.4' : '1.4'}
              strokeDasharray="12 10"
              opacity={phase === 'shuffling' ? '0.92' : '0.45'}
            />
            <circle cx="180" cy="58" r="3.5" fill="#FFD426" />
            <circle cx="180" cy="222" r="3.5" fill="#49A6F2" />
            <circle cx="98" cy="140" r="3" fill="#7C5AF0" />
            <circle cx="262" cy="140" r="3" fill="#FFD426" />
          </g>
        </svg>

        {/* Floating Mystical Runes & Rising Energy Sparks */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {SHUFFLE_RUNES.map((rune, i) => (
            <span
              key={i}
              className={
                phase === 'shuffling'
                  ? 'orias-tarot-energy-wisp absolute font-bold'
                  : 'orias-mascot-bob absolute font-bold opacity-55'
              }
              style={{
                left: rune.left,
                top: rune.top,
                color: rune.color,
                fontSize: rune.size,
                animationDelay: rune.delay,
                textShadow: `0 0 10px ${rune.color}`,
              }}
            >
              {rune.glyph}
            </span>
          ))}
        </div>

        {/* PHASE 1 (IDLE) & PHASE 2 (SHUFFLING) & PHASE 3 (PICKING): 7-Card Arcane Deck / Fan */}
        {(phase === 'idle' || phase === 'shuffling' || phase === 'picking') && (
          <div className="relative w-full h-[228px] flex items-center justify-center z-10">
            {FAN_OFFSETS.map((off, idx) => {
              const isSelected = selectedFanIndices.includes(idx);
              const selectionOrder = selectedFanIndices.indexOf(idx);
              const isHovered = hoveredFanIdx === idx && phase === 'picking';

              let cardTransform: string;
              let cardZ: number;

              if (phase === 'shuffling') {
                const pose = shufflePoses[idx] ?? {
                  x: 0,
                  y: 0,
                  rot: 0,
                  scale: 1,
                  z: 10,
                  glow: 0.8,
                };
                cardTransform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) rotate(${pose.rot.toFixed(1)}deg) scale(${pose.scale.toFixed(3)})`;
                cardZ = pose.z;
              } else if (phase === 'picking') {
                const fanX = off * 42;
                const fanY = Math.abs(off) * Math.abs(off) * 3.4 + 4;
                const fanRot = off * 8.2;
                const liftY = isSelected ? -28 : isHovered ? -18 : 0;
                const scale = isSelected ? 1.09 : isHovered ? 1.07 : 1;
                cardTransform = `translate3d(${fanX}px, ${fanY + liftY}px, 0) rotate(${isSelected ? fanRot * 0.45 : fanRot}deg) scale(${scale})`;
                cardZ = isSelected ? 35 + selectionOrder : isHovered ? 32 : 12 + idx;
              } else {
                // Idle gently fanned mystic deck
                cardTransform = `translate3d(${off * 13}px, ${Math.abs(off) * 2.5}px, 0) rotate(${off * 3.8}deg) scale(0.96)`;
                cardZ = 10 + idx;
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={phase === 'shuffling'}
                  onMouseEnter={() => phase === 'picking' && setHoveredFanIdx(idx)}
                  onMouseLeave={() => setHoveredFanIdx((h) => (h === idx ? null : h))}
                  onClick={() => {
                    if (phase === 'idle') {
                      onRequestSpin?.();
                    } else if (phase === 'picking') {
                      handleToggleFanCard(idx);
                    }
                  }}
                  aria-label={
                    phase === 'picking'
                      ? isSelected
                        ? `Batalkan pilihan kartu ${idx + 1}`
                        : `Pilih kartu misteri ${idx + 1}`
                      : 'Mulai kocok kartu mistis'
                  }
                  className={`absolute w-[98px] sm:w-[110px] h-[146px] sm:h-[162px] rounded-[16px] text-left focus:outline-none ${
                    phase === 'shuffling'
                      ? 'cursor-default'
                      : 'cursor-pointer transition-all duration-300 ease-out'
                  }`}
                  style={{
                    zIndex: cardZ,
                    transform: cardTransform,
                  }}
                >
                  {/* Golden Roman Order Badge When Selected */}
                  {isSelected && (
                    <span className="orias-stat-star-pop absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-full border-2 border-[#1A1429] bg-[#FFD426] font-mono text-xs font-extrabold text-[#1A1429] shadow-[0_3px_10px_rgba(255,212,38,0.7)]">
                      {ROMAN_CARD_NUMERALS[selectionOrder] ?? selectionOrder + 1}
                    </span>
                  )}

                  {/* Ornate Tarot Card Back */}
                  <div
                    className={`relative w-full h-full rounded-[16px] border-2 p-2 flex items-center justify-center transition-shadow ${
                      isSelected
                        ? 'border-[#FFD426] bg-gradient-to-br from-[#7C5AF0] via-[#5227CC] to-[#231059] shadow-[0_0_24px_rgba(255,212,38,0.68),0_14px_26px_-10px_rgba(82,39,204,0.6)]'
                        : isHovered
                          ? 'border-[#93D2FF] bg-gradient-to-br from-[#6D44EA] via-[#5227CC] to-[#26125E] shadow-[0_0_20px_rgba(73,166,242,0.58),0_14px_24px_-10px_rgba(82,39,204,0.5)]'
                          : phase === 'shuffling'
                            ? 'border-[#FFD426]/85 bg-gradient-to-br from-[#6D44EA] via-[#5227CC] to-[#26125E] shadow-[0_0_18px_rgba(124,90,240,0.55)]'
                            : 'border-[#1A1429] bg-gradient-to-br from-[#6D44EA] via-[#5227CC] to-[#26125E] shadow-[0_10px_22px_-10px_rgba(82,39,204,0.46)]'
                    }`}
                  >
                    {/* Inner Mystic Geometric Crest */}
                    <div className="w-full h-full rounded-[10px] border border-[#FFD426]/70 bg-[radial-gradient(circle_at_50%_45%,rgba(147,210,255,0.28),transparent_72%)] flex flex-col items-center justify-between py-2.5 px-1.5">
                      <span className="text-[9px] text-[#93D2FF] tracking-widest">☾ ✦ ☽</span>
                      <div className="relative flex items-center justify-center">
                        <span className="absolute w-10 h-10 rounded-full border border-[#FFD426]/45" />
                        <span className="text-[#FFD426] text-2xl leading-none drop-shadow-[0_0_10px_rgba(255,212,38,0.9)]">
                          ✦
                        </span>
                      </div>
                      <span className="font-mono text-[8px] font-bold tracking-[0.22em] text-[#E5F4FF]/90">
                        ORIAS
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* PHASE 4 (REVEALING) & PHASE 5 (REVEALED): Dedicated Chosen-Cards Altar! */}
        {(phase === 'revealing' || phase === 'revealed') && (
          <div className="relative w-full py-2 flex flex-wrap items-center justify-center gap-3 z-10">
            {displayCards.map((card, slotIdx) => {
              const isFlipped = phase === 'revealed' || flippedSlots.includes(slotIdx);
              const roman = ROMAN_CARD_NUMERALS[slotIdx] ?? `${slotIdx + 1}`;
              const spreadLabel = getCardSpreadSlotLabel(slotIdx, displayCards.length);

              return (
                <div
                  key={`${card.id}-${slotIdx}`}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#5227CC] bg-white/90 border border-[#D4C5FC] rounded-full px-2 py-0.5">
                    {roman} · {spreadLabel}
                  </span>

                  <button
                    type="button"
                    disabled={isFlipped}
                    onClick={() => handleFlipSlot(slotIdx)}
                    aria-label={
                      isFlipped
                        ? `Kartu ${roman}: ${card.label}`
                        : `Buka kartu ${roman} (${spreadLabel})`
                    }
                    className={`relative ${
                      isCompactCards
                        ? 'w-[104px] sm:w-[114px] h-[152px] sm:h-[164px]'
                        : 'w-[126px] sm:w-[138px] h-[182px] sm:h-[196px]'
                    } focus:outline-none ${
                      isFlipped
                        ? 'cursor-default'
                        : 'cursor-pointer hover:-translate-y-2 transition-transform duration-300'
                    }`}
                    style={{ perspective: '900px' }}
                  >
                    <MiniCardBurst active={isFlipped} />

                    {/* 3D Flipper Container */}
                    <div
                      className="relative w-full h-full transition-transform duration-700"
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      }}
                    >
                      {/* CLOSED FACE (Waiting for user tap to open!) */}
                      <div
                        className="absolute inset-0 rounded-[18px] border-2 border-[#FFD426] bg-gradient-to-br from-[#7C5AF0] via-[#5227CC] to-[#231059] p-2 shadow-[0_0_22px_rgba(255,212,38,0.45),0_12px_24px_-10px_rgba(82,39,204,0.52)] flex items-center justify-center"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        <div className="w-full h-full rounded-[11px] border border-[#FFD426]/80 bg-[radial-gradient(circle_at_50%_45%,rgba(147,210,255,0.28),transparent_72%)] flex flex-col items-center justify-between py-3 px-2">
                          <span className="font-mono text-[10px] font-extrabold text-[#FFD426]">
                            {roman}
                          </span>
                          <span className="orias-mascot-bob text-3xl text-[#FFD426] drop-shadow-[0_0_12px_rgba(255,212,38,0.9)]">
                            ✦
                          </span>
                          <span className="rounded-full bg-white/15 border border-white/25 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-white">
                            Ketuk Buka
                          </span>
                        </div>
                      </div>

                      {/* REVEALED RADIANT FRONT FACE */}
                      <div
                        className="absolute inset-0 rounded-[18px] border-2 border-[#FFD426] bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF2] to-[#EFEAFE] p-2.5 shadow-[0_6px_0_rgba(255,212,38,0.52),0_18px_32px_-12px_rgba(82,39,204,0.45)] flex flex-col items-center justify-between text-center"
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                      >
                        <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#5227CC]">
                          ✦ {roman}
                        </span>
                        <div className="space-y-1.5 px-0.5">
                          <span className="inline-flex w-8 h-8 rounded-full bg-gradient-to-br from-[#5227CC] via-[#49A6F2] to-[#FFD426] items-center justify-center text-white text-sm shadow-xs">
                            ✦
                          </span>
                          <p
                            className={`font-display ${
                              isCompactCards ? 'text-xs' : 'text-sm'
                            } font-extrabold text-[#1A1429] leading-snug break-words`}
                          >
                            {card.label}
                          </p>
                        </div>
                        <span className="font-mono text-[8px] font-bold text-[#8F6E00]">
                          ★ ★ ★
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* INTERACTIVE CONTEXTUAL PROMPT & STEP CONTROLS AT BOTTOM OF ALTAR */}
        <div className="relative z-20 mt-2 flex flex-wrap items-center justify-center gap-2 text-center">
          {phase === 'idle' && (
            <p className="font-mono text-[11px] font-semibold text-[#545A6E]">
              Klik dek atau tombol di bawah untuk memulai ritual kocok ({effectiveDrawCount} kartu ·{' '}
              {getCardSpreadSlotLabel(0, effectiveDrawCount)}
              {effectiveDrawCount > 1 ? ' …' : ''})
            </p>
          )}

          {phase === 'shuffling' && (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#5227CC]/95 px-3.5 py-1 text-[11px] font-mono font-bold text-white shadow-sm">
              <span className="text-[#FFD426]">✦</span>
              <span>
                Menyelaraskan energi kartu... {Math.round(shuffleProgress * 100)}%
              </span>
            </div>
          )}

          {phase === 'picking' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-white/95 border border-[#D4C5FC] px-3 py-1 text-[11px] font-bold text-[#1A1429]">
                Pilih <strong className="text-[#5227CC]">{targetPickCount}</strong> kartu (
                {selectedFanIndices.length}/{targetPickCount})
              </span>
              {selectedFanIndices.length < targetPickCount ? (
                <button
                  type="button"
                  onClick={handleAutoPickRemaining}
                  className="rounded-full bg-[#FFF7D1] border border-[#FFD426] px-3 py-1 text-[11px] font-extrabold text-[#6E5300] hover:bg-[#FFEFA3] transition-colors cursor-pointer"
                >
                  Pilihkan Acak ✦
                </button>
              ) : (
                <button
                  type="button"
                  onClick={enterRevealStep}
                  className="rounded-full bg-[#FFD426] border border-[#1A1429] px-3.5 py-1 text-[11px] font-extrabold text-[#1A1429] shadow-[0_2px_0_#1A1429] cursor-pointer"
                >
                  Lanjut Buka Kartu ✦
                </button>
              )}
              <button
                type="button"
                onClick={handleResetRitual}
                className="text-[11px] font-bold text-[#7C86A2] hover:text-[#5227CC] px-1.5 cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}

          {phase === 'revealing' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-white/95 border border-[#FFD426] px-3 py-1 text-[11px] font-bold text-[#1A1429]">
                Ketuk kartu untuk membuka ({flippedSlots.length}/{displayCards.length})
              </span>
              <button
                type="button"
                onClick={handleFlipAllRemaining}
                className="rounded-full bg-gradient-to-b from-[#6D44EA] to-[#5227CC] px-3.5 py-1 text-[11px] font-extrabold text-white shadow-[0_2px_0_#3B1899] hover:brightness-110 transition-all cursor-pointer"
              >
                ✦ Buka Semua Sekaligus
              </button>
              {flippedSlots.length === 0 && (
                <button
                  type="button"
                  onClick={handleBackToPicking}
                  className="text-[11px] font-bold text-[#5227CC] hover:underline px-1.5 cursor-pointer"
                >
                  ← Pilih Ulang
                </button>
              )}
            </div>
          )}

          {phase === 'revealed' && (
            <p className="font-mono text-[11px] font-bold text-[#5227CC]">
              ✦ Semua {displayCards.length} kartu takdir telah terbuka!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * 4. LUCKY REEL — Crystal Prism Slot Drum with duration-scaled strip length & elastic braking!
 */
function LuckyReelStage({
  entries,
  spinNonce,
  targetIndex,
  durationMs,
  spinning,
  onSpinComplete,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const ITEM_H = 68;
  const VISIBLE_ROWS = 3;

  const [reelItems, setReelItems] = useState<OriasSpinnerEntry[]>(() => {
    const safe = entries.length > 0 ? entries : [{ id: 'empty', label: 'Tambah Pilihan' }];
    return Array.from({ length: 32 }, (_, i) => safe[i % safe.length]);
  });
  const [offsetY, setOffsetY] = useState(0);
  const [animateCss, setAnimateCss] = useState(false);
  const [transitionSec, setTransitionSec] = useState(3.25);
  const [burstKey, setBurstKey] = useState(0);

  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;

  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    if (entries.length === 0) return;

    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('lucky-reel')
    );
    const landIndex = Math.min(78, Math.max(20, Math.round((dur / 1000) * 8.5)));
    const totalLen = landIndex + 6;
    const winnerEntry = entries[targetIndex] ?? entries[0];
    const built = Array.from({ length: totalLen }, (_, idx) => {
      if (idx === landIndex) return winnerEntry;
      return entries[(idx * 7 + spinNonce * 3) % entries.length];
    });

    setTransitionSec(Math.max(0.7, (dur - 90) / 1000));
    setAnimateCss(false);
    setReelItems(built);
    setOffsetY(0);

    const raf1 = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setAnimateCss(true);
        setOffsetY((landIndex - 1) * ITEM_H);
      });
    });

    const doneTimer = window.setTimeout(() => {
      setBurstKey((b) => b + 1);
      onCompleteRef.current();
    }, dur);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.clearTimeout(doneTimer);
    };
  }, [spinNonce]);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[344px] py-4 select-none">
      <WinnerEnergyBurst burstKey={burstKey} />

      <div className="relative w-full max-w-[380px] rounded-[26px] border-[2.5px] border-[#1A1429] bg-gradient-to-br from-[#271852] via-[#1C133B] to-[#12264A] p-4 shadow-[0_9px_0_rgba(82,39,204,0.28),0_26px_46px_-18px_rgba(26,20,41,0.52)]">
        <div className="flex items-center justify-center gap-3 pb-3">
          {['#FFD426', '#49A6F2', '#93D2FF', '#FFD426', '#7C5AF0'].map((c, i) => (
            <span
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${spinning ? 'orias-colon-pulse' : ''}`}
              style={{
                backgroundColor: c,
                boxShadow: `0 0 10px ${c}`,
                animationDelay: `${i * 120}ms`,
              }}
            />
          ))}
        </div>

        <div
          className="relative rounded-[18px] border-2 border-[#93D2FF]/65 bg-white overflow-hidden"
          style={{ height: ITEM_H * VISIBLE_ROWS }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 z-30 text-[#FFD426] text-lg drop-shadow-[0_1px_2px_#1A1429]"
          >
            ▶
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 z-30 text-[#FFD426] text-lg drop-shadow-[0_1px_2px_#1A1429]"
          >
            ◀
          </span>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 border-y-2 border-[#FFD426] bg-[#FFF8D4]/30"
            style={{ height: ITEM_H }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 z-20 bg-gradient-to-b from-[#1A1429]/24 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-20 bg-gradient-to-t from-[#1A1429]/24 to-transparent"
          />

          <div
            style={{
              transform: `translateY(-${offsetY}px)`,
              transition: animateCss
                ? `transform ${transitionSec.toFixed(2)}s cubic-bezier(0.11, 0.92, 0.22, 1.02)`
                : 'none',
            }}
          >
            {reelItems.map((item, idx) => {
              const pal = ORIAS_WHEEL_PALETTE[idx % ORIAS_WHEEL_PALETTE.length];
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className="flex items-center justify-center px-8 gap-2.5"
                  style={{ height: ITEM_H }}
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: pal.fill }}
                  />
                  <span className="font-display text-lg sm:text-xl font-extrabold text-[#1A1429] truncate">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

interface VortexParticle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  tiltPhase: number;
  color: string;
}

/**
 * 5. CRYSTAL VORTEX DRAW — Fluid 60fps Canvas Astral Gravity Vortex with Logarithmic Nebula Ribbons,
 *    Comet Stardust Trails, 3D Precessing Crystal Entry Orbs, Singularity Compression & Supernova Ejection!
 */
function CrystalVortexDrawStage({
  entries,
  spinNonce,
  targetIndex,
  durationMs,
  spinning,
  winner,
  onSpinComplete,
  onRequestSpin,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [vortexPhase, setVortexPhase] = useState<'idle' | 'cyclone' | 'ascended'>('idle');
  const [burstKey, setBurstKey] = useState(0);

  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;

  // Live animation state inside ref so 60fps canvas never drops frames or restarts on re-render
  const spinAnimRef = useRef({
    active: false,
    startTs: 0,
    duration: 3800,
    completed: false,
    supernovaFlash: 0,
    shockwaveRadius: 0,
    winnerOrbIdx: 0,
  });

  // Prepare up to 8 visible orbiting crystal entry orbs (always including the active target!)
  const orbEntries = useMemo(() => {
    const base = entries.length > 0 ? entries : [{ id: 'o1', label: 'Orias ✦' }];
    const slice = base.slice(0, 8);
    const winEntry = base[targetIndex];
    if (winEntry && !slice.some((e) => e.id === winEntry.id)) {
      slice[slice.length - 1] = winEntry;
    }
    return slice.map((entry, idx) => {
      const pal = ORIAS_WHEEL_PALETTE[idx % ORIAS_WHEEL_PALETTE.length];
      return {
        id: entry.id,
        label: entry.label.length > 10 ? `${entry.label.slice(0, 9)}…` : entry.label,
        fill: entry.color ?? pal.fill,
        textColor: entry.color ? '#FFFFFF' : pal.textColor,
      };
    });
  }, [entries, targetIndex]);

  const orbEntriesRef = useRef(orbEntries);
  orbEntriesRef.current = orbEntries;

  // Trigger spin surge whenever spinNonce increments
  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('crystal-vortex-draw')
    );
    const winnerId = entries[targetIndex]?.id;
    const foundIdx = orbEntriesRef.current.findIndex((o) => o.id === winnerId);

    spinAnimRef.current = {
      active: true,
      startTs: performance.now(),
      duration: dur,
      completed: false,
      supernovaFlash: 0,
      shockwaveRadius: 0,
      winnerOrbIdx: foundIdx >= 0 ? foundIdx : 0,
    };
    setVortexPhase('cyclone');
  }, [spinNonce]);

  // Continuous 60fps Fluid Astral Vortex Canvas Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 360;
    const H = 316;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    const cx = W / 2;
    const cy = H * 0.56;
    const colors = ['#5227CC', '#7C5AF0', '#49A6F2', '#93D2FF', '#FFD426'];

    const particles: VortexParticle[] = Array.from({ length: 74 }, (_, i) => ({
      angle: (i / 74) * Math.PI * 2 + (i % 5) * 0.4,
      radius: 24 + ((i * 37) % 136),
      speed: 0.55 + ((i * 19) % 100) / 110,
      size: 1.5 + (i % 4) * 0.85,
      tiltPhase: (i * 0.73) % (Math.PI * 2),
      color: colors[i % colors.length],
    }));

    // Trail history per orbiting entry orb
    const orbTrails: Array<Array<{ x: number; y: number }>> = Array.from(
      { length: 8 },
      () => []
    );

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let vortexAngle = 0;
    let lastTs = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.008, (now - lastTs) / 1000));
      lastTs = now;

      const anim = spinAnimRef.current;
      let progress = 0;
      let energy = 0; // 0 = gentle idle, 1 = peak singularity whirl
      let compression = 0; // 0..1 inward gravity pull
      let scatter = 0; // 0..1 post-supernova outward release

      if (anim.active) {
        progress = Math.min(1, (now - anim.startTs) / anim.duration);
        if (progress < 0.64) {
          // Phase 1: Organic spiral acceleration surge
          const p = progress / 0.64;
          energy = p * p * (3 - 2 * p);
          compression = p * 0.35;
        } else if (progress < 0.91) {
          // Phase 2: Singularity Gravity Pull & High-Energy Compression
          const p = (progress - 0.64) / 0.27;
          energy = 1 + p * 0.65;
          compression = 0.35 + p * 0.62;
        } else {
          // Phase 3: Prism Supernova Flash & Release!
          const p = (progress - 0.91) / 0.09;
          energy = Math.max(0.2, 1.65 * (1 - p));
          compression = Math.max(0, 0.97 * (1 - p));
          scatter = p;
          anim.supernovaFlash = Math.sin(p * Math.PI);
          anim.shockwaveRadius = p * 175;
        }

        if (progress >= 1 && !anim.completed) {
          anim.completed = true;
          anim.active = false;
          setVortexPhase('ascended');
          setBurstKey((b) => b + 1);
          onCompleteRef.current();
        }
      } else if (anim.shockwaveRadius > 0 && anim.shockwaveRadius < 190) {
        anim.shockwaveRadius += dt * 160;
        anim.supernovaFlash = Math.max(0, anim.supernovaFlash - dt * 2.5);
      }

      const angularVel = (0.72 + energy * 5.4) * dt;
      vortexAngle += angularVel;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      // 1. Deep Luminous Nebula Aura Glow
      const auraR = 148 + Math.sin(now * 0.0024) * 10 + energy * 18;
      const auraGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, auraR);
      auraGrad.addColorStop(
        0,
        energy > 0.7 ? 'rgba(255, 212, 38, 0.48)' : 'rgba(124, 90, 240, 0.34)'
      );
      auraGrad.addColorStop(0.45, 'rgba(73, 166, 242, 0.22)');
      auraGrad.addColorStop(0.8, 'rgba(82, 39, 204, 0.09)');
      auraGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
      ctx.fill();

      // Perspective squash oscillates organically so the vortex breathes & tilts fluidly!
      const tiltY = 0.44 + Math.sin(now * 0.0018) * 0.05 + energy * 0.08;

      // 2. Three Flowing Organic Logarithmic Spiral Energy Ribbons
      const armColors = [
        { stroke: 'rgba(82, 39, 204, 0.56)', width: 3.4 },
        { stroke: 'rgba(73, 166, 242, 0.64)', width: 2.8 },
        { stroke: 'rgba(255, 212, 38, 0.68)', width: 2.3 },
      ];
      armColors.forEach((arm, armIdx) => {
        const armOffset = (armIdx * Math.PI * 2) / 3;
        ctx.beginPath();
        const steps = 42;
        for (let s = 0; s <= steps; s += 1) {
          const frac = s / steps; // 0 = core, 1 = outer rim
          const maxR = (146 - compression * 48) * frac + 12;
          const ripple = Math.sin(frac * 9 - now * 0.005 + armIdx * 2) * (5 + energy * 6) * frac;
          const r = Math.max(8, maxR + ripple);
          const theta = vortexAngle * (1.1 + armIdx * 0.14) + armOffset + frac * (3.8 + energy * 1.4);
          const px = cx + Math.cos(theta) * r;
          const py = cy + Math.sin(theta) * r * tiltY - (1 - frac) * (10 + energy * 14);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = arm.stroke;
        ctx.lineWidth = arm.width + energy * 1.4;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      // 3. Swirling Stardust Comet Particles Flowing Into the Singularity
      particles.forEach((p) => {
        p.angle += dt * (p.speed * (0.9 + energy * 3.8));
        const pullRate = (14 + energy * 76) * dt;
        p.radius -= pullRate;
        if (p.radius < 12) {
          p.radius = 126 + Math.random() * 28;
          p.angle = Math.random() * Math.PI * 2;
        }

        const effectiveR = Math.max(10, p.radius * (1 - compression * 0.42) + scatter * 48);
        const waveZ = Math.sin(p.angle * 2 + p.tiltPhase + now * 0.003) * (12 + energy * 8);
        const px = cx + Math.cos(p.angle) * effectiveR;
        const py = cy + Math.sin(p.angle) * effectiveR * tiltY + waveZ * 0.4;

        // Curved Comet Tail
        const tailAngle = p.angle - 0.22 - energy * 0.28;
        const tailR = effectiveR + 4 + energy * 10;
        const tx = cx + Math.cos(tailAngle) * tailR;
        const ty = cy + Math.sin(tailAngle) * tailR * tiltY + waveZ * 0.4;

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = Math.min(0.95, 0.28 + energy * 0.55);
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.85;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 4. Crackling Arcane Prism Arcs Around the Core During Singularity Pull
      if (energy > 0.55) {
        const arcIntensity = Math.min(1, (energy - 0.55) / 0.8);
        for (let a = 0; a < 4; a += 1) {
          const baseA = vortexAngle * 2.4 + a * (Math.PI / 2);
          const outerR = 68 * (1 - compression * 0.35);
          ctx.beginPath();
          ctx.moveTo(cx, cy - 8);
          const midA = baseA + Math.sin(now * 0.02 + a * 3) * 0.45;
          ctx.quadraticCurveTo(
            cx + Math.cos(midA) * (outerR * 0.55),
            cy - 8 + Math.sin(midA) * (outerR * 0.55) * tiltY,
            cx + Math.cos(baseA) * outerR,
            cy - 8 + Math.sin(baseA) * outerR * tiltY
          );
          ctx.strokeStyle = a % 2 === 0 ? '#FFD426' : '#93D2FF';
          ctx.globalAlpha = arcIntensity * 0.78;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      // 5. Glowing Vortex Singularity Heart Core
      const coreR = 24 + Math.sin(now * 0.006) * 3 + energy * 11;
      const coreGrad = ctx.createRadialGradient(cx, cy - 8, 2, cx, cy - 8, coreR * 1.6);
      coreGrad.addColorStop(0, '#FFFFFF');
      coreGrad.addColorStop(0.32, '#FFD426');
      coreGrad.addColorStop(0.68, '#7C5AF0');
      coreGrad.addColorStop(1, 'rgba(82, 39, 204, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy - 8, coreR * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // 6. 3D Precessing Orbiting Crystal Entry Orbs (depth-sorted back to front!)
      const activeOrbs = orbEntriesRef.current;
      const projected = activeOrbs.map((orb, idx) => {
        const phaseOffset = (idx / Math.max(1, activeOrbs.length)) * Math.PI * 2;
        const orbAngle = vortexAngle * 1.15 + phaseOffset;
        const baseOrbitR = 114 + (idx % 2) * 18;
        const r = Math.max(
          16,
          baseOrbitR * (1 - compression * 0.78) +
            Math.sin(now * 0.003 + idx * 1.4) * 9 +
            (idx === anim.winnerOrbIdx ? 0 : scatter * 56)
        );
        // 3D inclined plane wobble so orbs dance flexibly up & down!
        const verticalWave = Math.sin(orbAngle * 2 + idx) * (20 - compression * 10);
        const x = cx + Math.cos(orbAngle) * r;
        const z = Math.sin(orbAngle); // -1 back, +1 front
        const y =
          cy -
          12 +
          z * r * (tiltY + 0.06) +
          verticalWave -
          (anim.active && idx === anim.winnerOrbIdx && scatter > 0 ? scatter * 74 : 0);
        const depthScale = 0.72 + (z + 1) * 0.24;

        // Record short glowing motion trail
        const trail = orbTrails[idx];
        if (trail) {
          trail.push({ x, y });
          const maxLen = anim.active ? 10 : 5;
          while (trail.length > maxLen) trail.shift();
        }

        return { orb, idx, x, y, z, depthScale };
      });

      projected.sort((a, b) => a.z - b.z);

      projected.forEach(({ orb, idx, x, y, depthScale }) => {
        const trail = orbTrails[idx];
        if (trail && trail.length > 2) {
          ctx.beginPath();
          trail.forEach((pt, ti) => {
            if (ti === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.strokeStyle = orb.fill;
          ctx.globalAlpha = anim.active ? 0.52 : 0.24;
          ctx.lineWidth = 4.5 * depthScale;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        const radius = 15 * depthScale;
        ctx.save();
        ctx.shadowColor = orb.fill;
        ctx.shadowBlur = 12 * depthScale;

        // Crystal Orb Body
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = orb.fill;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#1A1429';
        ctx.stroke();

        // Glassy Specular Crescent
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(x - radius * 0.3, y - radius * 0.3, radius * 0.32, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.fill();

        // Crisp 4-point sparkle glyph inside orb
        ctx.fillStyle = orb.textColor;
        ctx.font = `700 ${Math.round(11 * depthScale)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✦', x, y + 0.5);
        ctx.restore();

        // Show subtle floating micro-label for foreground orbs while idle/early surge
        if (depthScale > 0.96 && !anim.active && orbEntriesRef.current.length <= 8) {
          ctx.save();
          ctx.font = '700 9.5px system-ui, sans-serif';
          const textW = ctx.measureText(orb.label).width;
          const padX = 6;
          const boxW = textW + padX * 2;
          const boxH = 16;
          const bx = x - boxW / 2;
          const by = y + radius + 5;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.strokeStyle = 'rgba(212, 197, 252, 0.95)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, boxW, boxH, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1A1429';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(orb.label, x, by + boxH / 2 + 0.5);
          ctx.restore();
        }
      });

      // 7. Expanding Prism Supernova Shockwave Ring
      if (anim.shockwaveRadius > 2 && anim.shockwaveRadius < 185) {
        const ringAlpha = Math.max(0, 1 - anim.shockwaveRadius / 185);
        ctx.beginPath();
        ctx.arc(cx, cy - 8, anim.shockwaveRadius, 0, Math.PI * 2);
        ctx.strokeStyle = '#FFD426';
        ctx.globalAlpha = ringAlpha * 0.9;
        ctx.lineWidth = 3.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy - 8, anim.shockwaveRadius * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = '#49A6F2';
        ctx.globalAlpha = ringAlpha * 0.75;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (anim.supernovaFlash > 0.02) {
        const flashGrad = ctx.createRadialGradient(cx, cy - 8, 4, cx, cy - 8, 130);
        flashGrad.addColorStop(0, `rgba(255, 255, 255, ${anim.supernovaFlash * 0.9})`);
        flashGrad.addColorStop(0.5, `rgba(255, 212, 38, ${anim.supernovaFlash * 0.45})`);
        flashGrad.addColorStop(1, 'rgba(255, 212, 38, 0)');
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(cx, cy - 8, 130, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const shownWinner = winner ?? entries[targetIndex] ?? null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[344px] py-2 select-none">
      <WinnerEnergyBurst burstKey={burstKey} />

      <div
        onClick={() => !spinning && onRequestSpin?.()}
        className={`relative w-[320px] sm:w-[360px] h-[316px] flex items-center justify-center rounded-[26px] ${
          spinning ? 'cursor-default' : 'cursor-pointer'
        }`}
      >
        {/* 60fps Fluid Astral Gravity Vortex Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="w-full h-full block"
          style={{ width: '100%', height: '100%' }}
        />

        {/* Ascending Radiant Winner Crystal Relic Orb Shooting Out of the Vortex! */}
        {vortexPhase === 'ascended' && shownWinner && (
          <div className="orias-vortex-ascend pointer-events-none absolute inset-0 flex items-center justify-center z-20">
            <div className="relative flex items-center justify-center">
              {/* Orbiting Citrine & Ice Mini Halo */}
              <div className="orias-portal-spin-slow absolute -inset-3 rounded-full border-2 border-dashed border-[#FFD426]/80">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FFD426] shadow-[0_0_8px_#FFD426]" />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#49A6F2] shadow-[0_0_8px_#49A6F2]" />
              </div>

              <div className="w-40 h-40 rounded-full border-[3px] border-[#FFD426] bg-gradient-to-br from-[#FFFFFF] via-[#FFF9DB] to-[#E5F4FF] shadow-[0_0_44px_rgba(255,212,38,0.72),0_18px_34px_-10px_rgba(82,39,204,0.48)] flex flex-col items-center justify-center p-4 text-center">
                <span className="text-[#FFD426] text-xl leading-none drop-shadow-[0_1px_2px_#1A1429]">
                  ✦
                </span>
                <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#5227CC] mt-1">
                  INTI TAKDIR
                </p>
                <p className="font-display text-base font-extrabold text-[#1A1429] mt-0.5 leading-tight break-words">
                  {shownWinner.label}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const CUBE_FACE_ROTATIONS = [
  'rotateX(0deg) rotateY(0deg)',
  'rotateX(0deg) rotateY(-90deg)',
  'rotateX(0deg) rotateY(-180deg)',
  'rotateX(0deg) rotateY(90deg)',
  'rotateX(-90deg) rotateY(0deg)',
  'rotateX(90deg) rotateY(0deg)',
];

/**
 * 6. ORACLE COIN & CUBE — Duration-synced 3D Parabolic Fate Coin & 6-Sided 3D Crystal Cube!
 */
function OracleCoinCubeStage({
  entries,
  spinNonce,
  targetIndex,
  durationMs,
  spinning,
  winner,
  onSpinComplete,
  onRequestSpin,
}: Omit<OriasSpinnerStageProps, 'variant'>) {
  const [subMode, setSubMode] = useState<'cube' | 'coin'>('cube');
  const [cubeTransform, setCubeTransform] = useState('rotateX(-18deg) rotateY(24deg)');
  const [cubeTransitionSec, setCubeTransitionSec] = useState(2.0);
  const [coinStyle, setCoinStyle] = useState<{ y: number; rotX: number; scale: number }>({
    y: 0,
    rotX: 0,
    scale: 1,
  });
  const [burstKey, setBurstKey] = useState(0);

  const onCompleteRef = useRef(onSpinComplete);
  onCompleteRef.current = onSpinComplete;
  const durationRef = useRef(durationMs);
  durationRef.current = durationMs;

  const cubeFaces = useMemo(() => {
    const safe = entries.length > 0 ? entries : [{ id: '1', label: 'Orias' }];
    return Array.from({ length: 6 }, (_, i) => safe[i % safe.length]);
  }, [entries]);

  const coinFaceA = entries[0]?.label ?? 'Ya ✦';
  const coinFaceB = entries[1]?.label ?? 'Tidak ☾';
  const coinLandedA = targetIndex % 2 === 0;

  useEffect(() => {
    if (spinNonce === 0 || !spinning) return;
    const dur = clampSpinDurationMs(
      durationRef.current ?? getDefaultSpinDurationMs('oracle-coin-cube')
    );

    if (subMode === 'coin') {
      // Smooth 60fps parabolic 3D coin flip scaled cleanly to any durationMs!
      const totalFlips = Math.max(4, Math.round((dur / 1000) * 3.2));
      const startTs = performance.now();
      let rafId = 0;

      const stepCoin = (now: number) => {
        const t = Math.min(1, (now - startTs) / dur);
        const easedRot = 1 - Math.pow(1 - t, 2.4);
        const y = -Math.sin(Math.PI * t) * 108;
        const scale = 1 + Math.sin(Math.PI * t) * 0.16;
        const rotX = easedRot * totalFlips * 360;
        setCoinStyle({ y, rotX, scale });

        if (t < 1) {
          rafId = window.requestAnimationFrame(stepCoin);
        } else {
          setCoinStyle({ y: 0, rotX: 0, scale: 1 });
          setBurstKey((b) => b + 1);
          onCompleteRef.current();
        }
      };

      rafId = window.requestAnimationFrame(stepCoin);
      return () => window.cancelAnimationFrame(rafId);
    }

    // 3D Cube tumble scaled cleanly to durationMs!
    const faceIdx = targetIndex % 6;
    const baseRot = CUBE_FACE_ROTATIONS[faceIdx];
    const baseSpins = Math.max(2, Math.round(dur / 560));
    const spinsX = (baseSpins + (spinNonce % 2)) * 360;
    const spinsY = (baseSpins + ((spinNonce + 1) % 2)) * 360;
    setCubeTransitionSec(Math.max(0.75, (dur - 70) / 1000));
    setCubeTransform(`rotateX(${spinsX}deg) rotateY(${spinsY}deg) ${baseRot}`);

    const t = window.setTimeout(() => {
      setBurstKey((b) => b + 1);
      onCompleteRef.current();
    }, dur);

    return () => window.clearTimeout(t);
  }, [spinNonce, subMode]);

  const shownWinner = winner ?? entries[targetIndex] ?? null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[344px] py-3 gap-5 select-none">
      <WinnerEnergyBurst burstKey={burstKey} />

      {/* Mini Mode Toggle: Dadu 3D vs Koin 3D */}
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5FD] border border-[#DCE6F7] p-1">
        <button
          type="button"
          disabled={spinning}
          onClick={() => setSubMode('cube')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            subMode === 'cube'
              ? 'bg-[#5227CC] text-white shadow-xs'
              : 'text-[#545A6E] hover:text-[#1A1429]'
          }`}
        >
          Dadu Kristal 3D
        </button>
        <button
          type="button"
          disabled={spinning}
          onClick={() => setSubMode('coin')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            subMode === 'coin'
              ? 'bg-[#5227CC] text-white shadow-xs'
              : 'text-[#545A6E] hover:text-[#1A1429]'
          }`}
        >
          Koin Takdir 3D
        </button>
      </div>

      {/* 3D Stage */}
      <div
        className="relative w-[240px] h-[220px] flex items-center justify-center"
        style={{ perspective: '760px' }}
      >
        {subMode === 'cube' ? (
          <div
            onClick={() => !spinning && onRequestSpin?.()}
            className="relative w-[132px] h-[132px] cursor-pointer"
            style={{
              transformStyle: 'preserve-3d',
              transform: cubeTransform,
              transition: `transform ${cubeTransitionSec.toFixed(2)}s cubic-bezier(0.16, 0.92, 0.22, 1)`,
            }}
          >
            {[
              { face: cubeFaces[0], tf: 'translateZ(66px)', bg: 'from-[#6D44EA] to-[#5227CC]', text: '#FFFFFF' },
              { face: cubeFaces[1], tf: 'rotateY(90deg) translateZ(66px)', bg: 'from-[#88CAFF] to-[#49A6F2]', text: '#FFFFFF' },
              { face: cubeFaces[2], tf: 'rotateY(180deg) translateZ(66px)', bg: 'from-[#FFE885] to-[#FFD426]', text: '#1A1429' },
              { face: cubeFaces[3], tf: 'rotateY(-90deg) translateZ(66px)', bg: 'from-[#A188F7] to-[#6D44EA]', text: '#FFFFFF' },
              { face: cubeFaces[4], tf: 'rotateX(90deg) translateZ(66px)', bg: 'from-[#FFFFFF] to-[#E5F4FF]', text: '#1A1429' },
              { face: cubeFaces[5], tf: 'rotateX(-90deg) translateZ(66px)', bg: 'from-[#3B1899] to-[#1A1429]', text: '#FFD426' },
            ].map((side, i) => (
              <div
                key={i}
                className={`absolute inset-0 rounded-[22px] border-[2.4px] border-[#1A1429] bg-gradient-to-br ${side.bg} p-3 flex flex-col items-center justify-center text-center shadow-[inset_0_2px_10px_rgba(255,255,255,0.45)]`}
                style={{
                  transform: side.tf,
                  color: side.text,
                  backfaceVisibility: 'hidden',
                }}
              >
                <span className="text-xs opacity-80">✦</span>
                <span className="font-display text-sm font-extrabold leading-tight break-words mt-1">
                  {side.face.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative flex flex-col items-center justify-center">
            <div
              onClick={() => !spinning && onRequestSpin?.()}
              className="relative w-[150px] h-[150px] cursor-pointer"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateY(${coinStyle.y.toFixed(1)}px) rotateX(${coinStyle.rotX.toFixed(1)}deg) scale(${coinStyle.scale.toFixed(3)})`,
              }}
            >
              <div className="w-full h-full rounded-full border-[4px] border-[#1A1429] bg-gradient-to-br from-[#FFF4B0] via-[#FFD426] to-[#E5B800] p-2.5 shadow-[0_10px_0_#A67C00,0_22px_36px_-12px_rgba(82,39,204,0.42)] flex items-center justify-center">
                <div className="w-full h-full rounded-full border-2 border-dashed border-[#5227CC]/55 bg-white/85 flex flex-col items-center justify-center p-3 text-center">
                  <span className="text-2xl text-[#5227CC]">
                    {coinLandedA ? '✦' : '☾'}
                  </span>
                  <span className="font-display text-sm font-extrabold text-[#1A1429] mt-1 leading-tight">
                    {shownWinner
                      ? shownWinner.label
                      : coinLandedA
                        ? coinFaceA
                        : coinFaceB}
                  </span>
                </div>
              </div>
            </div>
            {/* Dynamic Ground Shadow Reflecting Coin Altitude */}
            <div
              aria-hidden="true"
              className="mt-4 h-3 rounded-full bg-[#5227CC]/20 blur-xs transition-transform"
              style={{
                width: `${Math.max(48, 118 + coinStyle.y * 0.55)}px`,
                opacity: Math.max(0.2, 0.65 + coinStyle.y * 0.004),
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * OriasSpinnerStage — Dispatcher for All 6 Hyper-Animated Orias Spinner Styles
 */
export function OriasSpinnerStage(props: OriasSpinnerStageProps) {
  const { variant, className = '', testId = `orias-spinner-stage-${variant}` } = props;
  return (
    <div
      data-testid={testId}
      data-spinner-style={variant}
      data-spinning={props.spinning ? 'true' : 'false'}
      className={`relative w-full flex items-center justify-center ${className}`}
    >
      {variant === 'crystal-wheel' && <CrystalWheelStage {...props} />}
      {variant === 'arcane-gachapon' && <ArcaneGachaponStage {...props} />}
      {variant === 'mystic-card-draw' && <MysticCardDrawStage {...props} />}
      {variant === 'lucky-reel' && <LuckyReelStage {...props} />}
      {variant === 'crystal-vortex-draw' && <CrystalVortexDrawStage {...props} />}
      {variant === 'oracle-coin-cube' && <OracleCoinCubeStage {...props} />}
    </div>
  );
}
