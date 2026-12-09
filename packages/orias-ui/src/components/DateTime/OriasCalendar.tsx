import { useMemo, useState, type CSSProperties } from 'react';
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
  type OriasDateRange,
} from '../../lib/utils/DateTime/calendar';
import { getOriasSeriesStyle, type OriasChartTone } from '../../lib/utils/Charts/base';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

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
    shellPad: string;
    headerPad: string;
    navBtn: string;
    titleText: string;
    weekdayCell: string;
    rowHeight: string;
    dayBtn: string;
    gridCellBtn: string;
    footerWrap: string;
    footerBtn: string;
  }
> = {
  sm: {
    maxWidth: 'max-w-[268px]',
    shellPad: 'p-2.5',
    headerPad: 'pb-2 mb-1.5',
    navBtn: 'w-7 h-7 rounded-[8px]',
    titleText: 'px-2 py-1 text-xs',
    weekdayCell: 'h-6 text-[10px]',
    rowHeight: 'h-8',
    dayBtn: 'w-8 h-8 rounded-[8px] text-[11px]',
    gridCellBtn: 'h-8 rounded-[9px] text-[11px]',
    footerWrap: 'mt-2 pt-2',
    footerBtn: 'px-2 py-0.5 rounded-[7px] text-[11px]',
  },
  md: {
    maxWidth: 'max-w-[308px]',
    shellPad: 'p-3.5',
    headerPad: 'pb-2.5 mb-1.5',
    navBtn: 'w-8 h-8 rounded-[10px]',
    titleText: 'px-2.5 py-1 text-sm',
    weekdayCell: 'h-6 text-[11px]',
    rowHeight: 'h-9',
    dayBtn: 'w-9 h-9 rounded-[9px] text-xs',
    gridCellBtn: 'h-9 rounded-[10px] text-xs',
    footerWrap: 'mt-2.5 pt-2',
    footerBtn: 'px-2.5 py-1 rounded-[9px] text-xs',
  },
  lg: {
    maxWidth: 'max-w-[336px]',
    shellPad: 'p-4',
    headerPad: 'pb-3 mb-2',
    navBtn: 'w-8 h-8 rounded-[10px]',
    titleText: 'px-3 py-1.5 text-sm',
    weekdayCell: 'h-7 text-[11px]',
    rowHeight: 'h-10',
    dayBtn: 'w-10 h-10 rounded-[10px] text-xs',
    gridCellBtn: 'h-10 rounded-[11px] text-xs',
    footerWrap: 'mt-3 pt-2.5',
    footerBtn: 'px-2.5 py-1 rounded-[9px] text-xs',
  },
};

type CalendarViewMode = 'days' | 'months' | 'years';

interface CalendarStarParticle {
  id: number;
  leftPct: number;
  topPct: number;
  dxMag: number;
  dy: number;
  rot: number;
  size: number;
  delayMs: number;
  color: string;
  stroke: string;
  shape: 'star' | 'orb';
}

