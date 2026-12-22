import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';
import {
  filterComboboxOptions,
  type OriasComboboxOption,
} from '../../lib/utils/Forms/forms';

export type { OriasComboboxOption };

export interface OriasComboboxProps {
  id?: string;
  label?: string;
  helperText?: string;
  error?: string;
  options: readonly OriasComboboxOption[];
  /** Enable multi-select charm tags mode (default false) */
  multiple?: boolean;
  /** Selected value(s): `string` when single, `string[]` when `multiple` */
  value?: string | readonly string[];
  defaultValue?: string | readonly string[];
  onChange?: (next: string | string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Allow typing a brand new custom option if not found in `options` */
  creatable?: boolean;
  /** Maximum selectable items in `multiple` mode */
  maxSelected?: number;
  /** Show quick clear button when value is non-empty (default true) */
  clearable?: boolean;
  /** Stagger option entrance with Orias cascade animation (default true) */
  cascade?: boolean;
  disabled?: boolean;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  containerClassName?: string;
  className?: string;
  testId?: string;
}

const COMBO_SIZE: Record<
  OriasScaleSize,
  { minH: string; text: string; pad: string; chip: string; optPad: string; iconPx: number }
> = {
  sm: {
    minH: 'min-h-9',
    text: 'text-xs',
    pad: 'px-2.5 py-1',
    chip: 'text-[10.5px] px-2 py-0.5',
    optPad: 'px-3 py-2 text-xs',
    iconPx: 14,
  },
  md: {
    minH: 'min-h-11',
    text: 'text-sm',
    pad: 'px-3 py-1.5',
    chip: 'text-[11.5px] px-2.5 py-0.5',
    optPad: 'px-3 py-2.5 text-sm',
    iconPx: 15,
  },
  lg: {
    minH: 'min-h-12',
    text: 'text-base',
    pad: 'px-3.5 py-2',
    chip: 'text-xs px-3 py-1',
    optPad: 'px-3.5 py-2.5 text-sm',
    iconPx: 16,
  },
};

function StarSpark({ size = 12, color = '#FFD426' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.9 6.1L15.4 8L9.9 9.9L8 15.4L6.1 9.9L0.6 8L6.1 6.1L8 0.6Z"
        fill={color}
        stroke="#E5B800"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Renders any flexible leading visual for an option:
 * custom ReactNode (`icon`) > image logo (`logoSrc`) > Orias icon (`iconId`) > color dot (`swatch`) > none.
 */
function renderOptionVisual(
  opt: OriasComboboxOption | undefined,
  iconSize: number,
  isSelected: boolean,
  compactChip = false
): ReactNode {
  if (!opt) return null;
  if (opt.icon !== undefined && opt.icon !== null) {
    return (
      <span className="inline-flex items-center justify-center shrink-0">
        {opt.icon}
      </span>
    );
  }
  if (opt.logoSrc) {
    return (
      <img
        src={opt.logoSrc}
        alt={opt.logoAlt ?? ''}
        className={`${
          compactChip ? 'w-3.5 h-3.5 rounded-[4px]' : 'w-5 h-5 rounded-[6px]'
        } object-contain shrink-0 border border-[#1A1429]/12 bg-white`}
      />
    );
  }
  if (opt.iconId) {
    return (
      <OriasAnimatedIcon
        iconId={opt.iconId}
        size={compactChip ? Math.max(12, iconSize - 2) : iconSize}
        variant={isSelected ? 'duotone-ice' : 'duotone-purple'}
        compact
      />
    );
  }
  if (opt.swatch) {
    return (
      <span
        aria-hidden="true"
        className={`${
          compactChip ? 'w-2 h-2' : 'w-3.5 h-3.5'
        } rounded-full border border-[#1A1429]/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] shrink-0`}
        style={{ backgroundColor: opt.swatch }}
      />
    );
  }
  return null;
}

/**
 * OriasCombobox — Magical-Playful Searchable Single & Multi-Select Spellbook Selector
 * Supports custom icons, SVG/image logos, Orias built-in icons, optional color swatches,
 * or clean text-only options. Portals its 4-color Orias Prism popup to `document.body`
 * (`z-[90]`) so it never clips inside cards or modals.
 */
export function OriasCombobox({
  id,
  label,
  helperText,
  error,
  options,
  multiple = false,
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = 'Cari atau pilih mantra...',
  searchPlaceholder,
  emptyText = 'Tidak ada pilihan yang cocok ✦',
  creatable = false,
  maxSelected,
  clearable = true,
  cascade = true,
  disabled = false,
  size,
  containerClassName = '',
  className = '',
  testId = 'orias-combobox',
}: OriasComboboxProps) {
  const resolvedSize = useOriasSize(size);
  const sz = COMBO_SIZE[resolvedSize];
  const autoId = useId();
  const inputId = id ?? autoId;
  const listboxId = `${inputId}-listbox`;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  const isControlled = controlledValue !== undefined;
  const [internalSingle, setInternalSingle] = useState<string>(
    typeof defaultValue === 'string' ? defaultValue : ''
  );
  const [internalMulti, setInternalMulti] = useState<string[]>(
    Array.isArray(defaultValue) ? [...defaultValue] : []
  );

  const selectedValues: string[] = useMemo(() => {
    if (multiple) {
      if (isControlled) {
        return Array.isArray(controlledValue) ? [...controlledValue] : [];
      }
      return internalMulti;
    }
    const v = isControlled
      ? typeof controlledValue === 'string'
        ? controlledValue
        : ''
      : internalSingle;
    return v ? [v] : [];
  }, [multiple, isControlled, controlledValue, internalMulti, internalSingle]);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const controlRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(
    () => filterComboboxOptions(options, query),
    [options, query]
  );

  const canCreate = useMemo(() => {
    if (!creatable) return false;
    const trimmed = query.trim();
    if (!trimmed) return false;
    const lower = trimmed.toLowerCase();
    return (
      !options.some(
        (o) => o.label.toLowerCase() === lower || o.value.toLowerCase() === lower
      ) && !selectedValues.some((v) => v.toLowerCase() === lower)
    );
  }, [creatable, query, options, selectedValues]);

  const updateMenuPosition = useCallback(() => {
    const el = controlRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const gap = 8;
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const estimatedHeight = Math.min(280, Math.max(96, (filtered.length + (canCreate ? 1 : 0)) * 48 + 26));
    const spaceBelow = viewportH - rect.bottom - gap;
    const spaceAbove = rect.top - gap;
    const openUpward = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;

    const width = Math.max(rect.width, 204);
    const left = Math.min(
      Math.max(8, rect.left),
      Math.max(8, viewportW - width - 8)
    );

    if (openUpward) {
      setMenuStyle({
        position: 'fixed',
        left,
        width,
        bottom: viewportH - rect.top + gap,
      });
    } else {
      setMenuStyle({
        position: 'fixed',
        left,
        width,
        top: rect.bottom + gap,
      });
    }
  }, [filtered.length, canCreate]);

  useLayoutEffect(() => {
    if (!open) {
      setMenuStyle(null);
      return;
    }
    updateMenuPosition();
  }, [open, selectedValues.length, updateMenuPosition]);

  useEffect(() => {
    if (!open) return;
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inRoot = rootRef.current?.contains(target);
      const inMenu = menuRef.current?.contains(target);
      if (!inRoot && !inMenu) {
        setOpen(false);
        setQuery('');
      }
    };
    const onReposition = () => updateMenuPosition();
    document.addEventListener('mousedown', onDocDown);
    window.addEventListener('scroll', onReposition, true);
    window.addEventListener('resize', onReposition);
    return () => {
      document.removeEventListener('mousedown', onDocDown);
      window.removeEventListener('scroll', onReposition, true);
      window.removeEventListener('resize', onReposition);
    };
  }, [open, updateMenuPosition]);

  useEffect(() => {
    setHighlightIdx(0);
  }, [query, open]);

  const commitSelection = (nextList: string[]) => {
    if (multiple) {
      if (!isControlled) setInternalMulti(nextList);
      onChange?.(nextList);
    } else {
      const nextVal = nextList[0] ?? '';
      if (!isControlled) setInternalSingle(nextVal);
      onChange?.(nextVal);
    }
  };

  const toggleOption = (val: string) => {
    if (disabled) return;
    if (multiple) {
      if (selectedValues.includes(val)) {
        commitSelection(selectedValues.filter((item) => item !== val));
      } else {
        if (maxSelected !== undefined && selectedValues.length >= maxSelected) {
          return;
        }
        commitSelection([...selectedValues, val]);
      }
      setQuery('');
      inputRef.current?.focus();
    } else {
      commitSelection([val]);
      setQuery('');
      setOpen(false);
    }
  };

  const handleRemoveChip = (val: string) => {
    if (disabled) return;
    commitSelection(selectedValues.filter((item) => item !== val));
  };

  const handleClear = () => {
    if (disabled) return;
    commitSelection([]);
    setQuery('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    const totalCount = filtered.length + (canCreate ? 1 : 0);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      else if (totalCount > 0) setHighlightIdx((i) => (i + 1) % totalCount);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) setOpen(true);
      else if (totalCount > 0) setHighlightIdx((i) => (i - 1 + totalCount) % totalCount);
    } else if (e.key === 'Enter') {
      if (!open) {
        setOpen(true);
        return;
      }
      e.preventDefault();
      if (highlightIdx < filtered.length) {
        const opt = filtered[highlightIdx];
        if (opt && !opt.disabled) toggleOption(opt.value);
      } else if (canCreate) {
        toggleOption(query.trim());
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
      setQuery('');
    } else if (e.key === 'Backspace' && !query && multiple && selectedValues.length > 0) {
      handleRemoveChip(selectedValues[selectedValues.length - 1]);
    }
  };

  const resolveOptionMeta = (val: string): OriasComboboxOption =>
    options.find((o) => o.value === val) ?? { value: val, label: val };

  const singleSelectedMeta =
    !multiple && selectedValues[0] ? resolveOptionMeta(selectedValues[0]) : null;
  const singleLeadVisual =
    !open && singleSelectedMeta
      ? renderOptionVisual(singleSelectedMeta, sz.iconPx, true)
      : null;

  return (
    <div ref={rootRef} className={`space-y-1.5 ${containerClassName}`} data-testid={testId}>
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[#1A1429]">
          {label}
        </label>
      )}

      <div className={`orias-input-wrap relative ${open ? 'orias-input-wrap-open' : ''}`}>
        <div
          ref={controlRef}
          onClick={() => {
            if (!disabled) {
              setOpen(true);
              inputRef.current?.focus();
            }
          }}
          className={`orias-input-prism relative flex flex-wrap items-center gap-1.5 w-full ${sz.minH} ${sz.pad} cursor-text transition-all ${
            open ? 'orias-input-prism-open' : ''
          } ${error ? 'border-[#FB7185]' : ''} ${
            disabled ? 'opacity-60 cursor-not-allowed bg-[#F3F5FA]' : ''
          } ${className}`}
        >
          {/* Leading Slot: Selected Item's Icon/Logo when Closed, or Enchanted Wand-Search when Open/Searching */}
          {singleLeadVisual ? (
            <span className="inline-flex items-center justify-center shrink-0 pl-0.5">
              {singleLeadVisual}
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center text-[#5227CC] shrink-0 pl-0.5"
            >
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <circle cx="8.5" cy="8.5" r="5.2" stroke="currentColor" strokeWidth="1.8" />
                <path
                  d="M12.6 12.6L17 17"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M8.5 5.4L9.2 7.5L11.3 8.2L9.2 8.9L8.5 11L7.8 8.9L5.7 8.2L7.8 7.5Z"
                  fill="#FFD426"
                />
              </svg>
            </span>
          )}

          {/* Multi-Select Playful Crystal Charm Chips (Supports Icon / Logo / Swatch / Plain Text!) */}
          {multiple &&
            selectedValues.map((val) => {
              const meta = resolveOptionMeta(val);
              const chipVisual = renderOptionVisual(meta, sz.iconPx, true, true);
              return (
                <span
                  key={val}
                  data-testid={`${testId}-chip-${val}`}
                  className={`inline-flex items-center gap-1.5 rounded-full border border-[#5227CC]/30 bg-gradient-to-r from-[#F6F1FF] via-[#EFF7FF] to-[#FFFCE8] text-[#1A1429] font-display font-bold shadow-[0_2px_0_rgba(82,39,204,0.18)] ${sz.chip}`}
                >
                  {chipVisual}
                  <span className="truncate max-w-[140px]">{meta.label}</span>
                  {!disabled && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveChip(val);
                      }}
                      aria-label={`Hapus ${meta.label}`}
                      className="w-3.5 h-3.5 rounded-full hover:bg-[#5227CC] hover:text-white text-[#5227CC] inline-flex items-center justify-center text-[10px] leading-none transition-colors cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </span>
              );
            })}

          {/* Search Input */}
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={descId}
            disabled={disabled}
            value={
              open
                ? query
                : !multiple && singleSelectedMeta
                  ? singleSelectedMeta.label
                  : query
            }
            onFocus={() => {
              if (!disabled) setOpen(true);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!open) setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              multiple && selectedValues.length > 0
                ? searchPlaceholder ?? 'Tambah lagi...'
                : placeholder
            }
            className={`flex-1 min-w-[72px] bg-transparent ${sz.text} font-medium text-[#1A1429] placeholder:text-[#8A94AC] focus:outline-none py-0.5`}
          />

          {/* Right Controls: Clear + Orias Animated Chevron */}
          <div className="inline-flex items-center gap-1 shrink-0 ml-auto">
            {clearable && selectedValues.length > 0 && !disabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
                aria-label="Bersihkan pilihan"
                className="w-5 h-5 rounded-full hover:bg-[#F3EEFF] text-[#8A94AC] hover:text-[#5227CC] inline-flex items-center justify-center text-xs transition-colors cursor-pointer"
              >
                ×
              </button>
            )}
            <span
              aria-hidden="true"
              className={`inline-flex items-center justify-center transition-transform duration-200 ${
                open ? 'rotate-180' : ''
              }`}
            >
              <OriasAnimatedIcon
                iconId="chevron-down"
                size={resolvedSize === 'sm' ? 14 : 15}
                variant="duotone-purple"
                compact
              />
            </span>
          </div>
        </div>

        {/* Popping Citrine Focus Star */}
        <span
          aria-hidden="true"
          className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.5)]"
        >
          <StarSpark size={12} />
        </span>

