import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAstrologyIcon } from '../Metaphysics/Astrology/Icons/OriasAstrologyIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';
import {
  clampTimeValue,
  clockDegToPoint,
  clockValueToDeg,
  formatOriasTime,
  formatTime24,
  getCelestialSkyPhase,
  parseOriasTime,
  pointerToClockHour,
  pointerToClockMinute,
  type OriasTimeFormat,
  type OriasTimeValue,
} from '../../lib/utils/DateTime/time';

export type OriasTimePickerSize = 'sm' | 'md' | 'lg';

export interface OriasTimeDialProps {
  /** Current time value (controlled) */
  value?: OriasTimeValue | null;
  /** Default time when uncontrolled (defaults to 09:30) */
  defaultValue?: OriasTimeValue;
  /** Change callback receiving updated `{ hours, minutes }` */
  onChange?: (time: OriasTimeValue) => void;
  /** Clock display format (`'24h'` dual-ring or `'12h'` with AM/PM pill) */
  format?: OriasTimeFormat;
  /** Minute snap step on dial (default `1` for pinpoint astrology birth-time accuracy) */
  minuteStep?: number;
  /** Show celestial quick time presets (`Fajar`, `Siang`, `Senja`, `Malam`, `Sekarang`) */
  showPresets?: boolean;
  /** Show direct `"HH:MM"` keyboard input + `-1/+1` minute steppers (default true) */
  showQuickInput?: boolean;
  /** Size preset: 'sm' (default, compact for modals/forms), 'md', 'lg', or 'auto' */
  size?: OriasGlobalSize;
  /** Optional callback triggered when user clicks Done/Confirm inside popover */
  onConfirm?: (time: OriasTimeValue) => void;
  className?: string;
  testId?: string;
}

