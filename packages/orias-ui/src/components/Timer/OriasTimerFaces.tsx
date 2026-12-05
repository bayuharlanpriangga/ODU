import {
  formatTimerClock,
  getPomodoroPhaseMeta,
  type OriasPomodoroPhase,
  type OriasTimerMode,
  type OriasTimerSize,
  type OriasTimerStatus,
  type OriasTimerStyle,
} from '../../lib/utils/Timer/timer';
import { FlipClockFace } from './FlipClock';
import { WedgeFace } from './IrisanWaktu';
import { HourglassFace } from './JamPasir';
import { CandleFace } from './LilinSihir';
import { MatrixFace } from './MatriksBintang';
import { OrbitFace } from './OrbitKomet';
import { PotionFace } from './TabungRamuan';
import { ZenFace } from './ZenDigital';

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

