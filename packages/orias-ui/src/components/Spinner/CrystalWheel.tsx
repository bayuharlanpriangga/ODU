import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  clampSpinDurationMs,
  computeWheelSegments,
  computeWheelStopRotation,
  describeWheelSlicePath,
  getDefaultSpinDurationMs,
  getSegmentIndexAtPointer,
} from '../../lib/utils/Spinner/spinner';
import { WinnerEnergyBurst, type OriasSpinnerStageProps } from './shared';

/**
 * 1. CRYSTAL WHEEL — Astrolabe Wheel of Fate with real rAF physics & duration-scaled spins!
 */
export function CrystalWheelStage({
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
