import { useEffect, useId, useRef, useState } from 'react';
import {
  ORIAS_WHEEL_PALETTE,
  clampSpinDurationMs,
  getDefaultSpinDurationMs,
} from '../../tokens/spinnerUtils';
import { WinnerEnergyBurst, type OriasSpinnerStageProps } from './shared';

/**
 * 2. ARCANE GACHAPON — Crystal Capsule Dome with duration-scaled tumbling & split-open reveal!
 */
export function ArcaneGachaponStage({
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
