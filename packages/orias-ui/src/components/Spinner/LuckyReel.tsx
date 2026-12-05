import { useEffect, useRef, useState } from 'react';
import {
  ORIAS_WHEEL_PALETTE,
  clampSpinDurationMs,
  getDefaultSpinDurationMs,
  type OriasSpinnerEntry,
} from '../../lib/utils/Spinner/spinner';
import { WinnerEnergyBurst, type OriasSpinnerStageProps } from './shared';

/**
 * 4. LUCKY REEL — Crystal Prism Slot Drum with duration-scaled strip length & elastic braking!
 */
export function LuckyReelStage({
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