const CALENDAR_SLIDE_PARTICLES: readonly CalendarStarParticle[] = [
  { id: 1, leftPct: 16, topPct: 18, dxMag: 28, dy: -16, rot: 85, size: 13, delayMs: 0, color: '#FFD426', stroke: '#E5B800', shape: 'star' },
  { id: 2, leftPct: 30, topPct: 42, dxMag: 34, dy: -12, rot: -75, size: 10, delayMs: 28, color: '#49A6F2', stroke: '#0A549E', shape: 'star' },
  { id: 3, leftPct: 44, topPct: 24, dxMag: 26, dy: -20, rot: 95, size: 14, delayMs: 16, color: '#FFD426', stroke: '#E5B800', shape: 'star' },
  { id: 4, leftPct: 58, topPct: 62, dxMag: 32, dy: -14, rot: -88, size: 12, delayMs: 42, color: '#7C5AF0', stroke: '#5227CC', shape: 'star' },
  { id: 5, leftPct: 72, topPct: 32, dxMag: 30, dy: -18, rot: 110, size: 11, delayMs: 22, color: '#93D2FF', stroke: '#49A6F2', shape: 'star' },
  { id: 6, leftPct: 84, topPct: 54, dxMag: 28, dy: -15, rot: -92, size: 13, delayMs: 56, color: '#FFD426', stroke: '#E5B800', shape: 'star' },
  { id: 7, leftPct: 24, topPct: 74, dxMag: 30, dy: -10, rot: 72, size: 11, delayMs: 64, color: '#49A6F2', stroke: '#0A549E', shape: 'star' },
  { id: 8, leftPct: 50, topPct: 80, dxMag: 26, dy: -14, rot: -68, size: 12, delayMs: 78, color: '#FFD426', stroke: '#E5B800', shape: 'star' },
  { id: 9, leftPct: 68, topPct: 76, dxMag: 32, dy: -16, rot: 82, size: 10, delayMs: 48, color: '#7C5AF0', stroke: '#5227CC', shape: 'star' },
  { id: 10, leftPct: 36, topPct: 14, dxMag: 24, dy: -10, rot: 45, size: 6, delayMs: 36, color: '#93D2FF', stroke: '#49A6F2', shape: 'orb' },
  { id: 11, leftPct: 62, topPct: 44, dxMag: 28, dy: -8, rot: -45, size: 6, delayMs: 84, color: '#FFD426', stroke: '#E5B800', shape: 'orb' },
  { id: 12, leftPct: 78, topPct: 20, dxMag: 24, dy: -12, rot: 60, size: 5, delayMs: 96, color: '#7C5AF0', stroke: '#5227CC', shape: 'orb' },
];

function eventToIsoKey(date: Date | string): string {
  if (typeof date === 'string') return date.slice(0, 10);
  return toCalendarIsoKey(date);
}

