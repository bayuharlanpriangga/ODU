import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  ORIAS_LIKERT_OPTIONS,
  clampScryingLensX,
  findNextUnansweredIndex,
  type OriasLikertValue,
  type OriasPersonalityQuestion,
} from '../../../lib/utils/TemplatePages/personalityTest';

export interface OriasPersonalityScryingTrailProps {
  questions: readonly OriasPersonalityQuestion[];
  currentIndex: number;
  answers: Readonly<Record<string, OriasLikertValue>>;
  furthestVisitedIndex: number;
  allAnswered: boolean;
  answeredCount: number;
  onJump: (index: number) => void;
  onFinish: () => void;
  /** Called whenever the user starts hovering/touching the trail so pending auto-advance can pause */
  onInteractStart?: () => void;
  testId?: string;
}

type ScryingTarget =
  | { kind: 'question'; index: number }
  | { kind: 'seal' };

interface ScryingState {
  target: ScryingTarget;
  mode: 'desktop' | 'mobile';
  nodeCenterX: number;
  lensCenterX: number;
}

interface ChargingState {
  target: ScryingTarget;
  mode: 'desktop' | 'mobile';
  durationMs: number;
  chargeId: number;
}

const DESKTOP_COLD_CHARGE_MS = 320;
const DESKTOP_WARM_GLIDE_MS = 50;
const DESKTOP_WARM_WINDOW_MS = 280;
const DESKTOP_LEAVE_GRACE_MS = 135;
const MOBILE_HOLD_CHARGE_MS = 380;
const MOBILE_MOVE_CANCEL_PX = 10;
const SCRYING_LENS_WIDTH = 288;

function isSameTarget(a: ScryingTarget | null, b: ScryingTarget | null): boolean {
  if (!a || !b || a.kind !== b.kind) return false;
  if (a.kind === 'seal' && b.kind === 'seal') return true;
  return a.kind === 'question' && b.kind === 'question' && a.index === b.index;
}

/**
 * OriasPersonalityScryingTrail — Unified 1-Door Crystal Jump Trail + Magical "Kaca Magis" Preview
 *
 * Replaces traditional Prev/Next buttons and exam jump-grids with a single playful arcane crystal trail:
 * - Zero psychometric bias: no dimension labels, categories, or trait hints are ever shown.
 * - Desktop: click any crystal to jump/skip immediately; hover ~320ms to charge & conjure the Kaca Magis
 *   preview (then smoothly glides between adjacent crystals), dissolving automatically when the cursor leaves.
 * - Mobile / touch: tap to jump immediately; press & hold ~380ms to charge & lock the Kaca Magis open
 *   even after lifting your finger — tap inside to jump, or tap any empty space outside to dissolve it.
 */
