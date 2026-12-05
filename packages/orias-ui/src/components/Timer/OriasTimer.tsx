import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasTabs, type OriasTabOption } from '../Tabs/OriasTabs';
import { OriasTimerFace } from './OriasTimerFaces';
import {
  DEFAULT_POMODORO_CONFIG,
  computeTimerProgress,
  formatTimerClock,
  getNextPomodoroPhase,
  getPomodoroPhaseMeta,
  type OriasPomodoroConfig,
  type OriasPomodoroPhase,
  type OriasTimerMode,
  type OriasTimerSize,
  type OriasTimerStatus,
  type OriasTimerStyle,
} from '../../lib/utils/Timer/timer';

export interface UseOriasTimerOptions {
  initialMode?: OriasTimerMode;
  initialDurationSeconds?: number;
  pomodoroConfig?: Partial<OriasPomodoroConfig>;
  onComplete?: (info: {
    mode: OriasTimerMode;
    phase: OriasPomodoroPhase;
    completedFocusSessions: number;
  }) => void;
}

/**
 * useOriasTimer — Timestamp-Accurate Reusable Timer & Pomodoro Engine Hook
 * Shares identical state across all 8 visual timer styles so users can switch skins
 * mid-session without losing a single millisecond!
 */
export function useOriasTimer({
  initialMode = 'pomodoro',
  initialDurationSeconds = 25 * 60,
  pomodoroConfig,
  onComplete,
}: UseOriasTimerOptions = {}) {
  const pomConfig: OriasPomodoroConfig = useMemo(
    () => ({ ...DEFAULT_POMODORO_CONFIG, ...pomodoroConfig }),
    [
      pomodoroConfig?.focusSeconds,
      pomodoroConfig?.shortBreakSeconds,
      pomodoroConfig?.longBreakSeconds,
      pomodoroConfig?.longBreakEvery,
    ]
  );

  const [mode, setModeState] = useState<OriasTimerMode>(initialMode);
  const [phase, setPhase] = useState<OriasPomodoroPhase>('focus');
  const [status, setStatus] = useState<OriasTimerStatus>('idle');
  const [totalMs, setTotalMs] = useState<number>(
    initialMode === 'pomodoro'
      ? pomConfig.focusSeconds * 1000
      : Math.max(1, initialDurationSeconds) * 1000
  );
  const [currentMs, setCurrentMs] = useState<number>(
    initialMode === 'stopwatch'
      ? 0
      : initialMode === 'pomodoro'
        ? pomConfig.focusSeconds * 1000
        : Math.max(1, initialDurationSeconds) * 1000
  );
  const [completedFocusSessions, setCompletedFocusSessions] = useState(0);
  const [flipNonce, setFlipNonce] = useState(0);

  const anchorTimeRef = useRef<number>(0);
  const anchorMsRef = useRef<number>(currentMs);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (status !== 'running') return;

    anchorTimeRef.current = Date.now();
    anchorMsRef.current = currentMs;

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - anchorTimeRef.current;

      if (mode === 'stopwatch') {
        setCurrentMs(anchorMsRef.current + elapsed);
        return;
      }

      const nextRemaining = Math.max(0, anchorMsRef.current - elapsed);
      setCurrentMs(nextRemaining);

      if (nextRemaining <= 0) {
        window.clearInterval(interval);
        if (mode === 'pomodoro') {
          const next = getNextPomodoroPhase(
            phase,
            completedFocusSessions,
            pomConfig
          );
          setCompletedFocusSessions(next.nextFocusCount);
          onCompleteRef.current?.({
            mode,
            phase,
            completedFocusSessions: next.nextFocusCount,
          });
          setPhase(next.nextPhase);
          setTotalMs(next.nextDurationSeconds * 1000);
          setCurrentMs(next.nextDurationSeconds * 1000);
          setStatus('idle');
          setFlipNonce((n) => n + 1);
        } else {
          setStatus('completed');
          onCompleteRef.current?.({
            mode,
            phase,
            completedFocusSessions,
          });
        }
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [status, mode, phase, completedFocusSessions, pomConfig]);

  const start = useCallback(() => {
    if (mode !== 'stopwatch' && currentMs <= 0) {
      setCurrentMs(totalMs);
    }
    setStatus('running');
  }, [mode, currentMs, totalMs]);

  const pause = useCallback(() => {
    setStatus('paused');
  }, []);

  const toggle = useCallback(() => {
    if (status === 'running') {
      setStatus('paused');
    } else {
      if (mode !== 'stopwatch' && currentMs <= 0) {
        setCurrentMs(totalMs);
      }
      setStatus('running');
    }
  }, [status, mode, currentMs, totalMs]);

  const reset = useCallback(() => {
    setStatus('idle');
    setCurrentMs(mode === 'stopwatch' ? 0 : totalMs);
    setFlipNonce((n) => n + 1);
  }, [mode, totalMs]);

  const setDurationSeconds = useCallback(
    (seconds: number) => {
      const safeMs = Math.max(1, Math.round(seconds)) * 1000;
      setStatus('idle');
      setTotalMs(safeMs);
      if (mode !== 'stopwatch') {
        setCurrentMs(safeMs);
      }
      setFlipNonce((n) => n + 1);
    },
    [mode]
  );

  const setMode = useCallback(
    (nextMode: OriasTimerMode) => {
      setStatus('idle');
      setModeState(nextMode);
      if (nextMode === 'stopwatch') {
        setCurrentMs(0);
      } else if (nextMode === 'pomodoro') {
        setPhase('focus');
        const focusMs = pomConfig.focusSeconds * 1000;
        setTotalMs(focusMs);
        setCurrentMs(focusMs);
      } else {
        const defaultMs = Math.max(1, initialDurationSeconds) * 1000;
        setTotalMs(defaultMs);
        setCurrentMs(defaultMs);
      }
      setFlipNonce((n) => n + 1);
    },
    [pomConfig.focusSeconds, initialDurationSeconds]
  );

  const skipPhase = useCallback(() => {
    if (mode !== 'pomodoro') return;
    const next = getNextPomodoroPhase(phase, completedFocusSessions, pomConfig);
    setStatus('idle');
    setPhase(next.nextPhase);
    setCompletedFocusSessions(next.nextFocusCount);
    setTotalMs(next.nextDurationSeconds * 1000);
    setCurrentMs(next.nextDurationSeconds * 1000);
    setFlipNonce((n) => n + 1);
  }, [mode, phase, completedFocusSessions, pomConfig]);

  const progress = computeTimerProgress(currentMs, totalMs, mode);
  const formatted = formatTimerClock(currentMs, mode);

  return {
    mode,
    phase,
    status,
    currentMs,
    totalMs,
    progress,
    formatted,
    completedFocusSessions,
    flipNonce,
    longBreakEvery: pomConfig.longBreakEvery,
    start,
    pause,
    toggle,
    reset,
    setDurationSeconds,
    setMode,
    skipPhase,
  };
}

