/**
 * Pure timezone-safe calendar geometry, date range comparison,
 * month grid builder, and Indonesian locale formatting utilities.
 */

export interface OriasDateRange {
  start: Date | null;
  end: Date | null;
}

export interface CalendarGridCell {
  date: Date;
  isoKey: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
}

export const ORIAS_MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

export const ORIAS_MONTH_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
] as const;

export const ORIAS_DAY_NAMES_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
] as const;

export const ORIAS_WEEKDAYS_MON_ID = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const;
export const ORIAS_WEEKDAYS_SUN_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const;

/**
 * Creates a normalized local midnight Date (year, 0-based month, 1-based day).
 */
export function createCalendarDate(year: number, month: number, day: number): Date {
  return new Date(year, month, day, 0, 0, 0, 0);
}

export function normalizeCalendarDate(date: Date): Date {
  return createCalendarDate(date.getFullYear(), date.getMonth(), date.getDate());
}

export function toCalendarIsoKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isSameCalendarDay(a: Date | null | undefined, b: Date | null | undefined): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function compareCalendarDays(a: Date, b: Date): -1 | 0 | 1 {
  const aVal = a.getFullYear() * 10000 + a.getMonth() * 100 + a.getDate();
  const bVal = b.getFullYear() * 10000 + b.getMonth() * 100 + b.getDate();
  if (aVal < bVal) return -1;
  if (aVal > bVal) return 1;
  return 0;
}

export function isDateInRange(
  day: Date,
  start: Date | null | undefined,
  end: Date | null | undefined
): boolean {
  if (!start || !end) return false;
  const lo = compareCalendarDays(start, end) <= 0 ? start : end;
  const hi = compareCalendarDays(start, end) <= 0 ? end : start;
  return compareCalendarDays(day, lo) >= 0 && compareCalendarDays(day, hi) <= 0;
}

export function isDateDisabled(
  day: Date,
  minDate?: Date | null,
  maxDate?: Date | null
): boolean {
  if (minDate && compareCalendarDays(day, minDate) < 0) return true;
  if (maxDate && compareCalendarDays(day, maxDate) > 0) return true;
  return false;
}

export function addCalendarMonths(base: Date, deltaMonths: number): Date {
  return createCalendarDate(base.getFullYear(), base.getMonth() + deltaMonths, 1);
}

export function getCalendarDaysDifference(start: Date, end: Date): number {
  const utcA = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcB = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.abs(Math.round((utcB - utcA) / 86_400_000)) + 1;
}

/**
 * Generates a consistent 42-day (6 rows x 7 columns) calendar grid for the given year & month.
 */
export function buildMonthGrid(
  year: number,
  month: number,
  options?: { weekStartsOn?: 0 | 1; today?: Date }
): CalendarGridCell[] {
  const weekStartsOn = options?.weekStartsOn ?? 1;
  const today = options?.today ? normalizeCalendarDate(options.today) : normalizeCalendarDate(new Date());

  const firstOfMonth = createCalendarDate(year, month, 1);
  const firstDayOfWeek = firstOfMonth.getDay(); // 0 = Sun .. 6 = Sat
  const leadingDays = (firstDayOfWeek - weekStartsOn + 7) % 7;

  const cells: CalendarGridCell[] = [];
  for (let i = 0; i < 42; i++) {
    const dayOffset = i - leadingDays;
    const cellDate = createCalendarDate(year, month, 1 + dayOffset);
    const dow = cellDate.getDay();
    cells.push({
      date: cellDate,
      isoKey: toCalendarIsoKey(cellDate),
      dayNumber: cellDate.getDate(),
      isCurrentMonth: cellDate.getMonth() === firstOfMonth.getMonth(),
      isToday: isSameCalendarDay(cellDate, today),
      isWeekend: dow === 0 || dow === 6,
    });
  }

  return cells;
}

export function formatOriasDate(
  date: Date | null | undefined,
  style: 'short' | 'long' = 'short'
): string {
  if (!date) return '';
  const d = date.getDate();
  const m = date.getMonth();
  const y = date.getFullYear();
  if (style === 'long') {
    const dayName = ORIAS_DAY_NAMES_ID[date.getDay()];
    return `${dayName}, ${d} ${ORIAS_MONTH_NAMES_ID[m]} ${y}`;
  }
  return `${String(d).padStart(2, '0')} ${ORIAS_MONTH_SHORT_ID[m]} ${y}`;
}

export function formatOriasDateRange(range: OriasDateRange): string {
  if (!range.start && !range.end) return '';
  if (range.start && !range.end) return `${formatOriasDate(range.start, 'short')} – ...`;
  if (!range.start && range.end) return formatOriasDate(range.end, 'short');
  if (range.start && range.end) {
    if (isSameCalendarDay(range.start, range.end)) {
      return formatOriasDate(range.start, 'short');
    }
    const lo = compareCalendarDays(range.start, range.end) <= 0 ? range.start : range.end;
    const hi = compareCalendarDays(range.start, range.end) <= 0 ? range.end : range.start;
    return `${formatOriasDate(lo, 'short')} – ${formatOriasDate(hi, 'short')}`;
  }
  return '';
}