export function OriasPersonalityScryingTrail({
  questions,
  currentIndex,
  answers,
  furthestVisitedIndex,
  allAnswered,
  answeredCount,
  onJump,
  onFinish,
  onInteractStart,
  testId = 'orias-personality-trail',
}: OriasPersonalityScryingTrailProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sealRef = useRef<HTMLButtonElement | null>(null);

  const [charging, setCharging] = useState<ChargingState | null>(null);
  const [scrying, setScrying] = useState<ScryingState | null>(null);
  const [dissolving, setDissolving] = useState(false);

  const chargeTimerRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const dissolveTimerRef = useRef<number | null>(null);
  const warmUntilRef = useRef<number>(0);
  const chargeSeqRef = useRef<number>(0);
  const scryingRef = useRef<ScryingState | null>(null);
  scryingRef.current = scrying;

  const touchStateRef = useRef<{
    pointerId: number;
    target: ScryingTarget;
    startX: number;
    startY: number;
    longPressFired: boolean;
  } | null>(null);
  const suppressClickUntilRef = useRef<number>(0);

  const nextUnansweredIndex = useMemo(
    () => findNextUnansweredIndex(questions, answers, currentIndex),
    [questions, answers, currentIndex]
  );

  const clearChargeTimer = useCallback(() => {
    if (chargeTimerRef.current !== null) {
      window.clearTimeout(chargeTimerRef.current);
      chargeTimerRef.current = null;
    }
  }, []);

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const clearDissolveTimer = useCallback(() => {
    if (dissolveTimerRef.current !== null) {
      window.clearTimeout(dissolveTimerRef.current);
      dissolveTimerRef.current = null;
    }
  }, []);

  const dismissScrying = useCallback(
    (immediate = false) => {
      clearChargeTimer();
      clearLeaveTimer();
      clearDissolveTimer();
      setCharging(null);
      if (!scryingRef.current) {
        setDissolving(false);
        return;
      }
      if (immediate) {
        setDissolving(false);
        setScrying(null);
        return;
      }
      setDissolving(true);
      dissolveTimerRef.current = window.setTimeout(() => {
        setScrying(null);
        setDissolving(false);
      }, 170);
    },
    [clearChargeTimer, clearLeaveTimer, clearDissolveTimer]
  );

  useEffect(() => {
    return () => {
      clearChargeTimer();
      clearLeaveTimer();
      clearDissolveTimer();
    };
  }, [clearChargeTimer, clearLeaveTimer, clearDissolveTimer]);

  // Dismiss sticky mobile preview on Escape key
  useEffect(() => {
    if (!scrying) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissScrying(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [scrying, dismissScrying]);

  // Keep active crystal smoothly centered inside scrollable track for longer tests
  useEffect(() => {
    const track = scrollTrackRef.current;
    const activeEl = nodeRefs.current[currentIndex];
    if (!track || !activeEl) return;
    if (track.scrollWidth <= track.clientWidth + 4) return;
    const targetLeft =
      activeEl.offsetLeft - track.clientWidth / 2 + activeEl.offsetWidth / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [currentIndex]);

  const measureAnchor = useCallback((target: ScryingTarget) => {
    const wrapper = wrapperRef.current;
    const anchorEl =
      target.kind === 'seal' ? sealRef.current : nodeRefs.current[target.index];
    if (!wrapper || !anchorEl) {
      return { nodeCenterX: 160, lensCenterX: 160 };
    }
    const wRect = wrapper.getBoundingClientRect();
    const aRect = anchorEl.getBoundingClientRect();
    const nodeCenterX = aRect.left + aRect.width / 2 - wRect.left;
    const lensWidth = Math.min(SCRYING_LENS_WIDTH, Math.max(220, wRect.width - 20));
    const lensCenterX = clampScryingLensX(nodeCenterX, wRect.width, lensWidth, 10);
    return { nodeCenterX, lensCenterX };
  }, []);

  const manifestScrying = useCallback(
    (target: ScryingTarget, mode: 'desktop' | 'mobile') => {
      clearDissolveTimer();
      setDissolving(false);
      setCharging(null);
      const { nodeCenterX, lensCenterX } = measureAnchor(target);
      setScrying({ target, mode, nodeCenterX, lensCenterX });
      if (mode === 'desktop') {
        warmUntilRef.current = performance.now() + DESKTOP_WARM_WINDOW_MS;
      }
    },
    [clearDissolveTimer, measureAnchor]
  );

  // Desktop hover enter on a crystal node or final seal
  const handleDesktopEnter = useCallback(
    (target: ScryingTarget) => {
      // Never override a sticky mobile preview with stray mouse events
      if (scryingRef.current?.mode === 'mobile') return;
      onInteractStart?.();
      clearLeaveTimer();
      clearDissolveTimer();
      clearChargeTimer();
      setDissolving(false);

      const now = performance.now();
      const isWarm =
        scryingRef.current?.mode === 'desktop' || now < warmUntilRef.current;

      if (isWarm) {
        setCharging(null);
        chargeTimerRef.current = window.setTimeout(() => {
          manifestScrying(target, 'desktop');
        }, DESKTOP_WARM_GLIDE_MS);
        return;
      }

      chargeSeqRef.current += 1;
      setCharging({
        target,
        mode: 'desktop',
        durationMs: DESKTOP_COLD_CHARGE_MS,
        chargeId: chargeSeqRef.current,
      });

      chargeTimerRef.current = window.setTimeout(() => {
        manifestScrying(target, 'desktop');
      }, DESKTOP_COLD_CHARGE_MS);
    },
    [
      onInteractStart,
      clearLeaveTimer,
      clearDissolveTimer,
      clearChargeTimer,
      manifestScrying,
    ]
  );

  const handleDesktopLeave = useCallback(() => {
    if (scryingRef.current?.mode === 'mobile') return;
    clearChargeTimer();
    setCharging(null);
    if (scryingRef.current?.mode === 'desktop') {
      warmUntilRef.current = performance.now() + DESKTOP_WARM_WINDOW_MS;
      clearLeaveTimer();
      leaveTimerRef.current = window.setTimeout(() => {
        dismissScrying(false);
      }, DESKTOP_LEAVE_GRACE_MS);
    }
  }, [clearChargeTimer, clearLeaveTimer, dismissScrying]);

  // Mobile / Touch pointer handlers (tap = jump, hold ~380ms = sticky Kaca Magis)
  const handleNodePointerDown = useCallback(
    (target: ScryingTarget, e: ReactPointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === 'mouse') return;
      onInteractStart?.();
      clearChargeTimer();
      clearLeaveTimer();
      clearDissolveTimer();

      touchStateRef.current = {
        pointerId: e.pointerId,
        target,
        startX: e.clientX,
        startY: e.clientY,
        longPressFired: false,
      };

      chargeSeqRef.current += 1;
      setCharging({
        target,
        mode: 'mobile',
        durationMs: MOBILE_HOLD_CHARGE_MS,
        chargeId: chargeSeqRef.current,
      });

      chargeTimerRef.current = window.setTimeout(() => {
        const st = touchStateRef.current;
        if (!st || !isSameTarget(st.target, target)) return;
        st.longPressFired = true;
        suppressClickUntilRef.current = performance.now() + 550;
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(14);
          } catch {
            // Ignore vibration permission restrictions
          }
        }
        manifestScrying(target, 'mobile');
      }, MOBILE_HOLD_CHARGE_MS);
    },
    [onInteractStart, clearChargeTimer, clearLeaveTimer, clearDissolveTimer, manifestScrying]
  );

  const handleNodePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLButtonElement>) => {
      const st = touchStateRef.current;
      if (!st || st.pointerId !== e.pointerId || st.longPressFired) return;
      const dx = e.clientX - st.startX;
      const dy = e.clientY - st.startY;
      if (Math.hypot(dx, dy) > MOBILE_MOVE_CANCEL_PX) {
        clearChargeTimer();
        setCharging(null);
        touchStateRef.current = null;
      }
    },
    [clearChargeTimer]
  );

  const handleNodePointerEnd = useCallback(
    (e: ReactPointerEvent<HTMLButtonElement>) => {
      const st = touchStateRef.current;
      if (!st || st.pointerId !== e.pointerId) return;
      clearChargeTimer();
      setCharging(null);
      if (st.longPressFired) {
        // Keep Kaca Magis sticky open after lifting the finger!
        suppressClickUntilRef.current = performance.now() + 550;
      }
      touchStateRef.current = null;
    },
    [clearChargeTimer]
  );

  const executeTargetAction = useCallback(
    (target: ScryingTarget) => {
      dismissScrying(true);
      if (target.kind === 'question') {
        onJump(target.index);
        return;
      }
      if (allAnswered) {
        onFinish();
      } else if (nextUnansweredIndex !== -1) {
        onJump(nextUnansweredIndex);
      }
    },
    [dismissScrying, onJump, allAnswered, onFinish, nextUnansweredIndex]
  );

  const handleNodeClick = useCallback(
    (target: ScryingTarget) => {
      if (performance.now() < suppressClickUntilRef.current) {
        return;
      }
      executeTargetAction(target);
    },
    [executeTargetAction]
  );

  const scryingQuestion =
    scrying && scrying.target.kind === 'question'
      ? questions[scrying.target.index]
      : null;
  const scryingQuestionIdx =
    scrying && scrying.target.kind === 'question' ? scrying.target.index : -1;
  const scryingAnswerVal = scryingQuestion ? answers[scryingQuestion.id] : undefined;
  const scryingAnswerOpt =
    scryingAnswerVal !== undefined
      ? ORIAS_LIKERT_OPTIONS.find((o) => o.value === scryingAnswerVal)
      : undefined;

  const remainingCount = Math.max(0, questions.length - answeredCount);
  const progressFillPct =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  return (
    <div data-testid={testId} className="w-full pt-1 select-none">
      {/* Full-viewport transparent click-catcher when Mobile Kaca Magis is sticky open */}
      {scrying?.mode === 'mobile' && (
        <div
          aria-hidden="true"
          data-testid={`${testId}-mobile-backdrop`}
          onClick={() => dismissScrying(false)}
          className="fixed inset-0 z-40 bg-transparent"
        />
      )}

      {/* Inner Anchor Wrapper: Kaca Magis floats flush right above the Crystal Dock */}
      <div ref={wrapperRef} className="relative w-full">
        {/* ============================================================
            FLOATING "KACA MAGIS" (ARCANE SCRYING MIRROR PREVIEW)
           ============================================================ */}
        {scrying && (
          <div
            role={scrying.mode === 'mobile' ? 'dialog' : 'tooltip'}
            aria-label={
              scrying.target.kind === 'seal'
                ? 'Pratinjau Segel Akhir Tes'
                : `Pratinjau Soal ${scryingQuestionIdx + 1}`
            }
            data-testid={`${testId}-scrying-mirror`}
            data-scrying-mode={scrying.mode}
            className={`absolute bottom-[calc(100%+12px)] z-50 ${
              scrying.mode === 'mobile' ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              left: `${scrying.lensCenterX}px`,
              width: 'min(288px, calc(100% - 20px))',
              transform: 'translateX(-50%)',
            }}
          >
          {/* Floating Mirror Frame */}
          <div
            className={`relative rounded-[22px] border-2 border-[#1A1429] bg-gradient-to-br from-[#FFFFFF]/98 via-[#FAF6FF]/98 to-[#EEF7FF]/98 backdrop-blur-md p-3.5 shadow-[0_6px_0_rgba(82,39,204,0.2),0_20px_38px_-14px_rgba(82,39,204,0.42)] overflow-hidden ${
              dissolving ? 'orias-scrying-dissolve' : 'orias-scrying-manifest'
            }`}
          >
            {/* Subtle Iridescent Inner Prism Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl bg-[#FFD426]/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 w-28 h-28 rounded-full blur-2xl bg-[#49A6F2]/25"
            />
            <div
              aria-hidden="true"
              className="orias-scrying-sheen pointer-events-none absolute inset-0 opacity-45"
            />

            {/* Floating Playful Corner Sparkles */}
            <span
              aria-hidden="true"
              className="orias-scrying-sparkle pointer-events-none absolute top-2 right-2.5 text-[11px] text-[#FFD426] drop-shadow-[0_1px_1px_#1A1429]"
            >
              ✦
            </span>

            <div className="relative z-10 space-y-2">
              {scrying.target.kind === 'question' && scryingQuestion ? (
                <>
                  {/* Pure Sequence Header + Answer Status (ZERO Dimension Info!) */}
                  <div className="flex items-center justify-between gap-2 pr-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C5FC] bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5227CC] shadow-[0_2px_0_rgba(147,210,255,0.45)]">
                      <span>✦</span>
                      <span>Soal #{scryingQuestionIdx + 1}</span>
                    </span>

                    {scryingQuestionIdx === currentIndex ? (
                      <span className="rounded-full border border-[#E5B800] bg-[#FFF6C7] px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-[#6E5000]">
                        Sedang dibuka
                      </span>
                    ) : scryingAnswerOpt ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#93D2FF] bg-[#EAF6FF] px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-[#0A549E]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5227CC]" />
                        <span>{scryingAnswerOpt.shortLabel}</span>
                      </span>
                    ) : (
                      <span className="rounded-full border border-[#DCE4F2] bg-white/85 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#64748B]">
                        Belum dijawab
                      </span>
                    )}
                  </div>

                  {/* Question Statement Preview */}
                  <p className="font-display text-[13px] sm:text-[13.5px] font-extrabold text-[#1A1429] leading-snug line-clamp-3">
                    “{scryingQuestion.prompt}”
                  </p>

                  {/* Mode-Specific Interactive Footer */}
                  {scrying.mode === 'mobile' ? (
                    <div className="pt-1 flex items-center justify-between gap-2">
                      {scryingQuestionIdx !== currentIndex ? (
                        <button
                          type="button"
                          data-testid={`${testId}-mobile-jump-btn`}
                          onClick={() => executeTargetAction(scrying.target)}
                          className="inline-flex items-center gap-1.5 rounded-full border-[1.8px] border-[#1A1429] bg-gradient-to-r from-[#5227CC] to-[#49A6F2] px-3 py-1 font-display text-[11px] font-extrabold text-white shadow-[0_2.5px_0_#1A1429] active:translate-y-0.5 cursor-pointer"
                        >
                          <span>Lompat ke Soal #{scryingQuestionIdx + 1}</span>
                          <span className="text-[#FFD426]">✦</span>
                        </button>
                      ) : (
                        <span className="font-mono text-[10px] font-bold text-[#5227CC]">
                          ✦ Soal aktif saat ini
                        </span>
                      )}
                      <span className="font-mono text-[9.5px] text-[#7C86A2]">
                        Ketuk luar untuk tutup
                      </span>
                    </div>
                  ) : (
                    <p className="font-mono text-[9.5px] font-bold text-[#6F5BB5] flex items-center gap-1 pt-0.5">
                      <span>✧</span>
                      <span>
                        {scryingQuestionIdx === currentIndex
                          ? 'Kamu sedang berada di soal ini'
                          : 'Klik kristal untuk langsung melompat'}
                      </span>
                    </p>
                  )}
                </>
              ) : (
                <>
                  {/* Final Seal Preview */}
                  <div className="flex items-center justify-between gap-2 pr-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B800] bg-[#FFF8D6] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#6E5000]">
                      <span>✦</span>
                      <span>Segel Resonansi</span>
                    </span>
                    <span className="font-mono text-[10px] font-extrabold text-[#5227CC] tabular-nums">
                      {answeredCount}/{questions.length}
                    </span>
                  </div>
                  <p className="font-display text-[13px] font-extrabold text-[#1A1429] leading-snug">
                    {allAnswered
                      ? 'Semua kristal sudah menyala! Klik segel untuk membuka hasil kepribadianmu.'
                      : `Masih tersisa ${remainingCount} soal belum terjawab. Klik untuk langsung lompat ke Soal #${nextUnansweredIndex + 1}.`}
                  </p>
                  {scrying.mode === 'mobile' && (
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => executeTargetAction({ kind: 'seal' })}
                        className={`inline-flex items-center gap-1.5 rounded-full border-[1.8px] border-[#1A1429] px-3 py-1 font-display text-[11px] font-extrabold shadow-[0_2.5px_0_#1A1429] cursor-pointer ${
                          allAnswered
                            ? 'bg-[#FFD426] text-[#1A1429]'
                            : 'bg-gradient-to-r from-[#5227CC] to-[#49A6F2] text-white'
                        }`}
                      >
                        <span>
                          {allAnswered
                            ? 'Buka Hasil ✦'
                            : `Ke Soal #${nextUnansweredIndex + 1} ✦`}
                        </span>
                      </button>
                      <span className="font-mono text-[9.5px] text-[#7C86A2]">
                        Ketuk luar untuk tutup
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Glowing Vertical Energy Tether Pointing Directly to the Exact Crystal Node */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-full flex flex-col items-center"
            style={{
              left: `calc(50% + ${scrying.nodeCenterX - scrying.lensCenterX}px)`,
              transform: 'translateX(-50%)',
            }}
          >
            <div className="w-2.5 h-2.5 -mt-1.5 rotate-45 border-r-2 border-b-2 border-[#1A1429] bg-[#F7F3FF]" />
            <div className="orias-scrying-beam w-[3px] h-3.5 rounded-full bg-gradient-to-b from-[#7C5AF0] via-[#49A6F2] to-[#FFD426]" />
          </div>
        </div>
      )}

      {/* ============================================================
          UNIFIED 1-DOOR ARCANE CRYSTAL TRAIL DOCK
         ============================================================ */}
      <div
        className={`relative ${
          scrying?.mode === 'mobile' ? 'z-50' : 'z-20'
        } rounded-[24px] border-[1.8px] border-[#D4C5FC] bg-gradient-to-r from-[#FFFFFF]/95 via-[#FAF7FF]/95 to-[#F1F8FF]/95 px-3 py-2.5 sm:px-4 sm:py-3 shadow-[0_5px_0_rgba(147,210,255,0.42),0_16px_28px_-20px_rgba(82,39,204,0.28)]`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Scrollable / Centered Sequential Crystal Nodes */}
          <div
            ref={scrollTrackRef}
            className="relative flex-1 overflow-x-auto orias-scrying-track-scroll py-1.5 px-1"
          >
            <div className="relative flex items-center justify-between gap-1.5 sm:gap-2 min-w-max mx-auto">
              {/* Background Astral Thread Connecting All Crystals */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-[#E6ECF8] overflow-hidden"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#5227CC] via-[#7C5AF0] to-[#49A6F2] transition-all duration-500 ease-out"
                  style={{ width: `${progressFillPct}%` }}
                />
              </div>

              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined;
                const isSkipped = !isAnswered && !isCurrent && idx < furthestVisitedIndex;
                const target: ScryingTarget = { kind: 'question', index: idx };
                const isChargingThis =
                  charging !== null && isSameTarget(charging.target, target);
                const isScryingThis =
                  scrying !== null && isSameTarget(scrying.target, target);

                return (
                  <button
                    key={q.id}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    type="button"
                    data-testid={`${testId}-node-${idx + 1}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`Soal ${idx + 1} dari ${questions.length}${
                      isCurrent
                        ? ' (sedang dibuka)'
                        : isAnswered
                          ? ' (sudah dijawab)'
                          : ' (belum dijawab)'
                    }`}
                    onContextMenu={(e) => e.preventDefault()}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') handleDesktopEnter(target);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') handleDesktopLeave();
                    }}
                    onPointerDown={(e) => handleNodePointerDown(target, e)}
                    onPointerMove={handleNodePointerMove}
                    onPointerUp={handleNodePointerEnd}
                    onPointerCancel={handleNodePointerEnd}
                    onClick={() => handleNodeClick(target)}
                    style={{
                      WebkitTouchCallout: 'none',
                      touchAction: 'pan-x',
                    }}
                    className={`group relative z-10 w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-[13px] flex items-center justify-center font-mono text-[11px] font-extrabold tabular-nums transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] ${
                      isCurrent
                        ? 'border-2 border-[#1A1429] bg-gradient-to-br from-[#5227CC] via-[#6D44EA] to-[#49A6F2] text-white shadow-[0_3.5px_0_#1A1429,0_0_16px_rgba(124,90,240,0.45)] -translate-y-1 scale-108'
                        : isAnswered
                          ? 'border-[1.8px] border-[#5227CC] bg-gradient-to-b from-[#F1EBFF] to-[#E3F3FF] text-[#3B1899] shadow-[0_2.5px_0_rgba(82,39,204,0.26)] hover:-translate-y-0.5 hover:border-[#1A1429]'
                          : isSkipped
                            ? 'border-[1.8px] border-dashed border-[#B59BFA] bg-[#FCF9FF] text-[#6B5B95] hover:-translate-y-0.5 hover:border-[#5227CC]'
                            : 'border-[1.6px] border-[#CFD9EE] bg-white text-[#64748B] shadow-[0_2px_0_rgba(203,213,230,0.6)] hover:-translate-y-0.5 hover:border-[#7C5AF0] hover:text-[#5227CC]'
                    } ${isScryingThis && !isCurrent ? '-translate-y-1 ring-2 ring-[#FFD426] border-[#1A1429]' : ''}`}
                  >
                    {/* Arcane Charging Energy Ring while Hovering / Holding */}
                    {isChargingThis && charging && (
                      <svg
                        key={`charge-${charging.chargeId}`}
                        viewBox="0 0 46 46"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-[5px] w-[calc(100%+10px)] h-[calc(100%+10px)] overflow-visible"
                      >
                        <circle
                          cx="23"
                          cy="23"
                          r="20"
                          stroke="rgba(124,90,240,0.22)"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="23"
                          cy="23"
                          r="20"
                          stroke="#FFD426"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray="125.66"
                          strokeDashoffset="125.66"
                          transform="rotate(-90 23 23)"
                          className="orias-scrying-charge-ring"
                          style={
                            {
                              '--charge-dur': `${charging.durationMs}ms`,
                            } as CSSProperties
                          }
                        />
                      </svg>
                    )}

                    {/* Active Glowing Star Crown */}
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-2 right-0 text-[10px] text-[#FFD426] drop-shadow-[0_1px_1px_#1A1429]"
                      >
                        ✦
                      </span>
                    )}

                    {/* Answered Tiny Prism Seal Star */}
                    {!isCurrent && isAnswered && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border border-[#1A1429] bg-[#FFD426] text-[8px] leading-none text-[#5227CC] flex items-center justify-center"
                      >
                        ✦
                      </span>
                    )}

                    <span>{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Divider Spark */}
          <div
            aria-hidden="true"
            className="hidden sm:block w-[1.5px] h-7 rounded-full bg-gradient-to-b from-transparent via-[#D4C5FC] to-transparent shrink-0"
          />

          {/* Final Prism Seal — Dormant jumps to unanswered; Awakened launches Soul Reveal! */}
          <button
            ref={sealRef}
            type="button"
            data-testid={`${testId}-finish-seal`}
            aria-label={
              allAnswered
                ? 'Selesai dan buka hasil tes kepribadian'
                : `${answeredCount} dari ${questions.length} soal terjawab — klik untuk lompat ke soal yang belum dijawab`
            }
            onContextMenu={(e) => e.preventDefault()}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') handleDesktopEnter({ kind: 'seal' });
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') handleDesktopLeave();
            }}
            onPointerDown={(e) => handleNodePointerDown({ kind: 'seal' }, e)}
            onPointerMove={handleNodePointerMove}
            onPointerUp={handleNodePointerEnd}
            onPointerCancel={handleNodePointerEnd}
            onClick={() => handleNodeClick({ kind: 'seal' })}
            style={{ WebkitTouchCallout: 'none' }}
            className={`relative shrink-0 h-10 px-3 sm:px-3.5 rounded-[14px] border-2 font-display text-xs font-extrabold inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] active:translate-y-0.5 ${
              allAnswered
                ? 'border-[#1A1429] bg-gradient-to-b from-[#FFE46B] to-[#FFD426] text-[#1A1429] shadow-[0_3.5px_0_#1A1429,0_0_20px_rgba(255,212,38,0.65)] hover:-translate-y-0.5 orias-seal-awakened'
                : 'border-[#C9BCFA] bg-gradient-to-b from-[#FFFFFF] to-[#F3EEFF] text-[#5227CC] shadow-[0_2.5px_0_rgba(147,210,255,0.55)] hover:-translate-y-0.5 hover:border-[#7C5AF0]'
            }`}
          >
            {/* Charging ring when hovering/holding the Final Seal */}
            {charging?.target.kind === 'seal' && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[12px] ring-2 ring-[#FFD426] animate-pulse"
              />
            )}
            <span className={allAnswered ? 'text-[#5227CC] text-sm' : 'text-[#7C5AF0] text-xs'}>
              ✦
            </span>
            <span className="whitespace-nowrap">
              {allAnswered ? 'Buka Hasil' : `${answeredCount}/${questions.length}`}
            </span>
          </button>
        </div>
      </div>
      </div>

      {/* Whisper-Light One-Line Guide */}
      <p className="mt-2 text-center font-mono text-[10px] text-[#7C86A2] px-2">
        Klik kristal untuk lompat/lewati · Arahkan kursor (atau tahan di HP) untuk membuka{' '}
        <span className="font-bold text-[#5227CC]">Kaca Magis</span> pratinjau soal
      </p>
    </div>
  );
}