export interface OriasTimerPreset {
  label: string;
  seconds: number;
}

export interface OriasTimerProps {
  /** Which of the 8 iconic Orias timer styles to render */
  variant?: OriasTimerStyle;
  /** Initial timer engine mode (`'pomodoro'`, `'countdown'`, or `'stopwatch'`) */
  initialMode?: OriasTimerMode;
  /** Initial duration in seconds for countdown mode (default 1500 = 25m) */
  initialDurationSeconds?: number;
  /** Optional Pomodoro durations override */
  pomodoroConfig?: Partial<OriasPomodoroConfig>;
  /** `'compact'` (for Habit Tracker cards), `'md'` (default), or `'lg'` */
  size?: OriasTimerSize;
  /** Optional habit/session title shown above the timer */
  title?: string;
  /** Show Countdown / Pomodoro / Stopwatch switcher (default true) */
  showModeSwitcher?: boolean;
  /** Show quick duration preset buttons (default true) */
  showPresets?: boolean;
  /** Custom quick duration presets */
  presets?: readonly OriasTimerPreset[];
  /** Show play/pause/reset controls (default true) */
  showControls?: boolean;
  /** Fired whenever a timer or Pomodoro focus/break phase finishes */
  onComplete?: UseOriasTimerOptions['onComplete'];
  /** Omit outer crystal card container when embedded inside another card/stage (default false) */
  frameless?: boolean;
  className?: string;
  testId?: string;
}

const MODE_TABS: readonly OriasTabOption<OriasTimerMode>[] = [
  { id: 'pomodoro', label: 'Pomodoro' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'stopwatch', label: 'Stopwatch' },
];

const DEFAULT_PRESETS: readonly OriasTimerPreset[] = [
  { label: '15 dtk', seconds: 15 },
  { label: '5 mnt', seconds: 5 * 60 },
  { label: '25 mnt', seconds: 25 * 60 },
  { label: '45 mnt', seconds: 45 * 60 },
];

/**
 * OriasTimer — Complete Reusable Multi-Style Timer & Pomodoro Component
 * Drop into any Web Timer app OR Habit Tracker card (`size="compact"`),
 * with seamless live switching across all 8 iconic Orias timer styles!
 */
