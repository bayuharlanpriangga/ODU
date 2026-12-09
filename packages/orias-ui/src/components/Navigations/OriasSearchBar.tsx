import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasSearchBarSize = 'sm' | 'md';
export type OriasSearchBarExpandDirection = 'left' | 'right';

export interface OriasSearchBarProps {
  /** Controlled search query value */
  value?: string;
  /** Default query value when uncontrolled */
  defaultValue?: string;
  /** Fired whenever the search text changes */
  onChange?: (value: string) => void;
  /** Optional Enter-key submit callback */
  onSubmit?: (value: string) => void;
  /** Controlled expanded state */
  expanded?: boolean;
  /** Initial expanded state when uncontrolled (default false = compact icon button) */
  defaultExpanded?: boolean;
  /** Fired when expanded/collapsed state changes */
  onExpandedChange?: (expanded: boolean) => void;
  /** Direction the bar expands visually relative to its container ('left' for right-aligned toolbars, 'right' for left-aligned) */
  expandDirection?: OriasSearchBarExpandDirection;
  /** Compact ('sm' = 36px, default) or standard ('md' = 40px) height */
  size?: OriasSearchBarSize | 'auto';
  /** Tailwind width class applied when expanded */
  expandedWidthClass?: string;
  placeholder?: string;
  ariaLabel?: string;
  openAriaLabel?: string;
  clearAriaLabel?: string;
  disabled?: boolean;
  className?: string;
  testId?: string;
}

/**
 * OriasSearchBar — Signature Orias Expanding Crystal Search Bar
 * - Default collapsed: compact square crystal icon button (only the clean search icon).
 * - Click to expand: springs open horizontally into a 4-color prism input field with auto-focus.
 * - Press Escape, click close (×), or blur while empty to fold smoothly back into the icon button.
 */
export function OriasSearchBar({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  expandDirection = 'left',
  size: rawSize,
  expandedWidthClass = 'w-[228px] sm:w-[264px]',
  placeholder = 'Cari...',
  ariaLabel = 'Pencarian Orias',
  openAriaLabel = 'Buka kolom pencarian',
  clearAriaLabel = 'Tutup dan bersihkan pencarian',
  disabled = false,
  className = '',
  testId = 'orias-search-bar',
}: OriasSearchBarProps) {
  const globalSize = useOriasSize(rawSize as OriasGlobalSize | undefined);
  const size: OriasSearchBarSize = globalSize === 'sm' ? 'sm' : 'md';
  const isValueControlled = value !== undefined;
  const isExpandedControlled = expanded !== undefined;

  const [internalValue, setInternalValue] = useState(defaultValue);
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const [burstKey, setBurstKey] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const inputId = useId();

  const currentValue = isValueControlled ? value : internalValue;
  const baseExpanded = isExpandedControlled ? expanded : internalExpanded;
  const isExpanded = baseExpanded || currentValue.length > 0;

  const setExpandedState = (next: boolean) => {
    if (!isExpandedControlled) {
      setInternalExpanded(next);
    }
    onExpandedChange?.(next);
  };

  const setValueState = (next: string) => {
    if (!isValueControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  useEffect(() => {
    if (isExpanded && !disabled) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 65);
      return () => window.clearTimeout(timer);
    }
  }, [isExpanded, disabled]);

  const handleOpen = () => {
    if (disabled) return;
    setBurstKey((n) => n + 1);
    setExpandedState(true);
  };

  const handleClose = () => {
    setValueState('');
    setExpandedState(false);
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      handleClose();
    } else if (e.key === 'Enter' && onSubmit) {
      onSubmit(currentValue);
    }
  };

  const isSmall = size === 'sm';
  const dimClosed = isSmall ? 'w-9 h-9' : 'w-10 h-10';
  const heightClass = isSmall ? 'h-9' : 'h-10';
  const iconSizeClosed = isSmall ? 16 : 18;
  const iconSizeOpen = isSmall ? 15 : 16;

  return (
    <div
      className={`inline-flex items-center ${
        expandDirection === 'left' ? 'justify-end' : 'justify-start'
      } ${className}`}
    >
      <div
        data-testid={testId}
        data-expanded={isExpanded ? 'true' : 'false'}
        className={`relative ${heightClass} transition-[width] duration-300 ease-[cubic-bezier(0.34,1.3,0.64,1)] ${
          isExpanded ? expandedWidthClass : isSmall ? 'w-9' : 'w-10'
        }`}
      >
        {!isExpanded ? (
          <button
            type="button"
            disabled={disabled}
            data-testid={`${testId}-toggle`}
            aria-label={openAriaLabel}
            aria-expanded={false}
            title={openAriaLabel}
            onClick={handleOpen}
            className={`orias-dropdown-trigger ${dimClosed} rounded-[12px] inline-flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <OriasAnimatedIcon
              iconId="search"
              size={iconSizeClosed}
              variant="duotone-ice"
              burstKey={burstKey}
              compact
            />
          </button>
        ) : (
          <div className={`orias-input-wrap relative w-full ${heightClass}`}>
            <label htmlFor={inputId} className="sr-only">
              {ariaLabel}
            </label>
            <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none inline-flex z-10">
              <OriasAnimatedIcon
                iconId="search"
                size={iconSizeOpen}
                variant="duotone-purple"
                active
                burstKey={burstKey}
                compact
              />
            </span>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              disabled={disabled}
              data-testid={`${testId}-input`}
              value={currentValue}
              onChange={(e) => setValueState(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (!currentValue.trim()) {
                  setExpandedState(false);
                }
              }}
              placeholder={placeholder}
              className={`orias-input-prism w-full ${heightClass} pl-9 pr-8 text-xs font-medium text-[#1A1429] placeholder:text-[#8A91A6]`}
            />
            <button
              type="button"
              data-testid={`${testId}-close`}
              aria-label={clearAriaLabel}
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleClose}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-[8px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] hover:bg-[#EFEAFE] transition-colors cursor-pointer"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M3 3L9 9M9 3L3 9"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
