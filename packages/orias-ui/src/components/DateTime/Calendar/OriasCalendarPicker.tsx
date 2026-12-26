import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { OriasCalendar, type OriasCalendarEvent, type OriasCalendarSize } from './OriasCalendar';
import { OriasSvgIcon } from '../../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../../lib/context/OriasProvider';
import {
  createCalendarDate,
  formatOriasDate,
  formatOriasDateRange,
  normalizeCalendarDate,
  type OriasDateRange,
} from '../../../lib/utils/DateTime/calendar';

export interface OriasCalendarRangePreset {
  id: string;
  label: string;
  getRange: () => OriasDateRange;
}

export interface OriasCalendarPickerProps {
  mode?: 'single' | 'range';
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  rangeValue?: OriasDateRange;
  onRangeChange?: (range: OriasDateRange) => void;
  placeholder?: string;
  label?: string;
  minDate?: Date | null;
  maxDate?: Date | null;
  weekStartsOn?: 0 | 1;
  events?: readonly OriasCalendarEvent[];
  presets?: readonly OriasCalendarRangePreset[];
  clearable?: boolean;
  disabled?: boolean;
  /** Size preset for trigger and calendar popover ('sm' default, 'md', 'lg', or 'auto') */
  size?: OriasGlobalSize;
  /** Optional independent size override for the floating OriasCalendar */
  calendarSize?: OriasGlobalSize;
  /** Optional extra className for the floating popover container */
  popoverClassName?: string;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

/** Backwards-compatible aliases */
export type OriasDateRangePreset = OriasCalendarRangePreset;
export type OriasDatePickerProps = OriasCalendarPickerProps;

const DATE_PICKER_TRIGGER_CFG: Record<
  OriasCalendarSize,
  {
    triggerHeight: string;
    iconSize: number;
    textSize: string;
    popoverPad: string;
    estWidth: number;
    estHeight: number;
  }
> = {
  sm: {
    triggerHeight: 'h-9 px-2.5 rounded-[10px]',
    iconSize: 15,
    textSize: 'text-xs',
    popoverPad: 'p-2.5',
    estWidth: 268,
    estHeight: 336,
  },
  md: {
    triggerHeight: 'h-10 px-3 rounded-[12px]',
    iconSize: 17,
    textSize: 'text-xs',
    popoverPad: 'p-3',
    estWidth: 308,
    estHeight: 386,
  },
  lg: {
    triggerHeight: 'h-12 px-3.5 rounded-[12px]',
    iconSize: 18,
    textSize: 'text-sm',
    popoverPad: 'p-3.5',
    estWidth: 340,
    estHeight: 444,
  },
};

export const DEFAULT_ORIAS_RANGE_PRESETS: OriasDateRangePreset[] = [
  {
    id: 'today',
    label: 'Hari Ini',
    getRange: () => {
      const today = normalizeCalendarDate(new Date());
      return { start: today, end: today };
    },
  },
  {
    id: 'last-7',
    label: '7 Hari Terakhir',
    getRange: () => {
      const end = normalizeCalendarDate(new Date());
      const start = createCalendarDate(end.getFullYear(), end.getMonth(), end.getDate() - 6);
      return { start, end };
    },
  },
  {
    id: 'last-30',
    label: '30 Hari Terakhir',
    getRange: () => {
      const end = normalizeCalendarDate(new Date());
      const start = createCalendarDate(end.getFullYear(), end.getMonth(), end.getDate() - 29);
      return { start, end };
    },
  },
  {
    id: 'this-month',
    label: 'Bulan Ini',
    getRange: () => {
      const now = normalizeCalendarDate(new Date());
      const start = createCalendarDate(now.getFullYear(), now.getMonth(), 1);
      const end = createCalendarDate(now.getFullYear(), now.getMonth() + 1, 0);
      return { start, end };
    },
  },
];

/**
 * OriasCalendarPicker — 3D Crystal Input Trigger + Floating Portal OriasCalendar
 * - Supports single date (`mode="single"`) or analytics date-range (`mode="range"`) with quick presets
 * - Auto-positions above or below trigger inside viewport via createPortal
 */
export function OriasCalendarPicker({
  mode = 'single',
  value = null,
  onChange,
  rangeValue = { start: null, end: null },
  onRangeChange,
  placeholder,
  label,
  minDate = null,
  maxDate = null,
  weekStartsOn = 1,
  events = [],
  presets,
  clearable = true,
  disabled = false,
  size,
  calendarSize,
  popoverClassName = '',
  ariaLabel,
  className = '',
  testId = 'orias-date-picker',
}: OriasCalendarPickerProps) {
  const uid = useId();
  const resolvedTriggerSize = useOriasSize(size);
  const resolvedCalSize = useOriasSize(calendarSize ?? size);
  const triggerCfg = DATE_PICKER_TRIGGER_CFG[resolvedTriggerSize];
  const calCfg = DATE_PICKER_TRIGGER_CFG[resolvedCalSize];
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
  }>({ top: 0, left: 0 });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const effectivePresets =
    mode === 'range' ? presets ?? DEFAULT_ORIAS_RANGE_PRESETS : [];

  const displayText =
    mode === 'single'
      ? formatOriasDate(value, 'short')
      : formatOriasDateRange(rangeValue);

