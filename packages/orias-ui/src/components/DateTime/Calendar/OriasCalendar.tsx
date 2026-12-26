import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  ORIAS_MONTH_NAMES_ID,
  ORIAS_MONTH_SHORT_ID,
  ORIAS_WEEKDAYS_MON_ID,
  ORIAS_WEEKDAYS_SUN_ID,
  addCalendarMonths,
  buildMonthGrid,
  compareCalendarDays,
  createCalendarDate,
  formatOriasDate,
  isDateDisabled,
  isDateInRange,
  isSameCalendarDay,
  normalizeCalendarDate,
  toCalendarIsoKey,
  type CalendarGridCell,
  type OriasDateRange,
} from '../../../lib/utils/DateTime/calendar';
import { getOriasSeriesStyle, type OriasChartTone } from '../../../lib/utils/Charts/base';
import { useOriasSize, type OriasGlobalSize } from '../../../lib/context/OriasProvider';
import { OriasCalendarFx } from './OriasCalendarFx';

export type OriasCalendarSize = 'sm' | 'md' | 'lg';

export interface OriasCalendarEvent {
  date: Date | string;
  label?: string;
  tone?: OriasChartTone;
}

export interface OriasCalendarProps {
  mode?: 'single' | 'range';
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  rangeValue?: OriasDateRange;
  onRangeChange?: (range: OriasDateRange) => void;
  defaultMonth?: Date;
  minDate?: Date | null;
  maxDate?: Date | null;
  weekStartsOn?: 0 | 1;
  events?: readonly OriasCalendarEvent[];
  showTodayButton?: boolean;
  clearable?: boolean;
  borderless?: boolean;
  /** Size preset: 'sm' (default, compact for modals/forms), 'md', 'lg', or 'auto' */
  size?: OriasGlobalSize;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const CALENDAR_SIZE_CFG: Record<
  OriasCalendarSize,
  {
    maxWidth: string;
    bodyPad: string;
    spinePad: string;
    navBtn: string;
    titleText: string;
    weekdayCell: string;
    rowHeight: string;
    dayBtn: string;
    gridCellBtn: string;
    footerWrap: string;
    footerBtn: string;
    ringCount: number;
  }
> = {
  sm: {
    maxWidth: 'max-w-[278px]',
    bodyPad: 'px-2.5 pt-2 pb-2.5',
    spinePad: 'px-3 pt-4 pb-2',
    navBtn: 'w-7 h-7 rounded-[9px]',
    titleText: 'px-2.5 py-1 text-xs',
    weekdayCell: 'h-6 text-[10px]',
    rowHeight: 'h-8',
    dayBtn: 'w-8 h-8 rounded-[10px] text-[11px]',
    gridCellBtn: 'h-8.5 rounded-[10px] text-[11px]',
    footerWrap: 'mt-2 pt-2',
    footerBtn: 'px-2.5 py-1 rounded-[8px] text-[11px]',
    ringCount: 5,
  },
  md: {
    maxWidth: 'max-w-[318px]',
    bodyPad: 'px-3.5 pt-2.5 pb-3',
    spinePad: 'px-3.5 pt-4.5 pb-2.5',
    navBtn: 'w-7.5 h-7.5 rounded-[10px]',
    titleText: 'px-3 py-1 text-sm',
    weekdayCell: 'h-6.5 text-[11px]',
    rowHeight: 'h-9',
    dayBtn: 'w-9 h-9 rounded-[11px] text-xs',
    gridCellBtn: 'h-9.5 rounded-[11px] text-xs',
    footerWrap: 'mt-2.5 pt-2',
    footerBtn: 'px-2.5 py-1 rounded-[9px] text-xs',
    ringCount: 5,
  },
  lg: {
    maxWidth: 'max-w-[352px]',
    bodyPad: 'px-4 pt-3 pb-3.5',
    spinePad: 'px-4 pt-5 pb-3',
    navBtn: 'w-8 h-8 rounded-[10px]',
    titleText: 'px-3 py-1.5 text-sm',
    weekdayCell: 'h-7 text-[11px]',
    rowHeight: 'h-10',
    dayBtn: 'w-10 h-10 rounded-[12px] text-xs',
    gridCellBtn: 'h-10.5 rounded-[12px] text-xs',
    footerWrap: 'mt-3 pt-2.5',
    footerBtn: 'px-3 py-1 rounded-[9px] text-xs',
    ringCount: 6,
  },
};

type CalendarViewMode = 'days' | 'months' | 'years';

interface FlippingSheetSnapshot {
  key: number;
  dir: 'next' | 'prev';
  monthLabel: string;
  year: number;
  weekdays: readonly string[];
  cells: readonly CalendarGridCell[];
}

function eventToIsoKey(date: Date | string): string {
  if (typeof date === 'string') return date.slice(0, 10);
  return toCalendarIsoKey(date);
}

/**
 * Sculpted 3D Metallic-Crystal Spiral Binder Rings Anchoring the Desk Almanac Spine.
 */
function CrystalSpiralRings({ count }: { count: number }) {
  const uid = useId().replace(/:/g, '');
  const slots = Array.from({ length: count }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-5 -top-3 z-30 flex items-center justify-between"
    >
      {slots.map((idx) => (
        <svg
          key={idx}
          width="20"
          height="28"
          viewBox="0 0 20 28"
          fill="none"
          className="overflow-visible drop-shadow-[0_3px_4px_rgba(82,39,204,0.22)]"
        >
          <defs>
            <linearGradient id={`${uid}-ring-${idx}`} x1="2" y1="2" x2="18" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="28%" stopColor="#C8D6FF" />
              <stop offset="56%" stopColor="#7C5AF0" />
              <stop offset="82%" stopColor="#49A6F2" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>
            <radialGradient id={`${uid}-hole-${idx}`} cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#3B1899" stopOpacity="0.45" />
              <stop offset="68%" stopColor="#7C5AF0" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
            </radialGradient>
          </defs>

          {/* Recessed Punched Crystal Hole in Calendar Spine */}
          <circle cx="10" cy="20.5" r="4.8" fill={`url(#${uid}-hole-${idx})`} />
          <circle cx="10" cy="20.5" r="4.4" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="1" />

          {/* Back Ring Arch */}
          <path
            d="M 6.2 18.8 C 4.5 9.5, 6.2 2.2, 10.6 2.2 C 14.8 2.2, 15.8 9.2, 13.8 18.6"
            stroke="#5227CC"
            strokeOpacity="0.28"
            strokeWidth="4.6"
            strokeLinecap="round"
          />

          {/* Main 3D Metallic-Crystal Spiral Loop */}
          <path
            d="M 6.6 19.8 C 4.6 10.2, 6.4 2.4, 10.2 2.4 C 14.2 2.4, 15.6 10.2, 12.6 20.6"
            stroke={`url(#${uid}-ring-${idx})`}
            strokeWidth="3.6"
            strokeLinecap="round"
          />

          {/* Curved Specular Metallic Glint */}
          <path
            d="M 6.9 14.5 C 6.2 8.8, 7.6 4, 10.2 3.8"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeOpacity="0.95"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * OriasCalendar — Full-HD+++ 3D Desk Flip-Crystal Almanac + Magnetic Lens + Drag Range
 * - Genuine 3D physical desk calendar silhouette with 3D metallic-crystal spiral binder rings
 *   and layered translucent sheet stack edges underneath
 * - True 3D vertical page flip (`rotateX` over the spiral rings) + interactive bottom-right
 *   3D Corner Page Curl + 60fps starlight page-flip sweep
 * - Spring-gliding 3D Magnetic Crystal Lens following the pointer across dates
 * - Native Drag-to-Select Range (press & sweep across dates) + floating event preview popover
 */
export function OriasCalendar({
  mode = 'single',
  value = null,
  onChange,
  rangeValue = { start: null, end: null },
  onRangeChange,
  defaultMonth,
  minDate = null,
  maxDate = null,
  weekStartsOn = 1,
  events = [],
  showTodayButton = true,
  clearable = false,
  borderless = false,
  size,
  ariaLabel = 'Kalender Orias',
  className = '',
  testId = 'orias-calendar',
}: OriasCalendarProps) {
  const resolvedSize = useOriasSize(size);
  const sz = CALENDAR_SIZE_CFG[resolvedSize];
  const shellRef = useRef<HTMLDivElement>(null);
  const flipTimerRef = useRef<number | null>(null);
  const dragOriginRef = useRef<Date | null>(null);
  const dragMovedRef = useRef(false);

  const initialAnchor = useMemo(() => {
    const base =
      defaultMonth ??
      (mode === 'range' ? rangeValue.start : value) ??
      new Date();
    return createCalendarDate(base.getFullYear(), base.getMonth(), 1);
  }, []);

  const [viewMonth, setViewMonth] = useState<Date>(initialAnchor);
  const [viewMode, setViewMode] = useState<CalendarViewMode>('days');
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | null>(null);
  const [slideTick, setSlideTick] = useState(0);
  const [flippingSheet, setFlippingSheet] = useState<FlippingSheetSnapshot | null>(null);
  const [hoverDay, setHoverDay] = useState<Date | null>(null);
  const [lensPos, setLensPos] = useState<{ col: number; row: number } | null>(null);
  const [isDraggingRange, setIsDraggingRange] = useState(false);
  const [dragCurrentDay, setDragCurrentDay] = useState<Date | null>(null);
  const [hoveredEventCell, setHoveredEventCell] = useState<{
    isoKey: string;
    col: number;
    row: number;
    date: Date;
    events: OriasCalendarEvent[];
  } | null>(null);
  const [selectBurst, setSelectBurst] = useState<{
    xPct: number;
    yPct: number;
    key: number;
  } | null>(null);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const decadeStart = Math.floor(year / 12) * 12;

  const weekdays = weekStartsOn === 1 ? ORIAS_WEEKDAYS_MON_ID : ORIAS_WEEKDAYS_SUN_ID;

  const gridCells = useMemo(
    () => buildMonthGrid(year, month, { weekStartsOn }),
    [year, month, weekStartsOn]
  );

  const eventMap = useMemo(() => {
    const map = new Map<string, OriasCalendarEvent[]>();
    for (const ev of events) {
      const key = eventToIsoKey(ev.date);
      const list = map.get(key) ?? [];
      list.push(ev);
      map.set(key, list);
    }
    return map;
  }, [events]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  // Commit drag-to-select range cleanly when pointer releases anywhere on window
  useEffect(() => {
    if (!isDraggingRange) return;
    const finishDrag = () => {
      const origin = dragOriginRef.current;
      if (origin && dragMovedRef.current && dragCurrentDay) {
        const cmp = compareCalendarDays(dragCurrentDay, origin);
        if (cmp < 0) {
          onRangeChange?.({ start: dragCurrentDay, end: origin });
        } else {
          onRangeChange?.({ start: origin, end: dragCurrentDay });
        }
      }
      setIsDraggingRange(false);
      setDragCurrentDay(null);
      dragOriginRef.current = null;
    };
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    return () => {
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
    };
  }, [isDraggingRange, dragCurrentDay, onRangeChange]);

  const handleShellPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
  };

  const triggerPhysicalFlip = (dir: 'next' | 'prev', targetDate: Date) => {
    const nextTick = slideTick + 1;
    setSlideDir(dir);
    setSlideTick(nextTick);
    setHoveredEventCell(null);
    setLensPos(null);

    if (viewMode === 'days') {
      const snapshotCells =
        dir === 'next'
          ? gridCells
          : buildMonthGrid(targetDate.getFullYear(), targetDate.getMonth(), { weekStartsOn });
      const snapMonth = dir === 'next' ? month : targetDate.getMonth();
      const snapYear = dir === 'next' ? year : targetDate.getFullYear();

      setFlippingSheet({
        key: nextTick,
        dir,
        monthLabel: ORIAS_MONTH_NAMES_ID[snapMonth],
        year: snapYear,
        weekdays,
        cells: snapshotCells,
      });
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = window.setTimeout(() => {
        setFlippingSheet(null);
      }, 520);
    }

    setViewMonth(targetDate);
  };

  const navigateStep = (delta: -1 | 1) => {
    const dir = delta > 0 ? 'next' : 'prev';
    if (viewMode === 'days') {
      const nextMonth = addCalendarMonths(viewMonth, delta);
      triggerPhysicalFlip(dir, nextMonth);
    } else if (viewMode === 'months') {
      setSlideDir(dir);
      setSlideTick((n) => n + 1);
      setViewMonth((prev) => createCalendarDate(prev.getFullYear() + delta, prev.getMonth(), 1));
    } else {
      setSlideDir(dir);
      setSlideTick((n) => n + 1);
      setViewMonth((prev) =>
        createCalendarDate(prev.getFullYear() + delta * 12, prev.getMonth(), 1)
      );
    }
  };

  const handleDayPointerDown = (day: Date, disabled: boolean) => {
    if (disabled || mode !== 'range') return;
    const normalized = normalizeCalendarDate(day);
    dragOriginRef.current = normalized;
    dragMovedRef.current = false;
    setDragCurrentDay(normalized);
    setIsDraggingRange(true);
  };

  const handleDaySelect = (day: Date, cellIdx?: number) => {
    if (isDateDisabled(day, minDate, maxDate)) return;
    // Skip duplicate click commit if user just completed a multi-day drag sweep
    if (mode === 'range' && dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }

    const normalized = normalizeCalendarDate(day);

    if (cellIdx !== undefined) {
      const col = cellIdx % 7;
      const row = Math.floor(cellIdx / 7);
      setSelectBurst({
        xPct: ((col + 0.5) / 7) * 100,
        yPct: ((row + 1.2) / 7) * 100,
        key: Date.now() + cellIdx,
      });
    }

    if (normalized.getMonth() !== month || normalized.getFullYear() !== year) {
      const target = createCalendarDate(normalized.getFullYear(), normalized.getMonth(), 1);
      triggerPhysicalFlip(compareCalendarDays(normalized, viewMonth) >= 0 ? 'next' : 'prev', target);
    }

    if (mode === 'single') {
      onChange?.(normalized);
      return;
    }

    if (!rangeValue.start || (rangeValue.start && rangeValue.end)) {
      onRangeChange?.({ start: normalized, end: null });
    } else {
      const cmp = compareCalendarDays(normalized, rangeValue.start);
      if (cmp < 0) {
        onRangeChange?.({ start: normalized, end: rangeValue.start });
      } else {
        onRangeChange?.({ start: rangeValue.start, end: normalized });
      }
    }
  };

  const handleJumpToday = () => {
    const today = normalizeCalendarDate(new Date());
    const targetMonth = createCalendarDate(today.getFullYear(), today.getMonth(), 1);
    const cmp = compareCalendarDays(targetMonth, viewMonth);
    setViewMode('days');
    if (cmp !== 0) {
      triggerPhysicalFlip(cmp > 0 ? 'next' : 'prev', targetMonth);
    }
    setSelectBurst({ xPct: 50, yPct: 50, key: Date.now() });
    if (!isDateDisabled(today, minDate, maxDate)) {
      if (mode === 'single') {
        onChange?.(today);
      } else {
        onRangeChange?.({ start: today, end: today });
      }
    }
  };

  const handleClear = () => {
    if (mode === 'single') onChange?.(null);
    else onRangeChange?.({ start: null, end: null });
  };

  // Active range preview supports both Drag-to-Select Sweep and classic 2-click hover preview
  const effectiveRangeStart =
    mode === 'range' && isDraggingRange && dragMovedRef.current && dragOriginRef.current
      ? dragOriginRef.current
      : rangeValue.start;
  const effectiveRangeEnd =
    mode === 'range' && isDraggingRange && dragMovedRef.current && dragCurrentDay
      ? dragCurrentDay
      : mode === 'range' && rangeValue.start && !rangeValue.end && hoverDay
        ? hoverDay
        : rangeValue.end;

  const hasSelection =
    mode === 'single' ? value !== null : rangeValue.start !== null || rangeValue.end !== null;

  const slideClass =
    slideDir === 'next'
      ? 'orias-cal-slide-next'
      : slideDir === 'prev'
        ? 'orias-cal-slide-prev'
        : '';

  return (
    <div
      data-testid={testId}
      data-mode={mode}
      data-view={viewMode}
      data-size={resolvedSize}
      role="group"
      aria-label={ariaLabel}
      className={`relative w-full ${sz.maxWidth} select-none ${
        borderless ? 'pt-2.5' : 'pt-3'
      } ${className}`}
    >
      {/* Main Front 3D Desk Almanac Sheet */}
      <div
        ref={shellRef}
        onPointerMove={handleShellPointerMove}
        className={`relative z-10 w-full ${
          borderless ? 'bg-transparent rounded-[18px]' : 'orias-calendar-shell'
        }`}
      >
        {/* Sculpted 3D Metallic-Crystal Spiral Binder Rings */}
        <CrystalSpiralRings count={sz.ringCount} />

        {/* 1. SCULPTED 3D PORCELAIN-PRISM ALMANAC SPINE HEADER */}
        <div
          className={`orias-almanac-spine relative ${sz.spinePad} flex items-center justify-between gap-2 rounded-t-[20px]`}
        >
          <button
            type="button"
            data-testid={`${testId}-prev`}
            aria-label={
              viewMode === 'days'
                ? 'Bulan sebelumnya'
                : viewMode === 'months'
                  ? 'Tahun sebelumnya'
                  : 'Dekade sebelumnya'
            }
            onClick={() => navigateStep(-1)}
            className={`orias-modal-ctrl-btn ${sz.navBtn} inline-flex items-center justify-center text-[#5227CC] cursor-pointer shrink-0`}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            data-testid={`${testId}-view-switch`}
            onClick={() =>
              setViewMode((prev) =>
                prev === 'days' ? 'months' : prev === 'months' ? 'years' : 'days'
              )
            }
            aria-label="Ubah tampilan bulan atau tahun"
            className={`orias-almanac-title-pill ${sz.titleText} rounded-[11px] inline-flex items-center gap-1.5 font-display font-extrabold text-[#1A1429] hover:text-[#5227CC] cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2]`}
          >
            <span>
              {viewMode === 'days'
                ? `${ORIAS_MONTH_NAMES_ID[month]} ${year}`
                : viewMode === 'months'
                  ? `${year}`
                  : `${decadeStart} – ${decadeStart + 11}`}
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className={`text-[#6E42EE] transition-transform duration-200 ${
                viewMode !== 'days' ? 'rotate-180' : ''
              }`}
            >
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            data-testid={`${testId}-next`}
            aria-label={
              viewMode === 'days'
                ? 'Bulan berikutnya'
                : viewMode === 'months'
                  ? 'Tahun berikutnya'
                  : 'Dekade berikutnya'
            }
            onClick={() => navigateStep(1)}
            className={`orias-modal-ctrl-btn ${sz.navBtn} inline-flex items-center justify-center text-[#5227CC] cursor-pointer shrink-0`}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* 2. 3D FLIPPING ALMANAC PAGE STAGE + MAGNETIC CRYSTAL LENS */}
        <div
          className={`relative ${sz.bodyPad} rounded-b-[20px] bg-gradient-to-b from-white via-[#FCFBFD] to-[#F6F8FF]`}
          style={{ perspective: '1050px' }}
        >
          {/* 60fps Starlight Sweep & Click Spark Canvas */}
          <div
            aria-hidden="true"
            data-testid={`${testId}-slide-particles`}
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-b-[20px]"
          >
            <OriasCalendarFx
              sweepTick={slideTick}
              sweepDir={slideDir}
              selectBurst={selectBurst}
            />
          </div>

          {/* Real 3D Hinged Vertical Page-Flipping Sheet (Rotates around Top Spiral Rings!) */}
          {flippingSheet && viewMode === 'days' && (
            <div
              key={`flip-sheet-${flippingSheet.key}`}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-30 rounded-b-[20px] ${sz.bodyPad} ${
                flippingSheet.dir === 'next'
                  ? 'orias-almanac-flip-up'
                  : 'orias-almanac-flip-down'
              }`}
            >
              <div className="grid grid-cols-7 mb-1">
                {flippingSheet.weekdays.map((d) => (
                  <div
                    key={d}
                    className={`${sz.weekdayCell} flex items-center justify-center font-mono font-bold uppercase text-[#757E99]`}
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-y-1">
                {flippingSheet.cells.map((c) => (
                  <div
                    key={c.isoKey}
                    className={`flex items-center justify-center ${sz.rowHeight}`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        c.isCurrentMonth ? 'text-[#1A1429] font-semibold' : 'text-[#A8B0C6]'
                      }`}
                    >
                      {c.dayNumber}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* View 1: Days Matrix (6 x 7) with Spring-Gliding Magnetic Crystal Lens */}
          {viewMode === 'days' && (
            <div
              className="relative"
              onMouseLeave={() => {
                setHoverDay(null);
                setLensPos(null);
                setHoveredEventCell(null);
              }}
            >
              {/* Weekday Rail */}
              <div className="grid grid-cols-7 mb-1">
                {weekdays.map((dayLabel, wIdx) => {
                  const isWeekend =
                    weekStartsOn === 1 ? wIdx >= 5 : wIdx === 0 || wIdx === 6;
                  return (
                    <div
                      key={dayLabel}
                      className={`${sz.weekdayCell} flex items-center justify-center font-mono font-bold uppercase tracking-wider ${
                        isWeekend ? 'text-[#7C5AF0]/85' : 'text-[#757E99]'
                      }`}
                    >
                      {dayLabel}
                    </div>
                  );
                })}
              </div>

              {/* 42-Day Matrix Inside Recessed Porcelain Crystal Well */}
              <div className="orias-cal-date-well relative rounded-[15px] p-1">
                {/* 3D Spring-Gliding Magnetic Crystal Magnifying Lens */}
                {lensPos && (
                  <div
                    aria-hidden="true"
                    className="orias-almanac-magnetic-lens pointer-events-none absolute top-1 left-1 z-0"
                    style={{
                      width: 'calc((100% - 8px) / 7)',
                      height: 'calc((100% - 8px) / 6)',
                      transform: `translate3d(${lensPos.col * 100}%, ${lensPos.row * 100}%, 0)`,
                    }}
                  />
                )}

                <div className="relative z-10 grid grid-cols-7 gap-y-1">
                  {gridCells.map((cell, cellIdx) => {
                    const col = cellIdx % 7;
                    const row = Math.floor(cellIdx / 7);
                    const disabled = isDateDisabled(cell.date, minDate, maxDate);
                    const dayEvents = eventMap.get(cell.isoKey) ?? [];

                    const isSingleSelected =
                      mode === 'single' && isSameCalendarDay(cell.date, value);
                    const isRangeStart =
                      mode === 'range' && isSameCalendarDay(cell.date, effectiveRangeStart);
                    const isRangeEnd =
                      mode === 'range' && isSameCalendarDay(cell.date, effectiveRangeEnd);
                    const isEndpoint = isSingleSelected || isRangeStart || isRangeEnd;

                    const inRange =
                      mode === 'range' &&
                      effectiveRangeStart !== null &&
                      effectiveRangeEnd !== null &&
                      isDateInRange(cell.date, effectiveRangeStart, effectiveRangeEnd);

                    const rangeIsSingleDay =
                      mode === 'range' &&
                      effectiveRangeStart !== null &&
                      effectiveRangeEnd !== null &&
                      isSameCalendarDay(effectiveRangeStart, effectiveRangeEnd);

                    const orderedStart =
                      effectiveRangeStart && effectiveRangeEnd
                        ? compareCalendarDays(effectiveRangeStart, effectiveRangeEnd) <= 0
                          ? effectiveRangeStart
                          : effectiveRangeEnd
                        : effectiveRangeStart;
                    const orderedEnd =
                      effectiveRangeStart && effectiveRangeEnd
                        ? compareCalendarDays(effectiveRangeStart, effectiveRangeEnd) <= 0
                          ? effectiveRangeEnd
                          : effectiveRangeStart
                        : effectiveRangeEnd;

                    const isLeftCap =
                      inRange && !rangeIsSingleDay && isSameCalendarDay(cell.date, orderedStart);
                    const isRightCap =
                      inRange && !rangeIsSingleDay && isSameCalendarDay(cell.date, orderedEnd);
                    const isMidRange = inRange && !isEndpoint;

                    const rangeBgPos = `${(col / 6) * 100}% 0%`;
                    const roundMidLeft = isMidRange && col === 0 ? 'rounded-l-[10px]' : '';
                    const roundMidRight = isMidRange && col === 6 ? 'rounded-r-[10px]' : '';
                    const isLensFocused = lensPos?.col === col && lensPos?.row === row;

                    return (
                      <div
                        key={cell.isoKey}
                        className={`relative flex items-center justify-center ${sz.rowHeight}`}
                      >
                        {/* Continuous 3D Luminous Glass Range Bridge */}
                        {isMidRange && (
                          <span
                            aria-hidden="true"
                            className={`orias-calendar-range-band pointer-events-none absolute inset-y-0.5 inset-x-0 ${roundMidLeft} ${roundMidRight}`}
                            style={{ backgroundPosition: rangeBgPos }}
                          />
                        )}
                        {isLeftCap && col < 6 && (
                          <span
                            aria-hidden="true"
                            className="orias-calendar-range-band pointer-events-none absolute inset-y-0.5 inset-x-0"
                            style={{
                              backgroundPosition: rangeBgPos,
                              clipPath: 'inset(0 0 0 50%)',
                            }}
                          />
                        )}
                        {isRightCap && col > 0 && (
                          <span
                            aria-hidden="true"
                            className="orias-calendar-range-band pointer-events-none absolute inset-y-0.5 inset-x-0"
                            style={{
                              backgroundPosition: rangeBgPos,
                              clipPath: 'inset(0 50% 0 0)',
                            }}
                          />
                        )}

                        <button
                          type="button"
                          disabled={disabled}
                          data-testid={`${testId}-day-${cell.isoKey}`}
                          aria-label={formatOriasDate(cell.date, 'long')}
                          aria-pressed={isEndpoint}
                          aria-current={cell.isToday ? 'date' : undefined}
                          onPointerDown={() => handleDayPointerDown(cell.date, disabled)}
                          onPointerEnter={() => {
                            if (disabled) return;
                            setLensPos({ col, row });
                            if (isDraggingRange && dragOriginRef.current) {
                              const norm = normalizeCalendarDate(cell.date);
                              if (!isSameCalendarDay(norm, dragOriginRef.current)) {
                                dragMovedRef.current = true;
                              }
                              setDragCurrentDay(norm);
                            } else if (mode === 'range' && rangeValue.start && !rangeValue.end) {
                              setHoverDay(cell.date);
                            }
                            if (dayEvents.length > 0) {
                              setHoveredEventCell({
                                isoKey: cell.isoKey,
                                col,
                                row,
                                date: cell.date,
                                events: dayEvents,
                              });
                            } else {
                              setHoveredEventCell(null);
                            }
                          }}
                          onClick={() => handleDaySelect(cell.date, cellIdx)}
                          className={`relative ${sz.dayBtn} inline-flex flex-col items-center justify-center font-mono tabular-nums transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#49A6F2] ${
                            disabled
                              ? 'opacity-30 cursor-not-allowed text-[#94A3B8]'
                              : isEndpoint
                                ? 'orias-calendar-day-selected font-extrabold cursor-pointer z-10'
                                : isMidRange
                                  ? 'text-[#31177E] font-bold cursor-pointer z-[1]'
                                  : cell.isToday
                                    ? 'orias-calendar-day-today font-extrabold cursor-pointer'
                                    : cell.isCurrentMonth
                                      ? `${
                                          isLensFocused ? 'text-[#5227CC] scale-110 font-extrabold' : 'text-[#1A1429] font-semibold'
                                        } cursor-pointer`
                                      : 'text-[#A0A8BE] hover:text-[#585F76] cursor-pointer'
                          }`}
                        >
                          <span className={`leading-none ${dayEvents.length > 0 ? '-translate-y-[3px]' : ''}`}>
                            {cell.dayNumber}
                          </span>

                          {/* Luminous Crystal Event Dots */}
                          {dayEvents.length > 0 && (
                            <span
                              aria-hidden="true"
                              className="absolute bottom-1 inline-flex items-center gap-[3px]"
                            >
                              {dayEvents.slice(0, 3).map((ev, evIdx) => {
                                const evStyle = getOriasSeriesStyle(evIdx, ev.tone);
                                const dotCol = isEndpoint ? '#FFD426' : evStyle.stroke;
                                return (
                                  <span
                                    key={evIdx}
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{
                                      backgroundColor: dotCol,
                                      boxShadow: `0 0 5px ${dotCol}90`,
                                    }}
                                  />
                                );
                              })}
                            </span>
                          )}

                          {/* Perched 4-Point Citrine Star on Selected 3D Keycap Date */}
                          {isEndpoint && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-1.5 -right-1.5 inline-flex drop-shadow-[0_1px_4px_rgba(255,212,38,0.85)]"
                            >
                              <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                                <path
                                  d="M8 0.5L10.1 5.9L15.5 8L10.1 10.1L8 15.5L5.9 10.1L0.5 8L5.9 5.9L8 0.5Z"
                                  fill="#FFD426"
                                  stroke="#FFFFFF"
                                  strokeWidth="1"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Floating Mini Crystal Event Preview Popover */}
              {hoveredEventCell && hoveredEventCell.events.some((e) => e.label) && (
                <div
                  role="status"
                  className="orias-chart-tooltip orias-chart-tooltip-glide pointer-events-none absolute z-30 min-w-[148px] max-w-[205px] px-2.5 py-2 text-[11px]"
                  style={{
                    left: `${Math.max(18, Math.min(82, ((hoveredEventCell.col + 0.5) / 7) * 100))}%`,
                    top: `${Math.max(6, ((hoveredEventCell.row + 0.7) / 7) * 100)}%`,
                    transform:
                      hoveredEventCell.row <= 1
                        ? 'translate(-50%, 26px)'
                        : 'translate(-50%, calc(-100% - 10px))',
                    borderRadius: '13px',
                  }}
                >
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#5227CC] mb-1">
                    {formatOriasDate(hoveredEventCell.date, 'short')}
                  </p>
                  <div className="space-y-1">
                    {hoveredEventCell.events.slice(0, 3).map((ev, i) => {
                      const st = getOriasSeriesStyle(i, ev.tone);
                      return (
                        <div key={i} className="flex items-center gap-1.5 text-[#1A1429] font-semibold">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: st.stroke }}
                          />
                          <span className="truncate">{ev.label ?? 'Agenda terjadwal'}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* View 2: 12-Month 3D Crystal Grid */}
          {viewMode === 'months' && (
            <div
              key={`months-${year}-${slideTick}`}
              className={`grid grid-cols-3 gap-2 py-2 ${slideClass}`}
            >
              {ORIAS_MONTH_SHORT_ID.map((mLabel, mIdx) => {
                const isCurrent = mIdx === month;
                return (
                  <button
                    key={mLabel}
                    type="button"
                    data-testid={`${testId}-month-${mIdx}`}
                    onClick={() => {
                      const target = createCalendarDate(year, mIdx, 1);
                      if (mIdx !== month) {
                        setSlideDir(mIdx > month ? 'next' : 'prev');
                        setSlideTick((n) => n + 1);
                      }
                      setViewMonth(target);
                      setViewMode('days');
                    }}
                    className={`${sz.gridCellBtn} font-display font-bold cursor-pointer transition-all duration-150 ${
                      isCurrent
                        ? 'orias-calendar-day-selected text-white'
                        : 'orias-calendar-day-tile text-[#1A1429]'
                    }`}
                  >
                    {mLabel}
                  </button>
                );
              })}
            </div>
          )}

          {/* View 3: 12-Year 3D Crystal Grid */}
          {viewMode === 'years' && (
            <div
              key={`years-${decadeStart}-${slideTick}`}
              className={`grid grid-cols-3 gap-2 py-2 ${slideClass}`}
            >
              {Array.from({ length: 12 }, (_, idx) => decadeStart + idx).map((yr) => {
                const isCurrent = yr === year;
                return (
                  <button
                    key={yr}
                    type="button"
                    data-testid={`${testId}-year-${yr}`}
                    onClick={() => {
                      if (yr !== year) {
                        setSlideDir(yr > year ? 'next' : 'prev');
                        setSlideTick((n) => n + 1);
                      }
                      setViewMonth(createCalendarDate(yr, month, 1));
                      setViewMode('months');
                    }}
                    className={`${sz.gridCellBtn} font-mono font-bold tabular-nums cursor-pointer transition-all duration-150 ${
                      isCurrent
                        ? 'orias-calendar-day-selected text-white'
                        : 'orias-calendar-day-tile text-[#1A1429]'
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          )}

          {/* Tactile 3D Crystal Quick Action Footer */}
          {(showTodayButton || (clearable && hasSelection)) && (
            <div className={`${sz.footerWrap} border-t border-[#E7ECF7] flex items-center justify-between gap-2 pr-6`}>
              {showTodayButton ? (
                <button
                  type="button"
                  data-testid={`${testId}-today`}
                  onClick={handleJumpToday}
                  className={`orias-cal-footer-btn ${sz.footerBtn} font-display font-bold text-[#5227CC] cursor-pointer`}
                >
                  Hari Ini
                </button>
              ) : (
                <span />
              )}

              {clearable && hasSelection && (
                <button
                  type="button"
                  data-testid={`${testId}-clear`}
                  onClick={handleClear}
                  className={`${sz.footerBtn} font-semibold text-[#646D85] hover:text-[#5227CC] hover:bg-[#F3EEFF] cursor-pointer transition-colors`}
                >
                  Bersihkan
                </button>
              )}
            </div>
          )}

          {/* Interactive 3D Bottom-Right Corner Page Curl (Click to Flip to Next Month!) */}
          {viewMode === 'days' && (
            <button
              type="button"
              aria-label="Balik halaman ke bulan berikutnya"
              onClick={() => navigateStep(1)}
              className="orias-almanac-page-curl absolute right-0 bottom-0 z-20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5AF0]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