        {/* Enchanted 4-Color Orias Prism Popover (Portaled to document.body at z-[90]!) */}
        {open &&
          !disabled &&
          menuStyle &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={menuRef}
              id={listboxId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              data-testid={`${testId}-listbox`}
              style={menuStyle}
              className="orias-dropdown-prism z-[90] overflow-hidden"
            >
              <OriasScrollArea
                surface="inset"
                edgeInset={8}
                depKey={filtered.length}
                viewportClassName="max-h-60 p-2 space-y-1"
              >
                {filtered.length === 0 && !canCreate ? (
                  <div className="px-3 py-5 text-center space-y-1.5">
                    <span className="inline-flex justify-center">
                      <StarSpark size={16} />
                    </span>
                    <p className="text-xs font-medium text-[#6F7894]">{emptyText}</p>
                  </div>
                ) : (
                  <>
                    {filtered.map((opt, idx) => {
                      const isSelected = selectedValues.includes(opt.value);
                      const isHighlighted = idx === highlightIdx;
                      const limitReached =
                        multiple &&
                        !isSelected &&
                        maxSelected !== undefined &&
                        selectedValues.length >= maxSelected;
                      const leadingVisual = renderOptionVisual(opt, sz.iconPx, isSelected);

                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          disabled={opt.disabled || limitReached}
                          onMouseEnter={() => setHighlightIdx(idx)}
                          onClick={() => toggleOption(opt.value)}
                          style={
                            cascade
                              ? { animationDelay: `${Math.min(idx * 24, 160)}ms` }
                              : undefined
                          }
                          className={`${
                            cascade ? 'orias-dropdown-item-cascade ' : ''
                          }w-full rounded-[12px] ${sz.optPad} flex items-center justify-between gap-2.5 text-left transition-all duration-150 active:scale-[0.985] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            isSelected
                              ? 'orias-nav-active font-bold text-[#1A1429]'
                              : isHighlighted
                                ? 'border border-[#D9CEFA]/75 bg-[#EFEAFE]/65 font-medium text-[#1A1429]'
                                : 'border border-transparent font-medium text-[#1A1429] hover:bg-[#EFEAFE]/55'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {leadingVisual}
                            <div className="min-w-0">
                              <p className="truncate leading-snug">{opt.label}</p>
                              {opt.description && (
                                <p className="text-[10.5px] font-normal text-[#6F7894] truncate">
                                  {opt.description}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="inline-flex items-center gap-1.5 shrink-0">
                            {opt.badge && (
                              <span className="rounded-full bg-white/85 border border-[#DDD4FC] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#5227CC]">
                                {opt.badge}
                              </span>
                            )}
                            {isSelected && (
                              <span className="orias-nav-star-land inline-flex shrink-0">
                                <StarSpark size={12} />
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}

                    {canCreate && (
                      <button
                        type="button"
                        onMouseEnter={() => setHighlightIdx(filtered.length)}
                        onClick={() => toggleOption(query.trim())}
                        className={`w-full rounded-[12px] ${sz.optPad} flex items-center gap-2 text-left font-bold text-[#5227CC] border border-dashed border-[#5227CC]/35 cursor-pointer ${
                          highlightIdx === filtered.length
                            ? 'bg-[#F4EEFF]'
                            : 'hover:bg-[#F4EEFF]/70'
                        }`}
                      >
                        <StarSpark size={12} />
                        <span>Buat &ldquo;{query.trim()}&rdquo;</span>
                      </button>
                    )}
                  </>
                )}
              </OriasScrollArea>

              {multiple && maxSelected !== undefined && (
                <div className="px-3 py-1.5 border-t border-[#E6ECF8] bg-gradient-to-r from-[#F9F6FF] via-[#F4FAFF] to-[#FFFDF0] flex items-center justify-between text-[10px] font-mono font-bold text-[#5227CC]">
                  <span>Terpilih: {selectedValues.length} / {maxSelected}</span>
                  <span>✦ Multi-Pilih</span>
                </div>
              )}
            </div>,
            document.body
          )}
      </div>

      {error ? (
        <p id={descId} role="alert" className="text-[11px] font-medium text-[#BE123C]">
          {error}
        </p>
      ) : helperText ? (
        <p id={descId} className="text-[11px] text-[#545A6E]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
