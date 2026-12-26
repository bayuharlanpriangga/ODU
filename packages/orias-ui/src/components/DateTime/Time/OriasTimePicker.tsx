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
import { OriasAstrologyIcon } from '../../Metaphysics/Astrology/Icons/OriasAstrologyIcon';
import { OriasScrollArea } from '../../Bars/OriasScrollBar';
import { useOriasSize, type OriasGlobalSize } from '../../../lib/context/OriasProvider';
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
} from '../../../lib/utils/DateTime/time';
import { OriasTimeCelestialSkyCanvas } from './OriasTimeCelestialSkyCanvas';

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
  /** Show celestial quick time presets (`Fajar`, `Siang`, `Senja`, `Malam`, `Kini`) */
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
    headerMinH: string;
    readoutBtn: string;
    bodyPad: string;
    stepBtn: string;
    typedInput: string;
    presetBtn: string;
    confirmBtn: string;
    estWidth: number;
    estHeight: number;
  }
> = {
  sm: {
    maxWidth: 'max-w-[252px]',
    dialPx: 168,
    headerPad: 'px-3 py-2',
    headerMinH: 'min-h-[50px]',
    readoutBtn: 'px-2 py-0.5 rounded-[9px] text-base',
    bodyPad: 'px-3 pt-2.5 pb-2.5 gap-2',
    stepBtn: 'px-2.5 py-1 rounded-[9px] text-[10.5px]',
    typedInput: 'w-20 px-2 py-1 rounded-[9px] text-[11.5px]',
    presetBtn: 'px-2 py-1 rounded-[8px] text-[10px]',
    confirmBtn: 'py-1.5 rounded-[10px] text-[11.5px]',
    estWidth: 252,
    estHeight: 280,
  },
  md: {
    maxWidth: 'max-w-[284px]',
    dialPx: 196,
    headerPad: 'px-3.5 py-2.5',
    headerMinH: 'min-h-[54px]',
    readoutBtn: 'px-2 py-1 rounded-[10px] text-lg',
    bodyPad: 'px-3.5 pt-2.5 pb-3 gap-2.5',
    stepBtn: 'px-2.5 py-1 rounded-[10px] text-[11px]',
    typedInput: 'w-22 px-2 py-1 rounded-[10px] text-xs',
    presetBtn: 'px-2 py-1 rounded-[9px] text-[10.5px]',
    confirmBtn: 'py-2 rounded-[11px] text-xs',
    estWidth: 284,
    estHeight: 314,
  },
  lg: {
    maxWidth: 'max-w-[316px]',
    dialPx: 222,
    headerPad: 'px-4 py-2.5',
    headerMinH: 'min-h-[60px]',
    readoutBtn: 'px-2.5 py-1 rounded-[11px] text-xl',
    bodyPad: 'px-4 pt-3 pb-3.5 gap-2.5',
    stepBtn: 'px-3 py-1.5 rounded-[10px] text-[11.5px]',
    typedInput: 'w-24 px-2.5 py-1.5 rounded-[10px] text-xs',
    presetBtn: 'px-2.5 py-1 rounded-[9px] text-[10.5px]',
    confirmBtn: 'py-2 rounded-[12px] text-xs',
    estWidth: 316,
    estHeight: 348,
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
    iconBox: 'w-6 h-6 rounded-[8px]',
    iconSize: 14,
    textSize: 'text-xs',
  },
  md: {
    triggerHeight: 'h-10 px-3',
    iconBox: 'w-6.5 h-6.5 rounded-[9px]',
    iconSize: 15,
    textSize: 'text-sm',
  },
  lg: {
    triggerHeight: 'h-12 px-3.5',
    iconBox: 'w-7 h-7 rounded-[10px]',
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

const DIAL_SIZE = 228;
const DIAL_CENTER = DIAL_SIZE / 2;
const OUTER_NUM_R = 86;
const INNER_NUM_R = 54;

/**
 * OriasTimeDial — Compact 3D Celestial Astrolabe Chrono-Dial (Full-HD+++)
 * - 60fps Living Panoramic Celestial Sky Diorama (aurora, stars, shooting stars, clouds, sun/moon & ridges)
 * - 3D Recessed Crystal Astrolabe Dial with luminous crystal needle & 1-minute precision steppers
 */
export function OriasTimeDial({
  value,
  defaultValue = { hours: 9, minutes: 30 },
  onChange,
  format = '24h',
  minuteStep = 1,
  showPresets = false,
  showQuickInput = true,
  size,
  onConfirm,
  className = '',
  testId = 'orias-time-dial',
}: OriasTimeDialProps) {
  const uid = useId().replace(/:/g, '');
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
      {/* 1. 60FPS LIVING PANORAMIC CELESTIAL SKY DIORAMA HEADER (Compact & Fit) */}
      <div
        className={`relative ${sz.headerPad} ${sz.headerMinH} flex items-center overflow-hidden`}
      >
        <OriasTimeCelestialSkyCanvas hours={current.hours} minutes={current.minutes} />

        <div className="relative z-10 w-full flex items-center justify-between gap-2">
          <div className="min-w-0 drop-shadow-[0_1px_6px_rgba(26,20,41,0.22)]">
            <p
              className={`font-display text-[14px] font-extrabold leading-tight tracking-[-0.015em] ${
                skyPhase.isNight ? 'text-white' : 'text-[#1A1429]'
              }`}
            >
              {skyPhase.label}
            </p>
          </div>

          {/* 3D Frosted Digital Chrono Readout */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              data-testid={`${testId}-hour-btn`}
              onClick={() => setDialMode('hours')}
              className={`${sz.readoutBtn} font-mono font-extrabold tabular-nums leading-none transition-all cursor-pointer ${
                dialMode === 'hours'
                  ? 'orias-calendar-day-selected text-white'
                  : skyPhase.isNight
                    ? 'bg-white/18 backdrop-blur-md text-white hover:bg-white/28 border border-white/25'
                    : 'bg-white/88 backdrop-blur-md text-[#1A1429] hover:bg-white border border-white/90 shadow-[0_2px_8px_rgba(82,39,204,0.12)]'
              }`}
            >
              {displayHour}
            </button>
            <span
              className={`font-mono text-lg font-extrabold ${
                skyPhase.isNight ? 'text-[#FFD426]' : 'text-[#5227CC]'
              }`}
            >
              :
            </span>
            <button
              type="button"
              data-testid={`${testId}-minute-btn`}
              onClick={() => setDialMode('minutes')}
              className={`${sz.readoutBtn} font-mono font-extrabold tabular-nums leading-none transition-all cursor-pointer ${
                dialMode === 'minutes'
                  ? 'orias-calendar-day-selected text-white'
                  : skyPhase.isNight
                    ? 'bg-white/18 backdrop-blur-md text-white hover:bg-white/28 border border-white/25'
                    : 'bg-white/88 backdrop-blur-md text-[#1A1429] hover:bg-white border border-white/90 shadow-[0_2px_8px_rgba(82,39,204,0.12)]'
              }`}
            >
              {displayMinute}
            </button>

            {format === '12h' && (
              <button
                type="button"
                data-testid={`${testId}-meridiem-coin`}
                aria-label={`Ubah periode waktu (saat ini ${isPm ? 'PM' : 'AM'})`}
                aria-pressed={isPm}
                onClick={() => togglePeriod(!isPm)}
                className="orias-meridiem-coin-wrap ml-1.5 relative w-[33px] h-[33px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD426] rounded-full shrink-0"
              >
                <span
                  className={`orias-meridiem-coin-inner relative block w-full h-full ${
                    isPm ? 'orias-meridiem-coin-pm' : ''
                  }`}
                >
                  {/* Front Face: AM — Luminous Dawn Ice-Crystal Coin */}
                  <span className="orias-meridiem-face orias-meridiem-face-am absolute inset-0 flex flex-col items-center justify-center rounded-full">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="3.4" fill="#F5B400" />
                      <path
                        d="M8 1.5V3.1M8 12.9V14.5M1.5 8H3.1M12.9 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6"
                        stroke="#F5B400"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="font-mono text-[8.5px] font-extrabold leading-none tracking-[0.04em] text-[#5227CC] mt-[1px]">
                      AM
                    </span>
                  </span>

                  {/* Back Face: PM — Luminous Twilight Amethyst-Silver Coin */}
                  <span className="orias-meridiem-face orias-meridiem-face-pm absolute inset-0 flex flex-col items-center justify-center rounded-full">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M10.4 2.4A5.4 5.4 0 1 0 13.6 10.6A4.4 4.4 0 1 1 10.4 2.4Z"
                        fill="#FFF3B0"
                      />
                      <circle cx="12.2" cy="4.4" r="1.1" fill="#93D2FF" />
                    </svg>
                    <span className="font-mono text-[8.5px] font-extrabold leading-none tracking-[0.04em] text-white mt-[1px]">
                      PM
                    </span>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. COMPACT 3D RECESSED CRYSTAL ASTROLABE DIAL */}
      <div className={`${sz.bodyPad} flex flex-col items-center bg-gradient-to-b from-white via-[#FCFBFD] to-[#F7F9FF]`}>
        <div className="orias-chrono-dial-bezel relative rounded-full p-1.5">
            <div className="orias-chrono-dial-face relative rounded-full overflow-hidden">
              <svg
                key={`dial-${dialMode}`}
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
                className="orias-chrono-morph block touch-none cursor-pointer"
              >
                <defs>
                  <linearGradient id={`${uid}-needle`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#6E42EE" />
                    <stop offset="56%" stopColor="#49A6F2" />
                    <stop offset="100%" stopColor="#FFD426" />
                  </linearGradient>
                  <radialGradient id={`${uid}-tip-orb`} cx="32%" cy="28%" r="68%">
                    <stop offset="0%" stopColor="#A98BFF" />
                    <stop offset="52%" stopColor="#6E42EE" />
                    <stop offset="100%" stopColor="#4B20C4" />
                  </radialGradient>
                  <linearGradient id={`${uid}-dome-glare`} x1="20" y1="16" x2="120" y2="96" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Engraved Concentric Astrolabe Orbits */}
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={OUTER_NUM_R + 18}
                  fill="none"
                  stroke="rgba(164, 178, 224, 0.55)"
                  strokeWidth="1.1"
                />
                {dialMode === 'hours' && format === '24h' && (
                  <circle
                    cx={DIAL_CENTER}
                    cy={DIAL_CENTER}
                    r={INNER_NUM_R + 15}
                    fill="none"
                    stroke="rgba(147, 178, 232, 0.52)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                )}

                {/* Fine 60-Minute Engraved Metallic Ticks */}
                {Array.from({ length: 60 }).map((_, i) => {
                  const isMajor = i % 5 === 0;
                  const p1 = clockDegToPoint(i * 6, DIAL_CENTER, DIAL_CENTER, DIAL_CENTER - 6);
                  const p2 = clockDegToPoint(
                    i * 6,
                    DIAL_CENTER,
                    DIAL_CENTER,
                    DIAL_CENTER - (isMajor ? 12 : 8.5)
                  );
                  return (
                    <line
                      key={i}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isMajor ? '#8894B8' : '#D2DAF0'}
                      strokeWidth={isMajor ? 1.45 : 0.85}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* 3D Luminous Prism Crystal Clock Needle */}
                <line
                  x1={DIAL_CENTER}
                  y1={DIAL_CENTER}
                  x2={handTip.x}
                  y2={handTip.y}
                  stroke="#93D2FF"
                  strokeWidth="7.5"
                  strokeOpacity="0.28"
                  strokeLinecap="round"
                />
                <line
                  x1={DIAL_CENTER}
                  y1={DIAL_CENTER}
                  x2={handTip.x}
                  y2={handTip.y}
                  stroke={`url(#${uid}-needle)`}
                  strokeWidth="3.1"
                  strokeLinecap="round"
                />
                <line
                  x1={DIAL_CENTER}
                  y1={DIAL_CENTER}
                  x2={handTip.x}
                  y2={handTip.y}
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  strokeOpacity="0.72"
                  strokeLinecap="round"
                />

                {/* 3D Glowing Crystal Target Orb at Hand Tip */}
                <circle
                  cx={handTip.x}
                  cy={handTip.y}
                  r="17"
                  fill="#7C5AF0"
                  fillOpacity="0.16"
                />
                <circle
                  cx={handTip.x}
                  cy={handTip.y}
                  r="14"
                  fill={`url(#${uid}-tip-orb)`}
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  style={{ filter: 'drop-shadow(0 4px 8px rgba(82, 39, 204, 0.36))' }}
                />

                {/* Perched 4-Point Citrine Star Glint */}
                <path
                  d={`M ${handTip.x} ${handTip.y - 19} L ${handTip.x + 1.8} ${handTip.y - 15.8} L ${handTip.x + 5} ${handTip.y - 14} L ${handTip.x + 1.8} ${handTip.y - 12.2} L ${handTip.x} ${handTip.y - 9} L ${handTip.x - 1.8} ${handTip.y - 12.2} L ${handTip.x - 5} ${handTip.y - 14} L ${handTip.x - 1.8} ${handTip.y - 15.8} Z`}
                  fill="#FFD426"
                  stroke="#FFFFFF"
                  strokeWidth="0.7"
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
                        <text
                          key={`o-${hr}`}
                          x={pt.x}
                          y={pt.y + 4}
                          textAnchor="middle"
                          fontSize="12"
                          fontFamily="var(--font-mono, monospace)"
                          fontWeight={isSelected ? '800' : '600'}
                          fill={isSelected ? '#FFFFFF' : '#1A1429'}
                        >
                          {hr}
                        </text>
                      );
                    })}

                    {format === '24h' &&
                      innerHours.map((hr, idx) => {
                        const pt = clockDegToPoint(idx * 30, DIAL_CENTER, DIAL_CENTER, INNER_NUM_R);
                        const isSelected = current.hours === hr;
                        return (
                          <text
                            key={`i-${hr}`}
                            x={pt.x}
                            y={pt.y + 3.5}
                            textAnchor="middle"
                            fontSize="10"
                            fontFamily="var(--font-mono, monospace)"
                            fontWeight={isSelected ? '800' : '600'}
                            fill={isSelected ? '#FFFFFF' : '#64708A'}
                          >
                            {String(hr).padStart(2, '0')}
                          </text>
                        );
                      })}
                  </>
                ) : (
                  minuteMarks.map((min, idx) => {
                    const pt = clockDegToPoint(idx * 30, DIAL_CENTER, DIAL_CENTER, OUTER_NUM_R);
                    const isSelected = current.minutes === min;
                    return (
                      <text
                        key={`m-${min}`}
                        x={pt.x}
                        y={pt.y + 4}
                        textAnchor="middle"
                        fontSize="11.5"
                        fontFamily="var(--font-mono, monospace)"
                        fontWeight={isSelected ? '800' : '600'}
                        fill={isSelected ? '#FFFFFF' : '#1A1429'}
                      >
                        {String(min).padStart(2, '0')}
                      </text>
                    );
                  })
                )}

                {/* Sculpted 3D Central Crystal Pivot Jewel */}
                <circle cx={DIAL_CENTER} cy={DIAL_CENTER} r="7" fill="#7C5AF0" fillOpacity="0.2" />
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r="5.2"
                  fill={`url(#${uid}-tip-orb)`}
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <circle cx={DIAL_CENTER} cy={DIAL_CENTER} r="1.9" fill="#FFD426" />

                {/* Subtle Curved Optical Glass Dome Reflection */}
                <path
                  d="M 42 74 C 54 36 92 20 138 26"
                  fill="none"
                  stroke={`url(#${uid}-dome-glare)`}
                  strokeWidth="7"
                  strokeLinecap="round"
                  className="pointer-events-none"
                />
              </svg>
            </div>
          </div>

        {/* 3. DIRECT PINPOINT INPUT & +/-1 MINUTE 3D STEPPERS */}
        {showQuickInput && (
          <div className="w-full flex items-center justify-between gap-2 pt-0.5">
            <button
              type="button"
              aria-label="Kurangi 1 menit"
              onClick={() => {
                const total = (current.hours * 60 + current.minutes - 1 + 1440) % 1440;
                commitTime(Math.floor(total / 60), total % 60);
              }}
              className={`orias-cal-footer-btn ${sz.stepBtn} font-mono font-bold text-[#5227CC] cursor-pointer`}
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
              className={`orias-chrono-input ${sz.typedInput} text-center font-mono font-extrabold text-[#1A1429] tabular-nums focus:outline-none`}
            />

            <button
              type="button"
              aria-label="Tambah 1 menit"
              onClick={() => {
                const total = (current.hours * 60 + current.minutes + 1) % 1440;
                commitTime(Math.floor(total / 60), total % 60);
              }}
              className={`orias-cal-footer-btn ${sz.stepBtn} font-mono font-bold text-[#5227CC] cursor-pointer`}
            >
              +1m
            </button>
          </div>
        )}

        {/* 4. CELESTIAL QUICK PRESETS & CONFIRM */}
        {(showPresets || onConfirm) && (
          <div className="w-full pt-2 border-t border-[#E8EDF8] space-y-2">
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
                      className={`${sz.presetBtn} font-mono font-bold transition-all cursor-pointer ${
                        active
                          ? 'orias-calendar-day-selected text-white'
                          : 'orias-cal-preset-btn text-[#585F76] hover:text-[#5227CC]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={handleSetNow}
                  className={`${sz.presetBtn} font-mono font-bold bg-[#E9F5FF] border border-[#93D2FF]/75 text-[#0A549E] hover:bg-[#D8EEFF] shadow-[0_1.5px_0_rgba(147,210,255,0.6)] transition-all cursor-pointer`}
                >
                  Kini
                </button>
              </div>
            )}

            {onConfirm && (
              <button
                type="button"
                onClick={() => onConfirm(current)}
                className={`w-full ${sz.confirmBtn} bg-gradient-to-r from-[#6B42E8] via-[#5227CC] to-[#49A6F2] text-white font-display font-bold shadow-[0_3.5px_0_0_#3B1899,0_10px_20px_-10px_rgba(82,39,204,0.48),inset_0_1.5px_0_rgba(255,255,255,0.45)] hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer`}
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
 * OriasTimePicker — Distinct 3D Crystal Horology Trigger + Floating Portal OriasTimeDial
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
  showPresets = false,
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
            className={`fixed z-[90] orias-chrono-popover orias-cal-pop-bloom rounded-[24px] max-w-[calc(100vw-24px)] overflow-hidden ${popoverClassName}`}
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
              className={`${triggerCfg.iconBox} inline-flex items-center justify-center shrink-0 border shadow-[0_2px_0_rgba(184,186,242,0.45),inset_0_1px_0_rgba(255,255,255,0.95)]`}
              style={
                skyPhase
                  ? {
                      backgroundColor: skyPhase.badgeBg,
                      borderColor: skyPhase.badgeBorder,
                    }
                  : {
                      backgroundColor: '#F4F6FD',
                      borderColor: '#DCE4F4',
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
              {value ? formatted : placeholder}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 shrink-0">
            {skyPhase && (
              <span
                className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-[7px] font-mono text-[10px] font-bold border"
                style={{
                  backgroundColor: skyPhase.badgeBg,
                  borderColor: skyPhase.badgeBorder,
                  color: skyPhase.badgeText,
                }}
              >
                {skyPhase.label}
              </span>
            )}
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className={`text-[#646D85] transition-transform duration-200 ${
                open ? 'rotate-180 text-[#5227CC]' : ''
              }`}
            >
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {clearable && value && !disabled && (
          <button
            type="button"
            data-testid={`${testId}-clear`}
            aria-label="Hapus waktu terpilih"
            onClick={(e) => {
              e.stopPropagation();
              onChange?.(null);
            }}
            className="absolute right-8 sm:right-20 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-md flex items-center justify-center text-[#646B82] hover:bg-[#F1ECFE] hover:text-[#5227CC] transition-colors cursor-pointer"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4.25 4.25L11.75 11.75M11.75 4.25L4.25 11.75"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>

      {popoverPortal}
    </div>
  );
}