export function OriasTimer({
  variant = 'hourglass',
  initialMode = 'pomodoro',
  initialDurationSeconds = 25 * 60,
  pomodoroConfig,
  size = 'md',
  title,
  showModeSwitcher = true,
  showPresets = true,
  presets = DEFAULT_PRESETS,
  showControls = true,
  onComplete,
  frameless = false,
  className = '',
  testId = `orias-timer-${variant}`,
}: OriasTimerProps) {
  const timer = useOriasTimer({
    initialMode,
    initialDurationSeconds,
    pomodoroConfig,
    onComplete,
  });

  const phaseMeta = getPomodoroPhaseMeta(timer.phase);
  const isCompact = size === 'compact';

  return (
    <div
      data-testid={testId}
      data-timer-variant={variant}
      data-timer-mode={timer.mode}
      className={`relative ${
        frameless
          ? isCompact
            ? 'space-y-3.5'
            : 'space-y-5'
          : `rounded-[24px] border-[1.5px] border-[#DCE6F7] bg-gradient-to-b from-[#FFFFFF] via-[#FBFBFF] to-[#F4F8FF] ${
              isCompact ? 'p-4 space-y-3.5' : 'p-5 sm:p-7 space-y-5'
            } shadow-[0_6px_0_rgba(147,210,255,0.34),0_20px_42px_-24px_rgba(82,39,204,0.22)]`
      } flex flex-col items-center ${className}`}
    >
      {/* Top Bar: Optional Habit/Session Title & Mode Switcher */}
      {(title || showModeSwitcher) && (
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          {title ? (
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base font-bold text-[#1A1429] truncate">
                {title}
              </p>
              {timer.mode === 'pomodoro' && (
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                  {phaseMeta.label} · Sesi #{timer.completedFocusSessions + 1}
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {timer.mode === 'pomodoro' && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: phaseMeta.softBg,
                    color: phaseMeta.accentHex,
                  }}
                >
                  <span>✦</span>
                  <span>{phaseMeta.label}</span>
                </span>
              )}
            </div>
          )}

          {showModeSwitcher && (
            <OriasTabs<OriasTimerMode>
              tabs={MODE_TABS}
              value={timer.mode}
              size="xs"
              ariaLabel="Pilih mode timer"
              onChange={(next) => timer.setMode(next)}
            />
          )}
        </div>
      )}

      {/* Main Visual Timer Face (1 of 8 Iconic Styles!) */}
      <div className="w-full flex items-center justify-center py-1">
        <OriasTimerFace
          variant={variant}
          currentMs={timer.currentMs}
          totalMs={timer.totalMs}
          progress={timer.progress}
          mode={timer.mode}
          phase={timer.phase}
          status={timer.status}
          size={size}
          flipNonce={timer.flipNonce}
          testId={`${testId}-face`}
        />
      </div>

      {/* Pomodoro Session Star Progress Dots */}
      {timer.mode === 'pomodoro' && (
        <div
          aria-label={`Sesi fokus selesai: ${timer.completedFocusSessions}`}
          className="flex items-center gap-2"
        >
          {Array.from({ length: timer.longBreakEvery }, (_, idx) => {
            const filled = idx < timer.completedFocusSessions % timer.longBreakEvery ||
              (timer.completedFocusSessions > 0 &&
                timer.completedFocusSessions % timer.longBreakEvery === 0 &&
                timer.phase === 'long-break');
            return (
              <span
                key={idx}
                className={`text-sm transition-all duration-300 ${
                  filled
                    ? 'text-[#FFD426] scale-115 drop-shadow-[0_0_6px_rgba(255,212,38,0.85)]'
                    : 'text-[#CBD5E1]'
                }`}
              >
                ✦
              </span>
            );
          })}
          <span className="ml-1 font-mono text-[11px] font-semibold text-[#545A6E] tabular-nums">
            {timer.completedFocusSessions} fokus selesai
          </span>
        </div>
      )}

      {/* Quick Duration Presets (Hidden in Stopwatch) */}
      {showPresets && timer.mode !== 'stopwatch' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {presets.map((preset) => {
            const active = Math.round(timer.totalMs / 1000) === preset.seconds;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => timer.setDurationSeconds(preset.seconds)}
                aria-pressed={active}
                className={`px-2.5 py-1 rounded-[10px] border font-mono text-[11px] font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#EFEAFE] border-[#5227CC] text-[#5227CC] shadow-[0_2px_0_rgba(82,39,204,0.2)]'
                    : 'bg-white border-[#D4DBE6] text-[#545A6E] hover:border-[#93D2FF] hover:text-[#1A1429]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Tactile Crystal Transport Controls */}
      {showControls && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <OriasButton
            variant={timer.status === 'running' ? 'citrine' : 'primary'}
            size={isCompact ? 'sm' : 'md'}
            iconId={timer.status === 'running' ? 'clock' : 'play'}
            onClick={timer.toggle}
          >
            <span>
              {timer.status === 'running'
                ? 'Jeda'
                : timer.status === 'paused'
                  ? 'Lanjutkan'
                  : 'Mulai'}
            </span>
          </OriasButton>

          <OriasButton
            variant="outline"
            size={isCompact ? 'sm' : 'md'}
            iconId="reset"
            onClick={timer.reset}
          >
            <span>Reset</span>
          </OriasButton>

          {timer.mode === 'pomodoro' && (
            <OriasButton
              variant="ice"
              size={isCompact ? 'sm' : 'md'}
              iconId="chevron-right"
              onClick={timer.skipPhase}
            >
              <span>Fase Berikutnya</span>
            </OriasButton>
          )}
        </div>
      )}

      {timer.status === 'completed' && (
        <p
          role="status"
          aria-live="polite"
          className="text-xs font-bold text-[#5227CC]"
        >
          ✦ Waktu habis! Sesi selesai dengan sempurna.
        </p>
      )}
    </div>
  );
}