  const resolvedPlaceholder =
    placeholder ?? (mode === 'range' ? 'Pilih rentang tanggal...' : 'Pilih tanggal...');

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const popEl = popoverRef.current;
    const estW = effectivePresets.length > 0 ? calCfg.estWidth + 162 : calCfg.estWidth;
    const popW = popEl ? popEl.offsetWidth : Math.min(estW, window.innerWidth - 24);
    const popH = popEl ? popEl.offsetHeight : calCfg.estHeight;
    const pad = 12;
    const gap = 10;

    const spaceBelow = window.innerHeight - rect.bottom - gap - pad;
    const spaceAbove = rect.top - gap - pad;
    let top: number;
    if (spaceBelow >= popH) {
      top = rect.bottom + gap;
    } else if (spaceAbove >= popH) {
      top = rect.top - popH - gap;
    } else {
      // Neither side fits cleanly: clamp strictly inside viewport so popover is never cut off
      top = Math.max(pad, Math.min(rect.bottom + gap, window.innerHeight - popH - pad));
    }

    const clampedW = Math.min(popW, window.innerWidth - pad * 2);
    const left =
      window.innerWidth < 640
        ? Math.max(pad, Math.round((window.innerWidth - clampedW) / 2))
        : Math.max(pad, Math.min(rect.left, window.innerWidth - clampedW - pad));
    setCoords({ top, left });
  }, [effectivePresets.length, calCfg.estWidth, calCfg.estHeight]);

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handleReposition = () => updatePosition();

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, updatePosition]);

  const handleSingleChange = (next: Date | null) => {
    onChange?.(next);
    if (next) setOpen(false);
  };

  const handleRangeChange = (next: OriasDateRange) => {
    onRangeChange?.(next);
    if (next.start && next.end) setOpen(false);
  };

  const handlePresetClick = (preset: OriasDateRangePreset) => {
    onRangeChange?.(preset.getRange());
    setOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (mode === 'single') onChange?.(null);
    else onRangeChange?.({ start: null, end: null });
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={`orias-dp-${uid}`}
          className="block text-xs font-semibold text-[#1A1429] mb-1.5"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center w-full">
        <button
          id={`orias-dp-${uid}`}
          ref={triggerRef}
          type="button"
          disabled={disabled}
          data-testid={`${testId}-trigger`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={ariaLabel ?? label ?? resolvedPlaceholder}
          onClick={() => !disabled && setOpen((v) => !v)}
          className={`orias-dropdown-trigger ${
            open ? 'orias-dropdown-trigger-open' : ''
          } w-full ${triggerCfg.triggerHeight} flex items-center justify-between gap-2.5 text-left transition-all duration-150 ${
            disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          <span
            className={`inline-flex items-center gap-2 min-w-0 ${
              clearable && displayText && !disabled ? 'pr-7' : ''
            }`}
          >
            <OriasSvgIcon
              id="calendar"
              size={triggerCfg.iconSize}
              variant={open || displayText ? 'duotone-ice' : 'duotone-purple'}
            />
            <span
              data-testid={`${testId}-value`}
              className={`font-mono ${triggerCfg.textSize} tabular-nums truncate ${
                displayText ? 'font-semibold text-[#1A1429]' : 'text-[#646B82]'
              }`}
            >
              {displayText || resolvedPlaceholder}
            </span>
          </span>

          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`shrink-0 text-[#545A6E] transition-transform duration-200 ${
              open ? 'rotate-180 text-[#5227CC]' : ''
            }`}
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {clearable && displayText && !disabled && (
          <button
            type="button"
            data-testid={`${testId}-clear`}
            aria-label="Hapus tanggal terpilih"
            onClick={handleClear}
            className="absolute right-9 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-md flex items-center justify-center text-[#646B82] hover:bg-[#F1ECFE] hover:text-[#5227CC] transition-colors cursor-pointer"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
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

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={ariaLabel ?? label ?? 'Pemilih tanggal Orias'}
            data-testid={`${testId}-popover`}
            data-size={resolvedCalSize}
            className={`orias-almanac-floating-popover orias-cal-pop-bloom fixed z-[90] max-w-[calc(100vw-24px)] overflow-visible ${popoverClassName}`}
            style={{
              top: coords.top,
              left: coords.left,
            }}
          >
            <div className="flex flex-col sm:flex-row gap-2.5 items-start">
              {effectivePresets.length > 0 && (
                <div className="orias-calendar-shell orias-calendar-popover p-2.5 sm:w-38 sm:mt-3 flex sm:flex-col flex-wrap gap-1.5 justify-start shrink-0">
                  <span className="hidden sm:block font-mono text-[10px] font-bold uppercase tracking-wider text-[#7A849E] px-2 pb-1">
                    Pintasan Cepat
                  </span>
                  {effectivePresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      data-testid={`${testId}-preset-${preset.id}`}
                      onClick={() => handlePresetClick(preset)}
                      className="orias-cal-preset-btn px-2.5 py-2 rounded-[11px] text-xs font-semibold text-[#1A1429] text-left cursor-pointer whitespace-nowrap"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}

              <OriasCalendar
                mode={mode}
                value={value}
                onChange={handleSingleChange}
                rangeValue={rangeValue}
                onRangeChange={handleRangeChange}
                minDate={minDate}
                maxDate={maxDate}
                weekStartsOn={weekStartsOn}
                events={events}
                clearable={clearable}
                size={resolvedCalSize}
                testId={`${testId}-calendar`}
                className="shrink-0"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

/** Backwards-compatible alias */
export const OriasDatePicker = OriasCalendarPicker;