/**
 * OriasCalendar — Signature 4-Color Crystal Calendar
 * - Supports single date and continuous Biru Ice range selection with live hover preview
 * - Fast Day / 12-Month / Decade Year switching without excessive arrow clicks
 * - Selected dates glow in Royal Amethyst crystal with a perched Citrine 4-point star
 * - Optional schedule event dots, min/max constraints, and Indonesian tabular typography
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
  const [hoverDay, setHoverDay] = useState<Date | null>(null);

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

  const navigateStep = (delta: -1 | 1) => {
    setSlideDir(delta > 0 ? 'next' : 'prev');
    setSlideTick((n) => n + 1);
    if (viewMode === 'days') {
      setViewMonth((prev) => addCalendarMonths(prev, delta));
    } else if (viewMode === 'months') {
      setViewMonth((prev) => createCalendarDate(prev.getFullYear() + delta, prev.getMonth(), 1));
    } else {
      setViewMonth((prev) =>
        createCalendarDate(prev.getFullYear() + delta * 12, prev.getMonth(), 1)
      );
    }
  };

  const handleDaySelect = (day: Date) => {
    if (isDateDisabled(day, minDate, maxDate)) return;
    const normalized = normalizeCalendarDate(day);

    // Smoothly follow if user selects an outside-month date
    if (normalized.getMonth() !== month || normalized.getFullYear() !== year) {
      setSlideDir(compareCalendarDays(normalized, viewMonth) >= 0 ? 'next' : 'prev');
      setSlideTick((n) => n + 1);
      setViewMonth(createCalendarDate(normalized.getFullYear(), normalized.getMonth(), 1));
    }

    if (mode === 'single') {
      onChange?.(normalized);
      return;
    }

    // Range selection logic:
    // 1) If no start or both start & end are already set -> begin a fresh range
    // 2) If start is set and end is null -> finalize ordered [lo, hi] range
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
    if (cmp !== 0) {
      setSlideDir(cmp > 0 ? 'next' : 'prev');
      setSlideTick((n) => n + 1);
    }
    setViewMode('days');
    setViewMonth(targetMonth);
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

  // Determine effective preview range when hovering a candidate end date
  const effectiveRangeEnd =
    mode === 'range' && rangeValue.start && !rangeValue.end && hoverDay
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
      className={`w-full ${sz.maxWidth} select-none ${
        borderless ? 'bg-white' : `orias-calendar-shell ${sz.shellPad}`
      } ${className}`}
    >
      {/* Top Navigation Header */}
      <div className={`flex items-center justify-between gap-2 ${sz.headerPad} border-b border-[#E9ECF2]`}>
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
          className={`orias-dropdown-trigger ${sz.navBtn} inline-flex items-center justify-center text-[#1A1429] hover:text-[#5227CC] cursor-pointer shrink-0`}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M10 3.5L5.5 8L10 12.5"
              stroke="currentColor"
              strokeWidth="1.8"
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
          className={`${sz.titleText} rounded-[10px] inline-flex items-center gap-1.5 font-display font-bold text-[#1A1429] hover:bg-[#E5F4FF]/70 hover:text-[#5227CC] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2]`}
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
            className={`text-[#5227CC] transition-transform duration-200 ${
              viewMode !== 'days' ? 'rotate-180' : ''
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
          className={`orias-dropdown-trigger ${sz.navBtn} inline-flex items-center justify-center text-[#1A1429] hover:text-[#5227CC] cursor-pointer shrink-0`}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3.5L10.5 8L6 12.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Calendar Body Stage with Magical Slide Starlight Particles */}
      <div className="relative overflow-hidden">
        {slideTick > 0 && slideDir && (
          <div
            key={`cal-magic-${slideTick}`}
            aria-hidden="true"
            data-testid={`${testId}-slide-particles`}
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          >
            {/* Flowing Translucent 4-Color Prism Wind Sweep */}
            <div
              className={`absolute inset-y-0 w-1/2 ${
                slideDir === 'next'
                  ? 'right-0 orias-cal-prism-sweep-next'
                  : 'left-0 orias-cal-prism-sweep-prev'
              }`}
            />

            {/* Floating Magical 4-Point Crystal Stars & Orbs */}
            {CALENDAR_SLIDE_PARTICLES.map((p) => {
              const signedDx = slideDir === 'next' ? -p.dxMag : p.dxMag;
              const signedRot = slideDir === 'next' ? -p.rot : p.rot;
              return (
                <span
                  key={p.id}
                  className="orias-cal-star-particle absolute inline-flex items-center justify-center"
                  style={
                    {
                      left: `${p.leftPct}%`,
                      top: `${p.topPct}%`,
                      animationDelay: `${p.delayMs}ms`,
                      '--cal-dx': `${signedDx}px`,
                      '--cal-dy': `${p.dy}px`,
                      '--cal-rot': `${signedRot}deg`,
                    } as CSSProperties
                  }
                >
                  {p.shape === 'star' ? (
                    <svg width={p.size} height={p.size} viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 0.5L9.95 6.05L15.5 8L9.95 9.95L8 15.5L6.05 9.95L0.5 8L6.05 6.05L8 0.5Z"
                        fill={p.color}
                        stroke={p.stroke}
                        strokeWidth="0.7"
                      />
                    </svg>
                  ) : (
                    <span
                      className="rounded-full shadow-[0_0_6px_rgba(255,212,38,0.65)]"
                      style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                      }}
                    />
                  )}
                </span>
              );
            })}
          </div>
        )}

      {/* View 1: Days Matrix (6 x 7) */}
      {viewMode === 'days' && (
        <div
          key={`days-${year}-${month}-${slideTick}`}
          className={slideClass}
          onMouseLeave={() => setHoverDay(null)}
        >
          {/* Weekday Rail */}
          <div className="grid grid-cols-7 mb-1">
            {weekdays.map((dayLabel) => (
              <div
                key={dayLabel}
                className={`${sz.weekdayCell} flex items-center justify-center font-semibold text-[#646B82]`}
              >
                {dayLabel}
              </div>
            ))}
          </div>

          {/* 42-Day Grid */}
          <div className="grid grid-cols-7 gap-y-1">
            {gridCells.map((cell, cellIdx) => {
              const col = cellIdx % 7;
              const disabled = isDateDisabled(cell.date, minDate, maxDate);
              const dayEvents = eventMap.get(cell.isoKey) ?? [];

              const isSingleSelected =
                mode === 'single' && isSameCalendarDay(cell.date, value);
              const isRangeStart =
                mode === 'range' && isSameCalendarDay(cell.date, rangeValue.start);
              const isRangeEnd =
                mode === 'range' && isSameCalendarDay(cell.date, effectiveRangeEnd);
              const isEndpoint = isSingleSelected || isRangeStart || isRangeEnd;

              const inRange =
                mode === 'range' &&
                rangeValue.start !== null &&
                effectiveRangeEnd !== null &&
                isDateInRange(cell.date, rangeValue.start, effectiveRangeEnd);

              const rangeIsSingleDay =
                mode === 'range' &&
                rangeValue.start !== null &&
                effectiveRangeEnd !== null &&
                isSameCalendarDay(rangeValue.start, effectiveRangeEnd);

              // Determine visual ordering for continuous 4-color gradient ribbon endpoints
              const orderedStart =
                rangeValue.start && effectiveRangeEnd
                  ? compareCalendarDays(rangeValue.start, effectiveRangeEnd) <= 0
                    ? rangeValue.start
                    : effectiveRangeEnd
                  : rangeValue.start;
              const orderedEnd =
                rangeValue.start && effectiveRangeEnd
                  ? compareCalendarDays(rangeValue.start, effectiveRangeEnd) <= 0
                    ? effectiveRangeEnd
                    : rangeValue.start
                  : effectiveRangeEnd;

              const isLeftCap =
                inRange && !rangeIsSingleDay && isSameCalendarDay(cell.date, orderedStart);
              const isRightCap =
                inRange && !rangeIsSingleDay && isSameCalendarDay(cell.date, orderedEnd);
              const isMidRange = inRange && !isEndpoint;

              // Row-synchronized gradient position so the 4-color Orias gradient flows seamlessly across Mon -> Sun
              const rangeBgPos = `${(col / 6) * 100}% 0%`;
              const roundMidLeft = isMidRange && col === 0 ? 'rounded-l-[10px]' : '';
              const roundMidRight = isMidRange && col === 6 ? 'rounded-r-[10px]' : '';

              return (
                <div
                  key={cell.isoKey}
                  className={`relative flex items-center justify-center ${sz.rowHeight}`}
                >
                  {/* Continuous 4-Color Orias Gradient Range Highlight Layer */}
                  {isMidRange && (
                    <span
                      aria-hidden="true"
                      className={`orias-calendar-range-band pointer-events-none absolute inset-y-0 inset-x-0 ${roundMidLeft} ${roundMidRight}`}
                      style={{ backgroundPosition: rangeBgPos }}
                    />
                  )}
                  {isLeftCap && col < 6 && (
                    <span
                      aria-hidden="true"
                      className="orias-calendar-range-band pointer-events-none absolute inset-0"
                      style={{
                        backgroundPosition: rangeBgPos,
                        clipPath: 'inset(0 0 0 50%)',
                      }}
                    />
                  )}
                  {isRightCap && col > 0 && (
                    <span
                      aria-hidden="true"
                      className="orias-calendar-range-band pointer-events-none absolute inset-0"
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
                    onMouseEnter={() => {
                      if (mode === 'range' && rangeValue.start && !rangeValue.end && !disabled) {
                        setHoverDay(cell.date);
                      }
                    }}
                    onClick={() => handleDaySelect(cell.date)}
                    className={`relative ${sz.dayBtn} inline-flex flex-col items-center justify-center font-mono tabular-nums transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#49A6F2] ${
                      disabled
                        ? 'opacity-30 cursor-not-allowed text-[#94A3B8]'
                        : isEndpoint
                        ? 'orias-calendar-day-selected font-bold cursor-pointer z-10'
                        : isMidRange
                        ? 'text-[#2B1B63] font-semibold hover:bg-white/45 cursor-pointer z-[1]'
                        : cell.isToday
                        ? 'bg-[#E5F4FF]/80 border border-[#49A6F2] text-[#0A549E] font-bold hover:bg-[#E5F4FF] cursor-pointer'
                        : cell.isCurrentMonth
                        ? 'text-[#1A1429] font-medium hover:bg-[#F1ECFE] hover:text-[#5227CC] cursor-pointer'
                        : 'text-[#9CA3B8] hover:bg-[#F4F5F8] hover:text-[#545A6E] cursor-pointer'
                    }`}
                  >
                    <span className={`leading-none ${dayEvents.length > 0 ? '-translate-y-[3px]' : ''}`}>
                      {cell.dayNumber}
                    </span>

                    {/* Optional Schedule Event Markers (max 3 compact dots) */}
                    {dayEvents.length > 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1.5 inline-flex items-center gap-[3px]"
                      >
                        {dayEvents.slice(0, 3).map((ev, evIdx) => {
                          const evStyle = getOriasSeriesStyle(evIdx, ev.tone);
                          return (
                            <span
                              key={evIdx}
                              className="w-1 h-1 rounded-full"
                              style={{
                                backgroundColor: isEndpoint ? '#FFD426' : evStyle.stroke,
                              }}
                            />
                          );
                        })}
                      </span>
                    )}

                    {/* Perched 4-Point Citrine Star on Selected Royal Crystal Date */}
                    {isEndpoint && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-1 -right-1 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]"
                      >
                        <svg width="9" height="9" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
                            fill="#FFD426"
                            stroke="#E5B800"
                            strokeWidth="0.7"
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
      )}

      {/* View 2: 12-Month Crystal Grid */}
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
                  if (mIdx !== month) {
                    setSlideDir(mIdx > month ? 'next' : 'prev');
                    setSlideTick((n) => n + 1);
                  }
                  setViewMonth(createCalendarDate(year, mIdx, 1));
                  setViewMode('days');
                }}
                className={`${sz.gridCellBtn} font-semibold cursor-pointer transition-all duration-150 ${
                  isCurrent
                    ? 'orias-tab-active text-[#1A1429]'
                    : 'text-[#1A1429] hover:bg-[#E5F4FF]/70 hover:text-[#5227CC]'
                }`}
              >
                {mLabel}
              </button>
            );
          })}
        </div>
      )}

      {/* View 3: 12-Year Crystal Grid */}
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
                className={`${sz.gridCellBtn} font-mono font-semibold tabular-nums cursor-pointer transition-all duration-150 ${
                  isCurrent
                    ? 'orias-tab-active text-[#1A1429]'
                    : 'text-[#1A1429] hover:bg-[#E5F4FF]/70 hover:text-[#5227CC]'
                }`}
              >
                {yr}
              </button>
            );
          })}
        </div>
      )}
      </div>

      {/* Quick Action Footer */}
      {(showTodayButton || (clearable && hasSelection)) && (
        <div className={`${sz.footerWrap} border-t border-[#E9ECF2] flex items-center justify-between gap-2`}>
          {showTodayButton ? (
            <button
              type="button"
              data-testid={`${testId}-today`}
              onClick={handleJumpToday}
              className={`${sz.footerBtn} font-semibold text-[#5227CC] hover:bg-[#F1ECFE] cursor-pointer transition-colors`}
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
              className={`${sz.footerBtn} font-medium text-[#545A6E] hover:text-[#1A1429] hover:bg-[#F4F5F8] cursor-pointer transition-colors`}
            >
              Bersihkan
            </button>
          )}
        </div>
      )}
    </div>
  );
}