export interface OriasTimePickerProps {
  value?: OriasTimeValue | null;
  onChange?: (time: OriasTimeValue | null) => void;
  format?: OriasTimeFormat;
  minuteStep?: number;
  label?: string;
  placeholder?: string;
  clearable?: boolean;
  disabled?: boolean;
  showPresets?: boolean;
  /** Size preset for trigger and floating clock dial ('sm' default, 'md', 'lg', or 'auto') */
  size?: OriasGlobalSize;
  /** Optional independent size override for the floating OriasTimeDial */
  dialSize?: OriasGlobalSize;
  /** Optional extra className for the floating popover container */
  popoverClassName?: string;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const TIME_DIAL_SIZE_CFG: Record<
  OriasTimePickerSize,
  {
    maxWidth: string;
    dialPx: number;
    headerPad: string;
    phaseIconBox: string;
    phaseIconSize: number;
    readoutBtn: string;
    bodyPad: string;
    hintText: string;
    stepBtn: string;
    typedInput: string;
    presetBtn: string;
    confirmBtn: string;
    estWidth: number;
    estHeight: number;
  }
> = {
  sm: {
    maxWidth: 'max-w-[248px]',
    dialPx: 164,
    headerPad: 'px-3 pt-2.5 pb-2.5',
    phaseIconBox: 'w-7 h-7 rounded-[9px]',
    phaseIconSize: 15,
    readoutBtn: 'px-1.5 py-0.5 rounded-[8px] text-base',
    bodyPad: 'px-3 pt-2.5 pb-2.5 gap-2',
    hintText: 'text-[10px]',
    stepBtn: 'px-2 py-1 rounded-[8px] text-[10px]',
    typedInput: 'w-20 px-2 py-1 rounded-[8px] text-[11px]',
    presetBtn: 'px-1.5 py-0.5 rounded-[7px] text-[9.5px]',
    confirmBtn: 'py-1.5 rounded-[9px] text-[11px]',
    estWidth: 248,
    estHeight: 345,
  },
  md: {
    maxWidth: 'max-w-[280px]',
    dialPx: 192,
    headerPad: 'px-3.5 pt-3 pb-3',
    phaseIconBox: 'w-7.5 h-7.5 rounded-[10px]',
    phaseIconSize: 16,
    readoutBtn: 'px-2 py-1 rounded-[9px] text-lg',
    bodyPad: 'px-3.5 pt-3 pb-2.5 gap-2.5',
    hintText: 'text-[10px]',
    stepBtn: 'px-2.5 py-1 rounded-[9px] text-[11px]',
    typedInput: 'w-22 px-2 py-1 rounded-[9px] text-xs',
    presetBtn: 'px-2 py-0.5 rounded-[8px] text-[10px]',
    confirmBtn: 'py-1.5 rounded-[10px] text-xs',
    estWidth: 280,
    estHeight: 390,
  },
  lg: {
    maxWidth: 'max-w-[312px]',
    dialPx: 224,
    headerPad: 'px-4 pt-3.5 pb-3.5',
    phaseIconBox: 'w-8 h-8 rounded-[11px]',
    phaseIconSize: 18,
    readoutBtn: 'px-2 py-1 rounded-[10px] text-xl',
    bodyPad: 'px-4 pt-4 pb-3 gap-3',
    hintText: 'text-[10.5px]',
    stepBtn: 'px-2.5 py-1.5 rounded-[10px] text-[11px]',
    typedInput: 'w-24 px-2.5 py-1.5 rounded-[10px] text-xs',
    presetBtn: 'px-2 py-1 rounded-[8px] text-[10px]',
    confirmBtn: 'py-2 rounded-[11px] text-xs',
    estWidth: 312,
    estHeight: 445,
  },
};

const TIME_PICKER_TRIGGER_CFG: Record<
  OriasTimePickerSize,
  {
    triggerHeight: string;
    iconBox: string;
    iconSize: number;
    textSize: string;
  }
> = {
  sm: {
    triggerHeight: 'h-9 px-2.5',
    iconBox: 'w-6 h-6 rounded-[7px]',
    iconSize: 14,
    textSize: 'text-xs',
  },
  md: {
    triggerHeight: 'h-10 px-3',
    iconBox: 'w-6.5 h-6.5 rounded-[8px]',
    iconSize: 15,
    textSize: 'text-sm',
  },
  lg: {
    triggerHeight: 'h-12 px-3.5',
    iconBox: 'w-7 h-7 rounded-[9px]',
    iconSize: 16,
    textSize: 'text-sm',
  },
};

const CELESTIAL_PRESETS: readonly { label: string; time: OriasTimeValue }[] = [
  { label: 'Fajar', time: { hours: 6, minutes: 0 } },
  { label: 'Siang', time: { hours: 12, minutes: 0 } },
  { label: 'Senja', time: { hours: 18, minutes: 0 } },
  { label: 'Malam', time: { hours: 22, minutes: 0 } },
];

const DIAL_SIZE = 224;
const DIAL_CENTER = DIAL_SIZE / 2;
const OUTER_NUM_R = 86;
const INNER_NUM_R = 54;

/**
 * OriasTimeDial — Distinct Magical-Playful Celestial Chrono-Dial (Astrolabe Clock)
 * Features a dynamic sky-phase header (Fajar / Siang / Senja / Malam), draggable circular
 * crystal clock face with Citrine star-tipped hand, 1-minute precision, and direct typing.
 */
export function OriasTimeDial({
  value,
  defaultValue = { hours: 9, minutes: 30 },
  onChange,
  format = '24h',
  minuteStep = 1,
  showPresets = true,
  showQuickInput = true,
  size,
  onConfirm,
  className = '',
  testId = 'orias-time-dial',
}: OriasTimeDialProps) {
  const resolvedSize = useOriasSize(size);
  const sz = TIME_DIAL_SIZE_CFG[resolvedSize];
  const isControlled = value !== undefined;
  const [internalTime, setInternalTime] = useState<OriasTimeValue>(() =>
    clampTimeValue(defaultValue.hours, defaultValue.minutes)
  );
  const current = clampTimeValue(
    (isControlled ? value ?? defaultValue : internalTime).hours,
    (isControlled ? value ?? defaultValue : internalTime).minutes
  );

  const [dialMode, setDialMode] = useState<'hours' | 'minutes'>('hours');
  const [typedDraft, setTypedDraft] = useState<string>(() => formatTime24(current));
  const [isDraggingDial, setIsDraggingDial] = useState(false);

  const dialRef = useRef<SVGSVGElement | null>(null);
  const skyPhase = getCelestialSkyPhase(current.hours);

  useEffect(() => {
    setTypedDraft(formatTime24(current));
  }, [current.hours, current.minutes]);

  const commitTime = useCallback(
    (nextHours: number, nextMinutes: number) => {
      const clamped = clampTimeValue(nextHours, nextMinutes);
      if (!isControlled) setInternalTime(clamped);
      onChange?.(clamped);
    },
    [isControlled, onChange]
  );

  const applyPointerToDial = useCallback(
    (clientX: number, clientY: number) => {
      const svg = dialRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const maxR = rect.width / 2;
      const distRatio = Math.hypot(dx, dy) / Math.max(1, maxR);

      if (dialMode === 'hours') {
        const nextHour = pointerToClockHour(dx, dy, distRatio, format, current.hours >= 12);
        commitTime(nextHour, current.minutes);
      } else {
        const nextMin = pointerToClockMinute(dx, dy, minuteStep);
        commitTime(current.hours, nextMin);
      }
    },
    [dialMode, format, current.hours, current.minutes, minuteStep, commitTime]
  );

  const handleDialPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    e.preventDefault();
    setIsDraggingDial(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    applyPointerToDial(e.clientX, e.clientY);
  };

  const handleDialPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!isDraggingDial) return;
    applyPointerToDial(e.clientX, e.clientY);
  };

  const handleDialPointerUp = () => {
    if (!isDraggingDial) return;
    setIsDraggingDial(false);
    // Smoothly auto-advance from Hour dial -> Minute dial on release!
    if (dialMode === 'hours') {
      setDialMode('minutes');
    }
  };

  const isPm = current.hours >= 12;
  const displayHour =
    format === '24h'
      ? String(current.hours).padStart(2, '0')
      : String(current.hours % 12 === 0 ? 12 : current.hours % 12).padStart(2, '0');
  const displayMinute = String(current.minutes).padStart(2, '0');

  // Compute active hand angle & length
  const isInner24Hour =
    dialMode === 'hours' && format === '24h' && (current.hours === 0 || current.hours >= 13);
  const handDeg =
    dialMode === 'hours'
      ? clockValueToDeg(current.hours % 12, 12)
      : clockValueToDeg(current.minutes, 60);
  const handRadius = isInner24Hour ? INNER_NUM_R : OUTER_NUM_R;
  const handTip = clockDegToPoint(handDeg, DIAL_CENTER, DIAL_CENTER, handRadius);

  const togglePeriod = (nextPm: boolean) => {
    if (nextPm === isPm) return;
    commitTime(nextPm ? (current.hours % 12) + 12 : current.hours % 12, current.minutes);
  };

  const handleDraftBlurOrEnter = () => {
    const parsed = parseOriasTime(typedDraft);
    if (parsed) {
      commitTime(parsed.hours, parsed.minutes);
    } else {
      setTypedDraft(formatTime24(current));
    }
  };

  const handleSetNow = () => {
    const now = new Date();
    commitTime(now.getHours(), now.getMinutes());
  };

  const outerHours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;
  const innerHours = [0, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23] as const;
  const minuteMarks = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55] as const;

  return (
    <div
      data-testid={testId}
      data-sky-phase={skyPhase.id}
      data-size={resolvedSize}
      className={`orias-chrono-shell w-full ${sz.maxWidth} overflow-hidden select-none ${className}`}
    >
      {/* 1. LIVING SKY-PHASE CHRONO HEADER */}
      <div
        className={`relative ${sz.headerPad} transition-all duration-300 overflow-hidden`}
        style={{ background: skyPhase.gradientCss }}
      >
        {/* Tiny twinkling stars when Malam */}
        {skyPhase.isNight && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-75">
            <span className="absolute top-2.5 right-10 w-1 h-1 rounded-full bg-[#FFD426]" />
            <span className="absolute top-6 right-5 w-1.5 h-1.5 rounded-full bg-[#93D2FF]" />
            <span className="absolute bottom-3 left-28 w-1 h-1 rounded-full bg-white" />
          </div>
        )}

        <div className="relative z-10 flex items-center justify-between gap-2">
          {/* Sky Phase Pill */}
          <div className="inline-flex items-center gap-2 min-w-0">
            <span
              className={`${sz.phaseIconBox} inline-flex items-center justify-center border ${
                skyPhase.isNight
                  ? 'bg-white/12 border-white/20'
                  : 'bg-white/85 border-white shadow-[0_2px_8px_rgba(82,39,204,0.1)]'
              }`}
            >
              <OriasAstrologyIcon
                id={skyPhase.isNight ? 'moon' : 'sun'}
                size={sz.phaseIconSize}
                color={skyPhase.isNight ? '#FFD426' : skyPhase.accentHex}
                active
                showSpark={false}
              />
            </span>
            <div className="min-w-0">
              <p
                className={`font-display text-xs font-bold leading-tight ${
                  skyPhase.isNight ? 'text-white' : 'text-[#1A1429]'
                }`}
              >
                {skyPhase.label}
              </p>
              <p
                className={`font-mono text-[10px] leading-tight mt-0.5 ${
                  skyPhase.isNight ? 'text-[#C8D7F5]' : 'text-[#545A6E]'
                }`}
              >
                {skyPhase.subtitle}
              </p>
            </div>
          </div>

          {/* Clickable Digital Chrono Readout */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              data-testid={`${testId}-hour-btn`}
              onClick={() => setDialMode('hours')}
              className={`${sz.readoutBtn} font-mono font-bold tabular-nums leading-none transition-all cursor-pointer ${
                dialMode === 'hours'
                  ? 'bg-[#5227CC] text-white shadow-[0_3px_10px_rgba(82,39,204,0.35)]'
                  : skyPhase.isNight
                  ? 'bg-white/10 text-white/80 hover:bg-white/20'
                  : 'bg-white/75 text-[#1A1429] hover:bg-white'
              }`}
            >
              {displayHour}
            </button>
            <span
              className={`font-mono text-lg font-bold ${
                skyPhase.isNight ? 'text-[#FFD426]' : 'text-[#5227CC]'
              }`}
            >
              :
            </span>
            <button
              type="button"
              data-testid={`${testId}-minute-btn`}
              onClick={() => setDialMode('minutes')}
              className={`${sz.readoutBtn} font-mono font-bold tabular-nums leading-none transition-all cursor-pointer ${
                dialMode === 'minutes'
                  ? 'bg-[#5227CC] text-white shadow-[0_3px_10px_rgba(82,39,204,0.35)]'
                  : skyPhase.isNight
                  ? 'bg-white/10 text-white/80 hover:bg-white/20'
                  : 'bg-white/75 text-[#1A1429] hover:bg-white'
              }`}
            >
              {displayMinute}
            </button>

            {format === '12h' && (
              <div className="flex flex-col gap-0.5 ml-1">
                {(['AM', 'PM'] as const).map((p) => {
                  const active = (p === 'PM') === isPm;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => togglePeriod(p === 'PM')}
                      className={`px-1.5 py-0.5 rounded-[6px] font-mono text-[9px] font-bold leading-none transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FFD426] text-[#1A1429]'
                          : skyPhase.isNight
                          ? 'bg-white/12 text-white/70 hover:bg-white/20'
                          : 'bg-white/70 text-[#545A6E] hover:bg-white'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. INTERACTIVE CIRCULAR ASTROLABE CHRONO-DIAL */}
      <div className={`${sz.bodyPad} flex flex-col items-center bg-white`}>
        <div className={`flex items-center justify-between w-full ${sz.hintText} font-mono text-[#545A6E]`}>
          <span className="font-semibold text-[#5227CC]">
            {dialMode === 'hours'
              ? format === '24h'
                ? 'Pilih Jam (Luar 01–12 · Dalam 13–00)'
                : 'Pilih Jam (01–12)'
              : 'Geser atau klik menit presisi (00–59)'}
          </span>
        </div>

        <div className="orias-chrono-dial-face relative rounded-full p-1">
          <svg
            ref={dialRef}
            width={sz.dialPx}
            height={sz.dialPx}
            viewBox={`0 0 ${DIAL_SIZE} ${DIAL_SIZE}`}
            onPointerDown={handleDialPointerDown}
            onPointerMove={handleDialPointerMove}
            onPointerUp={handleDialPointerUp}
            onPointerCancel={handleDialPointerUp}
            role="slider"
            aria-label={dialMode === 'hours' ? 'Dial pemilih jam' : 'Dial pemilih menit'}
            aria-valuemin={0}
            aria-valuemax={dialMode === 'hours' ? 23 : 59}
            aria-valuenow={dialMode === 'hours' ? current.hours : current.minutes}
            className="block touch-none cursor-pointer"
          >
            {/* Subtle Astrolabe Concentric Rings */}
            <circle
              cx={DIAL_CENTER}
              cy={DIAL_CENTER}
              r={OUTER_NUM_R + 18}
              fill="none"
              stroke="#DCE5F4"
              strokeWidth="1"
            />
            {dialMode === 'hours' && format === '24h' && (
              <circle
                cx={DIAL_CENTER}
                cy={DIAL_CENTER}
                r={INNER_NUM_R + 15}
                fill="none"
                stroke="#E2E8F5"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            )}

            {/* Fine 60-minute ticks around rim */}
            {Array.from({ length: 60 }).map((_, i) => {
              const isMajor = i % 5 === 0;
              const p1 = clockDegToPoint(i * 6, DIAL_CENTER, DIAL_CENTER, DIAL_CENTER - 5);
              const p2 = clockDegToPoint(
                i * 6,
                DIAL_CENTER,
                DIAL_CENTER,
                DIAL_CENTER - (isMajor ? 10 : 7.5)
              );
              return (
                <line
                  key={i}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={isMajor ? '#93A6C7' : '#D4DBE9'}
                  strokeWidth={isMajor ? 1.25 : 0.8}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Luminous Star-Tipped Crystal Clock Hand */}
            <line
              x1={DIAL_CENTER}
              y1={DIAL_CENTER}
              x2={handTip.x}
              y2={handTip.y}
              stroke="#5227CC"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle
              cx={handTip.x}
              cy={handTip.y}
              r="14.5"
              fill="#5227CC"
              fillOpacity="0.14"
              stroke="#5227CC"
              strokeWidth="1.5"
            />
            {/* Glowing Citrine Star Accent Perched on Hand Tip */}
            <path
              d={`M ${handTip.x} ${handTip.y - 17.5} Q ${handTip.x} ${handTip.y - 14.5} ${handTip.x + 3} ${handTip.y - 14.5} Q ${handTip.x} ${handTip.y - 14.5} ${handTip.x} ${handTip.y - 11.5} Q ${handTip.x} ${handTip.y - 14.5} ${handTip.x - 3} ${handTip.y - 14.5} Q ${handTip.x} ${handTip.y - 14.5} ${handTip.x} ${handTip.y - 17.5} Z`}
              fill="#FFD426"
            />

            {/* Dial Numerals */}
            {dialMode === 'hours' ? (
              <>
                {outerHours.map((hr, idx) => {
                  const pt = clockDegToPoint(idx * 30, DIAL_CENTER, DIAL_CENTER, OUTER_NUM_R);
                  const isSelected =
                    format === '24h'
                      ? current.hours === hr
                      : (current.hours % 12 === 0 ? 12 : current.hours % 12) === hr;
                  return (
                    <g key={`o-${hr}`}>
                      {isSelected && <circle cx={pt.x} cy={pt.y} r="13.5" fill="#5227CC" />}
                      <text
                        x={pt.x}
                        y={pt.y + 4}
                        textAnchor="middle"
                        fontSize="12"
                        fontFamily="var(--font-mono, monospace)"
                        fontWeight={isSelected ? '700' : '600'}
                        fill={isSelected ? '#FFFFFF' : '#1A1429'}
                      >
                        {hr}
                      </text>
                    </g>
                  );
                })}

                {format === '24h' &&
                  innerHours.map((hr, idx) => {
                    const pt = clockDegToPoint(idx * 30, DIAL_CENTER, DIAL_CENTER, INNER_NUM_R);
                    const isSelected = current.hours === hr;
                    return (
                      <g key={`i-${hr}`}>
                        {isSelected && <circle cx={pt.x} cy={pt.y} r="12" fill="#5227CC" />}
                        <text
                          x={pt.x}
                          y={pt.y + 3.5}
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="var(--font-mono, monospace)"
                          fontWeight={isSelected ? '700' : '600'}
                          fill={isSelected ? '#FFFFFF' : '#64748B'}
                        >
                          {String(hr).padStart(2, '0')}
                        </text>
                      </g>
                    );
                  })}
              </>
            ) : (
              minuteMarks.map((min, idx) => {
                const pt = clockDegToPoint(idx * 30, DIAL_CENTER, DIAL_CENTER, OUTER_NUM_R);
                const isSelected = current.minutes === min;
                return (
                  <g key={`m-${min}`}>
                    {isSelected && <circle cx={pt.x} cy={pt.y} r="13.5" fill="#5227CC" />}
                    <text
                      x={pt.x}
                      y={pt.y + 4}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontFamily="var(--font-mono, monospace)"
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? '#FFFFFF' : '#1A1429'}
                    >
                      {String(min).padStart(2, '0')}
                    </text>
                  </g>
                );
              })
            )}

            {/* Central Crystal Pivot Gem */}
            <circle cx={DIAL_CENTER} cy={DIAL_CENTER} r="5" fill="#5227CC" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx={DIAL_CENTER} cy={DIAL_CENTER} r="1.8" fill="#FFD426" />
          </svg>
        </div>

        {/* 3. DIRECT PINPOINT INPUT & +/-1 MINUTE STEPPERS (Essential for Birth Charts!) */}
        {showQuickInput && (
          <div className="w-full flex items-center justify-between gap-2 pt-0.5">
            <button
              type="button"
              aria-label="Kurangi 1 menit"
              onClick={() => {
                const total = (current.hours * 60 + current.minutes - 1 + 1440) % 1440;
                commitTime(Math.floor(total / 60), total % 60);
              }}
              className={`${sz.stepBtn} bg-[#F5F7FC] hover:bg-[#EFEAFE] border border-[#DCE4F2] font-mono font-bold text-[#5227CC] transition-colors cursor-pointer`}
            >
              −1m
            </button>

            <input
              type="text"
              inputMode="numeric"
              aria-label="Ketik waktu langsung format JJ:MM"
              value={typedDraft}
              onChange={(e) => setTypedDraft(e.target.value)}
              onBlur={handleDraftBlurOrEnter}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleDraftBlurOrEnter();
                  onConfirm?.(parseOriasTime(typedDraft) ?? current);
                }
              }}
              placeholder="04:27"
              className={`${sz.typedInput} text-center bg-[#F8FAFF] border border-[#CBD7EC] focus:border-[#5227CC] focus:outline-none font-mono font-bold text-[#1A1429] tabular-nums`}
            />

            <button
              type="button"
              aria-label="Tambah 1 menit"
              onClick={() => {
                const total = (current.hours * 60 + current.minutes + 1) % 1440;
                commitTime(Math.floor(total / 60), total % 60);
              }}
              className={`${sz.stepBtn} bg-[#F5F7FC] hover:bg-[#EFEAFE] border border-[#DCE4F2] font-mono font-bold text-[#5227CC] transition-colors cursor-pointer`}
            >
              +1m
            </button>
          </div>
        )}

        {/* 4. CELESTIAL QUICK PRESETS & CONFIRM */}
        {(showPresets || onConfirm) && (
          <div className="w-full pt-2 border-t border-[#EAEFF8] space-y-2">
            {showPresets && (
              <div className="flex flex-wrap items-center justify-between gap-1">
                {CELESTIAL_PRESETS.map((preset) => {
                  const active =
                    current.hours === preset.time.hours && current.minutes === preset.time.minutes;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => commitTime(preset.time.hours, preset.time.minutes)}
                      className={`${sz.presetBtn} font-mono font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EFEAFE] border-[#7C5AF0] text-[#5227CC]'
                          : 'bg-[#FAFBFD] border-[#E2E8F2] text-[#545A6E] hover:border-[#93D2FF] hover:text-[#1A1429]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={handleSetNow}
                  className={`${sz.presetBtn} font-mono font-semibold bg-[#E9F5FF] border border-[#93D2FF] text-[#0A549E] hover:bg-[#D8EEFF] transition-colors cursor-pointer`}
                >
                  Kini
                </button>
              </div>
            )}

            {onConfirm && (
              <button
                type="button"
                onClick={() => onConfirm(current)}
                className={`w-full ${sz.confirmBtn} bg-gradient-to-r from-[#5227CC] to-[#49A6F2] text-white font-display font-bold shadow-[0_3px_0_0_#31128A] hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer`}
              >
                Terapkan Waktu ({formatOriasTime(current, format)})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * OriasTimePicker — Distinct Horology Trigger + Floating Portal OriasTimeDial
 * Auto-flips cleanly inside viewport, closes on Escape / outside click.
 */
export function OriasTimePicker({
  value = null,
  onChange,
  format = '24h',
  minuteStep = 1,
  label,
  placeholder = 'Pilih waktu...',
  clearable = true,
  disabled = false,
  showPresets = true,
  size,
  dialSize,
  popoverClassName = '',
  ariaLabel,
  className = '',
  testId = 'orias-time-picker',
}: OriasTimePickerProps) {
  const resolvedTriggerSize = useOriasSize(size);
  const resolvedDialSize = useOriasSize(dialSize ?? size);
  const triggerCfg = TIME_PICKER_TRIGGER_CFG[resolvedTriggerSize];
  const dialCfg = TIME_DIAL_SIZE_CFG[resolvedDialSize];
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; placement: 'bottom' | 'top' }>({
    top: 0,
    left: 0,
    placement: 'bottom',
  });

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const labelId = useId();

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const popEl = popoverRef.current;
    const popW = popEl ? popEl.offsetWidth : dialCfg.estWidth;
    const popH = popEl ? popEl.offsetHeight : dialCfg.estHeight;
    const pad = 12;
    const gap = 8;
    const spaceBelow = window.innerHeight - rect.bottom - gap - pad;
    const spaceAbove = rect.top - gap - pad;

    let placement: 'bottom' | 'top' = 'bottom';
    let top: number;
    if (spaceBelow >= popH) {
      placement = 'bottom';
      top = rect.bottom + gap;
    } else if (spaceAbove >= popH) {
      placement = 'top';
      top = rect.top - popH - gap;
    } else {
      placement = spaceAbove > spaceBelow ? 'top' : 'bottom';
      top = Math.max(pad, Math.min(rect.bottom + gap, window.innerHeight - popH - pad));
    }

    const clampedW = Math.min(popW, window.innerWidth - pad * 2);
    const left =
      window.innerWidth < 640
        ? Math.max(pad, Math.round((window.innerWidth - clampedW) / 2))
        : Math.max(pad, Math.min(rect.left, window.innerWidth - clampedW - pad));
    setCoords({ top, left, placement });
  }, [dialCfg.estWidth, dialCfg.estHeight]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) return;
      setOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const skyPhase = value ? getCelestialSkyPhase(value.hours) : null;
  const formatted = formatOriasTime(value, format);

  const popoverPortal =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={popoverRef}
            data-testid={`${testId}-popover`}
            data-placement={coords.placement}
            data-size={resolvedDialSize}
            style={{ top: coords.top, left: coords.left }}
            className={`fixed z-[90] orias-chrono-popover rounded-[22px] max-w-[calc(100vw-24px)] overflow-hidden ${popoverClassName}`}
          >
            <OriasScrollArea
              surface="inset"
              edgeInset={12}
              viewportClassName="max-h-[calc(100vh-24px)]"
            >
              <OriasTimeDial
                value={value ?? { hours: 9, minutes: 30 }}
                onChange={(next) => onChange?.(next)}
                format={format}
                minuteStep={minuteStep}
                showPresets={showPresets}
                size={resolvedDialSize}
                onConfirm={(finalVal) => {
                  onChange?.(finalVal);
                  setOpen(false);
                }}
                testId={`${testId}-dial`}
              />
            </OriasScrollArea>
          </div>,
          document.body
        )
      : null;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          id={labelId}
          className="block text-xs font-semibold text-[#1A1429]"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          data-testid={testId}
          aria-labelledby={label ? labelId : undefined}
          aria-label={ariaLabel ?? label ?? 'Pilih waktu'}
          aria-expanded={open}
          onClick={() => !disabled && setOpen((prev) => !prev)}
          className={`orias-chrono-trigger w-full ${triggerCfg.triggerHeight} flex items-center justify-between gap-2.5 text-left cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${
            open ? 'orias-chrono-trigger-open' : ''
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <span
              className={`${triggerCfg.iconBox} inline-flex items-center justify-center shrink-0 border`}
              style={
                skyPhase
                  ? {
                      backgroundColor: skyPhase.badgeBg,
                      borderColor: skyPhase.badgeBorder,
                    }
                  : {
                      backgroundColor: '#F4F7FC',
                      borderColor: '#DCE4F2',
                    }
              }
            >
              <OriasAstrologyIcon
                id={skyPhase?.isNight ? 'moon' : 'sun'}
                size={triggerCfg.iconSize}
                color={skyPhase ? skyPhase.badgeText : '#5227CC'}
                active={Boolean(value)}
                showSpark={false}
              />
            </span>
            <span
              className={`font-mono ${triggerCfg.textSize} font-bold tabular-nums truncate ${
                value ? 'text-[#1A1429]' : 'font-sans font-medium text-[#8A91A6]'
              }`}
            >
              {formatted || placeholder}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 shrink-0">
            {skyPhase && (
              <span
                className="px-2 py-0.5 rounded-full border font-mono text-[10px] font-bold"
                style={{
                  backgroundColor: skyPhase.badgeBg,
                  borderColor: skyPhase.badgeBorder,
                  color: skyPhase.badgeText,
                }}
              >
                {skyPhase.label}
              </span>
            )}

            {clearable && value && !disabled && (
              <span
                role="button"
                tabIndex={0}
                aria-label="Hapus waktu terpilih"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange?.(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    onChange?.(null);
                  }
                }}
                className="w-5 h-5 rounded-full hover:bg-[#EFEAFE] text-[#64748B] hover:text-[#5227CC] inline-flex items-center justify-center transition-colors"
              >
                ×
              </span>
            )}
          </span>
        </button>
      </div>

      {popoverPortal}
    </div>
  );
}
