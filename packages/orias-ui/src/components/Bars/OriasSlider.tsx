import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  computeThumbStarAngle,
  normalizeSliderRange,
  pickClosestThumbIndex,
  sliderRatioToValue,
  sliderValueToPercent,
  snapSliderValue,
  type OriasSliderMark,
  type OriasSliderSize,
  type OriasSliderTone,
} from '../../lib/utils/Bars/slider';

export interface OriasSliderBaseProps {
  /** Minimum value (default 0) */
  min?: number;
  /** Maximum value (default 100) */
  max?: number;
  /** Step increment (default 1) */
  step?: number;
  /** Optional label shown above the slider */
  label?: string;
  /** Optional helper caption below the label */
  description?: string;
  /** Color family matching Orias 4-color crystal palette */
  tone?: OriasSliderTone;
  /** Track & crystal thumb size preset */
  size?: OriasSliderSize;
  /** Optional milestone diamond ticks along the track */
  marks?: readonly OriasSliderMark[];
  /** Controls visibility of the floating prism value bubble above the thumb */
  showTooltip?: 'auto' | 'always' | 'never';
  /** Show header value pill beside label (default true when label is provided) */
  showValueBadge?: boolean;
  /** Show min & max boundary labels beside the track */
  showMinMax?: boolean;
  /** Custom formatter for value display (e.g. `(v) => `${v} detik`` or `Rp ${v}rb`) */
  formatValue?: (value: number) => string;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

export interface OriasSliderProps extends OriasSliderBaseProps {
  /** Controlled single value */
  value?: number;
  /** Uncontrolled initial single value */
  defaultValue?: number;
  /** Fired whenever the value changes */
  onChange?: (value: number) => void;
}

export interface OriasRangeSliderProps extends OriasSliderBaseProps {
  /** Controlled dual-thumb range tuple [start, end] */
  value?: readonly [number, number];
  /** Uncontrolled initial range tuple */
  defaultValue?: readonly [number, number];
  /** Minimum gap enforced between the two thumbs (default 0) */
  minGap?: number;
  /** Fired whenever either thumb moves */
  onChange?: (value: [number, number]) => void;
}

const TONE_FILL: Record<OriasSliderTone, string> = {
  prism: 'linear-gradient(95deg, #5227CC 0%, #49A6F2 48%, #93D2FF 74%, #FFD426 100%)',
  royal: 'linear-gradient(95deg, #3B1899 0%, #5227CC 55%, #8D6BF7 100%)',
  ice: 'linear-gradient(95deg, #0A549E 0%, #49A6F2 55%, #93D2FF 100%)',
  citrine: 'linear-gradient(95deg, #D99B00 0%, #F5BE00 50%, #FFD426 100%)',
};

const TONE_GLOW: Record<OriasSliderTone, string> = {
  prism: 'rgba(73, 166, 242, 0.45)',
  royal: 'rgba(82, 39, 204, 0.42)',
  ice: 'rgba(73, 166, 242, 0.48)',
  citrine: 'rgba(255, 212, 38, 0.56)',
};

const TONE_THUMB_RING: Record<OriasSliderTone, { core: string; star: string; badgeBg: string; badgeText: string }> = {
  prism: {
    core: 'linear-gradient(145deg, #FFF7C2 0%, #FFD426 56%, #F2B705 100%)',
    star: '#5227CC',
    badgeBg: 'bg-[#EFEAFE] border-[#D4C5FC]',
    badgeText: 'text-[#5227CC]',
  },
  royal: {
    core: 'linear-gradient(145deg, #9C7CF8 0%, #6D44EA 52%, #5227CC 100%)',
    star: '#FFD426',
    badgeBg: 'bg-[#EFEAFE] border-[#C9B6FB]',
    badgeText: 'text-[#5227CC]',
  },
  ice: {
    core: 'linear-gradient(145deg, #E8F6FF 0%, #93D2FF 52%, #49A6F2 100%)',
    star: '#1A1429',
    badgeBg: 'bg-[#E8F5FF] border-[#93D2FF]',
    badgeText: 'text-[#0A549E]',
  },
  citrine: {
    core: 'linear-gradient(145deg, #FFFDF0 0%, #FFE47A 45%, #FFD426 100%)',
    star: '#1A1429',
    badgeBg: 'bg-[#FFF9DB] border-[#FFD426]',
    badgeText: 'text-[#6E5300]',
  },
};

const TRACK_SIZE: Record<OriasSliderSize, { track: string; thumbPx: number; starPx: number }> = {
  sm: { track: 'h-2.5', thumbPx: 22, starPx: 11 },
  md: { track: 'h-3.5', thumbPx: 28, starPx: 14 },
  lg: { track: 'h-4.5', thumbPx: 32, starPx: 16 },
};

const THUMB_SPARKS = [
  { sx: '-24px', sy: '-22px', color: '#FFD426' },
  { sx: '24px', sy: '-20px', color: '#49A6F2' },
  { sx: '0px', sy: '-30px', color: '#7C5AF0' },
  { sx: '-18px', sy: '18px', color: '#93D2FF' },
  { sx: '18px', sy: '18px', color: '#FFD426' },
] as const;

function ThumbStarBurst({ burstKey }: { burstKey: number }) {
  if (burstKey <= 0) return null;
  return (
    <span
      key={`thumb-burst-${burstKey}`}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {THUMB_SPARKS.map((sp, i) => (
        <svg
          key={i}
          width="9"
          height="9"
          viewBox="0 0 16 16"
          fill="none"
          className="orias-spark-particle"
          style={
            {
              '--sx': sp.sx,
              '--sy': sp.sy,
            } as CSSProperties
          }
        >
          <path
            d="M8 0.5L10 6L15.5 8L10 10L8 15.5L6 10L0.5 8L6 6L8 0.5Z"
            fill={sp.color}
          />
        </svg>
      ))}
    </span>
  );
}

interface InternalSliderEngineProps extends OriasSliderBaseProps {
  mode: 'single' | 'range';
  values: [number] | [number, number];
  minGap?: number;
  onValuesChange: (next: [number] | [number, number]) => void;
}

function OriasSliderEngine({
  mode,
  values,
  min = 0,
  max = 100,
  step = 1,
  minGap = 0,
  label,
  description,
  tone = 'prism',
  size = 'md',
  marks,
  showTooltip = 'auto',
  showValueBadge,
  showMinMax = false,
  formatValue = (v) => String(v),
  disabled = false,
  ariaLabel,
  className = '',
  testId = 'orias-slider',
  onValuesChange,
}: InternalSliderEngineProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [draggingThumb, setDraggingThumb] = useState<number | null>(null);
  const [hoveredThumb, setHoveredThumb] = useState<number | null>(null);
  const [sparkKey, setSparkKey] = useState(0);
  const lastSnappedRef = useRef<string>(values.join(','));

  const sizeCfg = TRACK_SIZE[size];
  const toneCfg = TONE_THUMB_RING[tone];

  const triggerSparkIfSpecial = useCallback(
    (nextVal: number) => {
      const hitBoundary = nextVal === max || nextVal === min;
      const hitMark = marks?.some((m) => m.value === nextVal);
      if (hitBoundary || hitMark) {
        setSparkKey((k) => k + 1);
      }
    },
    [max, min, marks]
  );

  const commitThumbValue = useCallback(
    (thumbIdx: number, rawNext: number) => {
      const snapped = snapSliderValue(rawNext, min, max, step);
      if (mode === 'single') {
        const key = String(snapped);
        if (key !== lastSnappedRef.current) {
          lastSnappedRef.current = key;
          triggerSparkIfSpecial(snapped);
          onValuesChange([snapped]);
        }
        return;
      }

      const current: [number, number] = [values[0], values[1] ?? values[0]];
      const safeGap = Math.max(0, Math.min(max - min, minGap));
      let nextPair: [number, number];
      if (thumbIdx === 0) {
        const bounded = Math.min(snapped, current[1] - safeGap);
        nextPair = [snapSliderValue(bounded, min, max, step), current[1]];
      } else {
        const bounded = Math.max(snapped, current[0] + safeGap);
        nextPair = [current[0], snapSliderValue(bounded, min, max, step)];
      }
      const key = nextPair.join(',');
      if (key !== lastSnappedRef.current) {
        lastSnappedRef.current = key;
        triggerSparkIfSpecial(thumbIdx === 0 ? nextPair[0] : nextPair[1]);
        onValuesChange(nextPair);
      }
    },
    [min, max, step, minGap, mode, values, onValuesChange, triggerSparkIfSpecial]
  );

  const resolveValueFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return min;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return min;
      const ratio = (clientX - rect.left) / rect.width;
      return sliderRatioToValue(ratio, min, max, step);
    },
    [min, max, step]
  );

  const handleTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    const clickedValue = resolveValueFromClientX(e.clientX);
    const activeIdx =
      mode === 'single'
        ? 0
        : pickClosestThumbIndex(clickedValue, [values[0], values[1] ?? values[0]]);

    setDraggingThumb(activeIdx);
    commitThumbValue(activeIdx, clickedValue);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleTrackPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || draggingThumb === null) return;
    const nextValue = resolveValueFromClientX(e.clientX);
    commitThumbValue(draggingThumb, nextValue);
  };

  const handleTrackPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingThumb === null) return;
    setDraggingThumb(null);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleThumbKeyDown = (thumbIdx: number, e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const currentVal = values[thumbIdx] ?? min;
    const jumpStep = Math.max(step, (max - min) / 10);
    let nextVal: number | null = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') nextVal = currentVal + step;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') nextVal = currentVal - step;
    else if (e.key === 'PageUp') nextVal = currentVal + jumpStep;
    else if (e.key === 'PageDown') nextVal = currentVal - jumpStep;
    else if (e.key === 'Home') nextVal = min;
    else if (e.key === 'End') nextVal = max;

    if (nextVal !== null) {
      e.preventDefault();
      commitThumbValue(thumbIdx, nextVal);
    }
  };

  const pct0 = sliderValueToPercent(values[0], min, max);
  const pct1 = mode === 'range' ? sliderValueToPercent(values[1] ?? values[0], min, max) : pct0;
  const fillLeft = mode === 'range' ? Math.min(pct0, pct1) : 0;
  const fillWidth = mode === 'range' ? Math.abs(pct1 - pct0) : pct0;

  const shouldShowHeaderBadge = showValueBadge ?? Boolean(label);
  const badgeSummary =
    mode === 'range'
      ? `${formatValue(values[0])} – ${formatValue(values[1] ?? values[0])}`
      : formatValue(values[0]);

  return (
    <div
      data-testid={testId}
      data-tone={tone}
      data-disabled={disabled ? 'true' : 'false'}
      className={`w-full select-none ${disabled ? 'opacity-55' : ''} ${className}`}
    >
      {/* Optional Header: Label + Radiant Value Badge */}
      {(label || shouldShowHeaderBadge || description) && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="min-w-0">
            {label && (
              <p className="font-display text-xs sm:text-sm font-bold text-[#1A1429]">
                {label}
              </p>
            )}
            {description && (
              <p className="text-[11px] text-[#545A6E] mt-0.5">{description}</p>
            )}
          </div>
          {shouldShowHeaderBadge && (
            <span
              data-testid={`${testId}-value`}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-extrabold tabular-nums ${toneCfg.badgeBg} ${toneCfg.badgeText}`}
            >
              <span className="text-[#FFD426] drop-shadow-[0_1px_1px_rgba(26,20,41,0.45)]">
                ✦
              </span>
              <span>{badgeSummary}</span>
            </span>
          )}
        </div>
      )}

      {/* Main Interactive Crystal Track Row */}
      <div className="flex items-center gap-3">
        {showMinMax && (
          <span className="font-mono text-[10px] font-bold text-[#6F7894] tabular-nums shrink-0">
            {formatValue(min)}
          </span>
        )}

        <div
          ref={trackRef}
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={handleTrackPointerUp}
          onPointerCancel={handleTrackPointerUp}
          className={`relative flex-1 flex items-center py-3 touch-none ${
            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          {/* Recessed Silver-Crystal Groove Track */}
          <div
            className={`relative w-full ${sizeCfg.track} rounded-full border border-[#D4DFEE] bg-gradient-to-b from-[#E5ECF7] to-[#F4F7FC] shadow-[inset_0_2px_4px_rgba(26,20,41,0.09)] overflow-hidden`}
          >
            {/* Active Liquid 4-Color Prism Fill + Flowing Starlight Shimmer */}
            <div
              className="absolute inset-y-0 rounded-full overflow-hidden transition-[box-shadow] duration-200"
              style={{
                left: `${fillLeft}%`,
                width: `${fillWidth}%`,
                background: TONE_FILL[tone],
                boxShadow:
                  draggingThumb !== null
                    ? `0 0 18px ${TONE_GLOW[tone]}, inset 0 1px 0 rgba(255,255,255,0.5)`
                    : `0 0 10px ${TONE_GLOW[tone]}, inset 0 1px 0 rgba(255,255,255,0.45)`,
              }}
            >
              <div
                aria-hidden="true"
                className="orias-slider-shimmer absolute inset-0 opacity-65"
              />
            </div>
          </div>

          {/* Optional Clickable Crystal Diamond Milestone Pips */}
          {marks && marks.length > 0 && (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
              {marks.map((mark, mIdx) => {
                const mp = sliderValueToPercent(mark.value, min, max);
                const isPassed =
                  mode === 'range'
                    ? mark.value >= values[0] && mark.value <= (values[1] ?? values[0])
                    : mark.value <= values[0];
                return (
                  <span
                    key={`${mark.value}-${mIdx}`}
                    aria-hidden="true"
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 rounded-[2px] border transition-all duration-200 ${
                      isPassed
                        ? 'bg-[#FFD426] border-[#1A1429] scale-105 shadow-[0_0_8px_rgba(255,212,38,0.8)]'
                        : 'bg-white border-[#B9C7E0]'
                    }`}
                    style={{ left: `${mp}%` }}
                  />
                );
              })}
            </div>
          )}

          {/* Sculpted 3D Crystal Star Thumb(s) */}
          {values.map((val, thumbIdx) => {
            const pct = sliderValueToPercent(val, min, max);
            const starDeg = computeThumbStarAngle(pct);
            const isDragging = draggingThumb === thumbIdx;
            const isHovered = hoveredThumb === thumbIdx;
            const showBubble =
              showTooltip === 'always' ||
              (showTooltip === 'auto' && (isDragging || isHovered));

            return (
              <div
                key={thumbIdx}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                style={{ left: `${pct}%` }}
              >
                {/* Floating Prism Value Bubble (Outer positioned, inner animated — zero transform clash!) */}
                {showBubble && (
                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 z-30">
                    <div className="orias-tooltip-pop-top whitespace-nowrap rounded-[12px] border-[1.5px] border-[#5227CC] bg-gradient-to-b from-[#FFFFFF] via-[#FAF8FF] to-[#EEF5FF] px-2.5 py-1 font-mono text-[11px] font-extrabold text-[#1A1429] shadow-[0_4px_0_rgba(82,39,204,0.22),0_10px_22px_-8px_rgba(82,39,204,0.42)] flex items-center gap-1">
                      <span className="text-[#FFD426] drop-shadow-[0_1px_1px_#1A1429]">✦</span>
                      <span>{formatValue(val)}</span>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#EEF5FF] border-r-[1.5px] border-b-[1.5px] border-[#5227CC]"
                      />
                    </div>
                  </div>
                )}

                {/* Radiant Drag Halo Ring */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-2 rounded-full transition-all duration-200 ${
                    isDragging
                      ? 'opacity-100 scale-110'
                      : isHovered
                        ? 'opacity-65 scale-100'
                        : 'opacity-0 scale-75'
                  }`}
                  style={{
                    background: `radial-gradient(circle, ${TONE_GLOW[tone]} 0%, transparent 72%)`,
                  }}
                />

                {/* Interactive Focusable Crystal Star Gem Knob */}
                <div
                  role="slider"
                  tabIndex={disabled ? -1 : 0}
                  aria-label={
                    ariaLabel ??
                    (label
                      ? mode === 'range'
                        ? `${label} (${thumbIdx === 0 ? 'minimum' : 'maksimum'})`
                        : label
                      : 'Penggeser nilai')
                  }
                  aria-valuemin={min}
                  aria-valuemax={max}
                  aria-valuenow={val}
                  aria-valuetext={formatValue(val)}
                  aria-disabled={disabled}
                  data-testid={`${testId}-thumb-${thumbIdx}`}
                  onMouseEnter={() => setHoveredThumb(thumbIdx)}
                  onMouseLeave={() => setHoveredThumb((h) => (h === thumbIdx ? null : h))}
                  onFocus={() => setHoveredThumb(thumbIdx)}
                  onBlur={() => setHoveredThumb((h) => (h === thumbIdx ? null : h))}
                  onKeyDown={(e) => handleThumbKeyDown(thumbIdx, e)}
                  className={`relative rounded-full border-[2.4px] border-[#1A1429] flex items-center justify-center transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] focus-visible:ring-offset-2 ${
                    isDragging
                      ? 'scale-118 shadow-[0_5px_0_rgba(26,20,41,0.3),0_0_20px_rgba(255,212,38,0.75)]'
                      : isHovered
                        ? 'scale-110 shadow-[0_4px_0_rgba(26,20,41,0.28),0_0_14px_rgba(73,166,242,0.55)]'
                        : 'scale-100 shadow-[0_3px_0_rgba(26,20,41,0.25),0_6px_12px_-4px_rgba(82,39,204,0.35)]'
                  }`}
                  style={{
                    width: sizeCfg.thumbPx,
                    height: sizeCfg.thumbPx,
                    background: toneCfg.core,
                  }}
                >
                  <ThumbStarBurst burstKey={isDragging || isHovered ? sparkKey : 0} />

                  {/* Playful Rotating 4-Point Crystal Star Emblem Inside Thumb */}
                  <svg
                    width={sizeCfg.starPx}
                    height={sizeCfg.starPx}
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-150"
                    style={{ transform: `rotate(${starDeg}deg)` }}
                  >
                    <path
                      d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
                      fill={toneCfg.star}
                    />
                    <circle cx="8" cy="8" r="1.5" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {showMinMax && (
          <span className="font-mono text-[10px] font-bold text-[#6F7894] tabular-nums shrink-0">
            {formatValue(max)}
          </span>
        )}
      </div>

      {/* Clickable Milestone Labels Row */}
      {marks && marks.some((m) => m.label) && (
        <div
          className={`relative h-5 mt-1 ${showMinMax ? 'mx-9' : ''}`}
          aria-hidden="true"
        >
          {marks.map((mark, mIdx) => {
            if (!mark.label) return null;
            const mp = sliderValueToPercent(mark.value, min, max);
            const isExact = values.includes(mark.value);
            return (
              <button
                key={`${mark.value}-${mIdx}`}
                type="button"
                disabled={disabled}
                onClick={() => {
                  const idx =
                    mode === 'single'
                      ? 0
                      : pickClosestThumbIndex(mark.value, [values[0], values[1] ?? values[0]]);
                  commitThumbValue(idx, mark.value);
                }}
                style={{ left: `${mp}%` }}
                className={`absolute -translate-x-1/2 font-mono text-[10px] font-bold transition-colors cursor-pointer disabled:cursor-not-allowed ${
                  isExact ? 'text-[#5227CC]' : 'text-[#7C86A2] hover:text-[#5227CC]'
                }`}
              >
                {mark.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * OriasSlider — Playful Magical Crystal Star Range Slider (Single Value)
 */
export function OriasSlider({
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  ...rest
}: OriasSliderProps) {
  const [internalVal, setInternalVal] = useState<number>(() =>
    snapSliderValue(defaultValue ?? min, min, max, step)
  );
  const current =
    value !== undefined ? snapSliderValue(value, min, max, step) : internalVal;

  const handleChange = useCallback(
    (next: [number] | [number, number]) => {
      if (value === undefined) setInternalVal(next[0]);
      onChange?.(next[0]);
    },
    [value, onChange]
  );

  return (
    <OriasSliderEngine
      {...rest}
      mode="single"
      min={min}
      max={max}
      step={step}
      values={[current]}
      onValuesChange={handleChange}
    />
  );
}

/**
 * OriasRangeSlider — Playful Magical Dual-Thumb Crystal Range Slider (Min–Max Interval)
 */
export function OriasRangeSlider({
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  minGap = 0,
  onChange,
  ...rest
}: OriasRangeSliderProps) {
  const [internalRange, setInternalRange] = useState<[number, number]>(() =>
    normalizeSliderRange(
      defaultValue ?? [min + (max - min) * 0.2, min + (max - min) * 0.8],
      min,
      max,
      step,
      minGap
    )
  );

  const current =
    value !== undefined
      ? normalizeSliderRange(value, min, max, step, minGap)
      : internalRange;

  const handleChange = useCallback(
    (next: [number] | [number, number]) => {
      const pair: [number, number] = [next[0], next[1] ?? next[0]];
      if (value === undefined) setInternalRange(pair);
      onChange?.(pair);
    },
    [value, onChange]
  );

  return (
    <OriasSliderEngine
      {...rest}
      mode="range"
      min={min}
      max={max}
      step={step}
      minGap={minGap}
      values={current}
      onValuesChange={handleChange}
    />
  );
}
