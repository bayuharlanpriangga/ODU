import { useEffect, useMemo, useRef, useState } from 'react';
import {
  clampSpinDurationMs,
  getDefaultSpinDurationMs,
} from '../../lib/utils/Spinner/spinner';
import { WinnerEnergyBurst, type OriasSpinnerStageProps } from './shared';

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
export function OracleCoinCubeStage({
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
