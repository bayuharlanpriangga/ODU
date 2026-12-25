import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';
import {
  doesDropDownBranchContainValue,
  findDropDownOptionPath,
  hasDropDownChildren,
  resolveDropDownLevel,
} from '../../lib/utils/Dropdown/dropdownTree';

export interface OriasDropDownOption {
  value: string;
  label: string;
  /** Optional secondary description line shown inside the dropdown menu */
  description?: string;
  /** Custom leading visual: any ReactNode (SVG logo, icon component, emoji, avatar, etc.) */
  icon?: ReactNode;
  /** Built-in Orias UI icon ID shortcut (e.g. `'spark-prism'`, `'wand'`, `'shield'`) */
  iconId?: string;
  /** Optional image/logo URL rendered inside a clean rounded mini medallion */
  logoSrc?: string;
  /** Accessible alt text for `logoSrc` (defaults to empty decorative string) */
  logoAlt?: string;
  /** Optional color swatch dot (only rendered when explicitly provided) */
  swatch?: string;
  /** Optional trailing compact badge pill */
  badge?: string;
  /** Optional nested sub-options for cascading / drill-down filter groups (drills in instead of closing) */
  children?: readonly OriasDropDownOption[];
}

function renderDropDownLeading(
  opt: OriasDropDownOption | undefined,
  iconSize: number,
  isSelected: boolean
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
        className="w-4.5 h-4.5 rounded-[5px] object-contain shrink-0 border border-[#1A1429]/10 bg-white"
      />
    );
  }
  if (opt.iconId) {
    return (
      <OriasAnimatedIcon
        iconId={opt.iconId}
        size={iconSize}
        variant={isSelected ? 'duotone-ice' : 'duotone-purple'}
        compact
      />
    );
  }
  if (opt.swatch) {
    return (
      <span
        aria-hidden="true"
        className="w-3.5 h-3.5 rounded-full border border-[#1A1429]/18 shadow-[inset_0_1px_2px_rgba(255,255,255,0.75)] shrink-0"
        style={{ backgroundColor: opt.swatch }}
      />
    );
  }
  return null;
}

export interface OriasDropDownProps {
  id?: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
  disabled?: boolean;
  value: string;
  options: readonly OriasDropDownOption[];
  onChange: (nextValue: string) => void;
  ariaLabel?: string;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Stagger option entrance with Orias cascade animation. Defaults to `true`. */
  cascade?: boolean;
  /** Enable an inline crystal search filter inside the dropdown popover. Defaults to `false`. */
  searchable?: boolean;
  /** Placeholder text for the inline search filter when `searchable` is enabled */
  searchPlaceholder?: string;
  /** When selecting a nested child option, show full category trail on the trigger (e.g. `B › B2`). Defaults to `true`. */
  displayPath?: boolean;
  /** Separator used between category levels when `displayPath` is enabled (default `' › '`). */
  pathSeparator?: string;
  /** Optional extra className for the floating options popover */
  popoverClassName?: string;
  containerClassName?: string;
  className?: string;
}

function DrillChevronIcon({ direction, size = 14 }: { direction: 'left' | 'right'; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d={direction === 'right' ? 'M6 3.5L10.5 8L6 12.5' : 'M10 3.5L5.5 8L10 12.5'}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SelectStar({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RequiredSpark({ size = 8 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1L9.9 6.1L15 8L9.9 9.9L8 15L6.1 9.9L1 8L6.1 6.1L8 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * OriasDropDown — 3D Full-HD Floating Crystal Prism Dropdown
 * Portals its sculpted glass popover to document.body (z-[90]) so it NEVER gets
 * clipped by modals or cards. Features a magnetic gliding glass hover/keyboard pill,
 * distinct trigger vs panel visual hierarchy, vertical value-morph transitions,
 * cascading drill-down groups, and optional built-in search filtering.
 */
export function OriasDropDown({
  id,
  label,
  required,
  placeholder,
  disabled = false,
  value,
  options,
  onChange,
  ariaLabel,
  size,
  cascade = true,
  searchable = false,
  searchPlaceholder = 'Cari pilihan...',
  displayPath = true,
  pathSeparator = ' › ',
  popoverClassName = '',
  containerClassName = '',
  className = '',
}: OriasDropDownProps) {
  const resolvedSize = useOriasSize(size);
  const autoId = useId();
  const triggerId = id ?? autoId;

  const [open, setOpen] = useState(false);
  const [burstTick, setBurstTick] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const [placement, setPlacement] = useState<'bottom' | 'top'>('bottom');
  const [drillPath, setDrillPath] = useState<string[]>([]);
  const [levelTick, setLevelTick] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const [pillRect, setPillRect] = useState<{ top: number; height: number } | null>(null);
  const [valueChangeTick, setValueChangeTick] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listContainerRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prevValueRef = useRef<string>(value);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      prevValueRef.current = value;
      setValueChangeTick((n) => n + 1);
    }
  }, [value]);

  const isHierarchical = useMemo(() => hasDropDownChildren(options), [options]);

  const selectedPath = useMemo(
    () => findDropDownOptionPath(options, value),
    [options, value]
  );

  const selected =
    selectedPath && selectedPath.length > 0
      ? selectedPath[selectedPath.length - 1]
      : options[0];

  const triggerLabel =
    displayPath && selectedPath && selectedPath.length > 1
      ? selectedPath.map((node) => node.label).join(pathSeparator)
      : (selected?.label ?? placeholder ?? '');

  const { trail, items: levelItems } = useMemo(
    () => (isHierarchical ? resolveDropDownLevel(options, drillPath) : { trail: [], items: options }),
    [isHierarchical, options, drillPath]
  );

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!searchable || !q) return levelItems;
    return levelItems.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.value.toLowerCase().includes(q) ||
        (opt.description && opt.description.toLowerCase().includes(q))
    );
  }, [levelItems, searchable, searchQuery]);

  const drillInto = useCallback((branchValue: string) => {
    setDrillPath((prev) => [...prev, branchValue]);
    setSearchQuery('');
    setHighlightedIdx(0);
    setLevelTick((t) => t + 1);
  }, []);

  const drillBack = useCallback(() => {
    setDrillPath((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
    setSearchQuery('');
    setHighlightedIdx(0);
    setLevelTick((t) => t + 1);
  }, []);

  const selectOption = useCallback(
    (opt: OriasDropDownOption) => {
      const hasChildren = Boolean(opt.children && opt.children.length > 0);
      if (hasChildren) {
        drillInto(opt.value);
        return;
      }
      onChange(opt.value);
      setOpen(false);
      triggerRef.current?.focus();
    },
    [drillInto, onChange]
  );

  const updateMenuPosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const gap = 8;
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const headerExtra = (trail.length > 0 ? 40 : 0) + (searchable ? 46 : 0);
    const estimatedHeight = Math.min(312, Math.max(1, visibleItems.length) * 42 + 24 + headerExtra);
    const spaceBelow = viewportH - rect.bottom - gap;
    const spaceAbove = rect.top - gap;
    const openUpward = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;

    const maxWidth = Math.max(rect.width, 180);
    const clampedLeft = Math.min(
      Math.max(8, rect.left),
      Math.max(8, viewportW - maxWidth - 8)
    );

    setPlacement(openUpward ? 'top' : 'bottom');

    if (openUpward) {
      setMenuStyle({
        position: 'fixed',
        left: clampedLeft,
        width: rect.width,
        bottom: viewportH - rect.top + gap,
        maxHeight: Math.min(312, Math.max(132, spaceAbove - 8)),
      });
    } else {
      setMenuStyle({
        position: 'fixed',
        left: clampedLeft,
        width: rect.width,
        top: rect.bottom + gap,
        maxHeight: Math.min(312, Math.max(132, spaceBelow - 8)),
      });
    }
  }, [visibleItems.length, trail.length, searchable]);

  useLayoutEffect(() => {
    if (!open) {
      setMenuStyle(null);
      setDrillPath([]);
      setSearchQuery('');
      setHighlightedIdx(null);
      setPillRect(null);
      return;
    }
    updateMenuPosition();
  }, [open, updateMenuPosition]);

  // Focus inline search box cleanly when searchable popover opens
  useEffect(() => {
    if (open && searchable) {
      const idRaf = window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(idRaf);
    }
  }, [open, searchable]);

  // Measure and glide the magnetic glass hover/keyboard pill
  useLayoutEffect(() => {
    if (!open || highlightedIdx === null) {
      setPillRect(null);
      return;
    }
    const targetBtn = optionRefs.current[highlightedIdx];
    const container = listContainerRef.current;
    if (!targetBtn || !container) {
      setPillRect(null);
      return;
    }
    setPillRect({
      top: targetBtn.offsetTop,
      height: targetBtn.offsetHeight,
    });
  }, [open, highlightedIdx, visibleItems, drillPath, levelTick]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const inWrap = wrapRef.current?.contains(target);
      const inMenu = menuRef.current?.contains(target);
      if (!inWrap && !inMenu) {
        setOpen(false);
      }
    };

    const handleWindowKeyDown = (event: KeyboardEvent) => {
      const isTypingInSearch = document.activeElement === searchInputRef.current;

      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (visibleItems.length === 0) return;
        setHighlightedIdx((prev) => {
          if (prev === null) return 0;
          return (prev + 1) % visibleItems.length;
        });
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (visibleItems.length === 0) return;
        setHighlightedIdx((prev) => {
          if (prev === null) return visibleItems.length - 1;
          return (prev - 1 + visibleItems.length) % visibleItems.length;
        });
        return;
      }

      if (event.key === 'ArrowRight' && !isTypingInSearch && highlightedIdx !== null) {
        const opt = visibleItems[highlightedIdx];
        if (opt?.children && opt.children.length > 0) {
          event.preventDefault();
          drillInto(opt.value);
        }
        return;
      }

      if (
        (event.key === 'ArrowLeft' || (event.key === 'Backspace' && !isTypingInSearch)) &&
        drillPath.length > 0
      ) {
        event.preventDefault();
        drillBack();
        return;
      }

      if (event.key === 'Enter' && highlightedIdx !== null) {
        const opt = visibleItems[highlightedIdx];
        if (opt) {
          event.preventDefault();
          selectOption(opt);
        }
      }
    };

    const handleViewportChange = () => {
      updateMenuPosition();
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleWindowKeyDown);
    window.addEventListener('resize', handleViewportChange, { passive: true });
    window.addEventListener('scroll', handleViewportChange, { capture: true, passive: true });

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleWindowKeyDown);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange, true);
    };
  }, [
    open,
    updateMenuPosition,
    drillPath.length,
    drillBack,
    drillInto,
    visibleItems,
    highlightedIdx,
    selectOption,
  ]);

  const handleTriggerKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      setOpen(true);
      setBurstTick((n) => n + 1);
      const currentIdx = visibleItems.findIndex((o) => o.value === value);
      setHighlightedIdx(currentIdx >= 0 ? currentIdx : 0);
    } else if (event.key === 'Enter' || event.key === ' ') {
      if (open && highlightedIdx !== null && visibleItems[highlightedIdx]) {
        event.preventDefault();
        selectOption(visibleItems[highlightedIdx]);
        return;
      }
      event.preventDefault();
      setOpen((prev) => !prev);
      setBurstTick((n) => n + 1);
    }
  };

  const sizeClass =
    resolvedSize === 'sm'
      ? 'h-9 pl-3 pr-10 text-xs font-medium'
      : resolvedSize === 'lg'
        ? 'h-12 pl-4 pr-11 text-base'
        : 'h-11 pl-3.5 pr-11 text-sm';

  const highlightedOpt = highlightedIdx !== null ? visibleItems[highlightedIdx] : undefined;
  const highlightedIsSelected = Boolean(
    highlightedOpt &&
      !(highlightedOpt.children && highlightedOpt.children.length > 0) &&
      highlightedOpt.value === value
  );

  const popover =
    open && menuStyle && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel ?? label}
            data-placement={placement}
            style={menuStyle}
            className={`orias-dropdown-prism z-[90] overflow-hidden ${popoverClassName}`}
          >
            {/* Optional Built-In Crystal Search Bar */}
            {searchable && (
              <div className="px-2 pt-2 pb-1.5 border-b border-[#E8E2FA]/85">
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex"
                  >
                    <OriasAnimatedIcon iconId="search" size={13} variant="duotone-purple" compact />
                  </span>
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setHighlightedIdx(0);
                    }}
                    placeholder={searchPlaceholder}
                    className="w-full h-8 pl-8 pr-7 rounded-[10px] border border-[#DFD7FA] bg-white/90 text-xs text-[#1A1429] placeholder:text-[#8E95AC] focus:outline-none focus:border-[#7A57EA] focus:ring-2 focus:ring-[#93D2FF]/30 transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        searchInputRef.current?.focus();
                      }}
                      aria-label="Bersihkan pencarian"
                      className="orias-input-clear-btn absolute right-1.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 rounded-full inline-flex items-center justify-center cursor-pointer"
                    >
                      <svg width="8" height="8" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M4 4L12 12M12 4L4 12"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            )}

            <OriasScrollArea
              surface="inset"
              edgeInset={10}
              depKey={`${drillPath.join('/')}-${visibleItems.length}-${searchQuery}`}
              viewportClassName="p-2"
              viewportStyle={{
                maxHeight:
                  typeof menuStyle.maxHeight === 'number'
                    ? Math.max(100, menuStyle.maxHeight - (searchable ? 46 : 0))
                    : menuStyle.maxHeight,
              }}
            >
              {/* Optional Drill-Down Back Header (rendered ONLY when inside a nested category) */}
              {trail.length > 0 && (
                <div className="pb-1.5 mb-1.5 border-b border-[#E8E2FA]/85">
                  <button
                    type="button"
                    onClick={drillBack}
                    data-testid="orias-dropdown-back"
                    className={`w-full px-2.5 py-1.5 rounded-[10px] text-left flex items-center gap-2 font-display font-bold text-[#5227CC] bg-[#F5F1FF]/85 hover:bg-[#ECE4FF] transition-colors cursor-pointer ${
                      resolvedSize === 'sm' ? 'text-[11.5px]' : 'text-xs'
                    }`}
                  >
                    <DrillChevronIcon direction="left" size={13} />
                    <span className="truncate">
                      {trail.map((node) => node.label).join(pathSeparator)}
                    </span>
                  </button>
                </div>
              )}

              <div
                ref={listContainerRef}
                key={`level-${drillPath.join('/')}-${levelTick}`}
                onMouseLeave={() => setHighlightedIdx(null)}
                className="relative space-y-1"
              >
                {/* Magnetic Gliding Optical Glass Hover / Keyboard Pill */}
                <div
                  aria-hidden="true"
                  className="orias-dropdown-hover-pill"
                  style={{
                    opacity: pillRect && !highlightedIsSelected ? 1 : 0,
                    height: pillRect ? pillRect.height : 0,
                    transform: pillRect
                      ? `translate3d(0, ${pillRect.top}px, 0)`
                      : 'translate3d(0, 0, 0)',
                  }}
                />

                {visibleItems.length === 0 ? (
                  <div className="px-3 py-4 text-center text-xs text-[#7A819A]">
                    Tidak ada pilihan yang cocok.
                  </div>
                ) : (
                  visibleItems.map((opt, idx) => {
                    const hasChildren = Boolean(opt.children && opt.children.length > 0);
                    const isSelected = !hasChildren && opt.value === value;
                    const branchActive = hasChildren && doesDropDownBranchContainValue(opt, value);

                    return (
                      <button
                        key={opt.value}
                        ref={(el) => {
                          optionRefs.current[idx] = el;
                        }}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        aria-haspopup={hasChildren ? 'listbox' : undefined}
                        onMouseEnter={() => setHighlightedIdx(idx)}
                        onClick={() => selectOption(opt)}
                        style={
                          cascade
                            ? { animationDelay: `${Math.min(idx * 24, 160)}ms` }
                            : undefined
                        }
                        className={`${
                          cascade ? 'orias-dropdown-item-cascade ' : ''
                        }relative z-10 w-full px-3 py-2 rounded-[12px] text-left flex items-center justify-between gap-2.5 transition-colors duration-150 active:scale-[0.985] cursor-pointer ${
                          resolvedSize === 'sm' ? 'text-xs' : 'text-sm'
                        } ${
                          isSelected
                            ? 'orias-dropdown-item-selected font-semibold text-[#1A1429]'
                            : branchActive
                              ? 'border border-[#DDD4FC]/90 bg-[#F8F5FF]/75 font-semibold text-[#1A1429]'
                              : 'border border-transparent font-medium text-[#1A1429]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 min-w-0">
                          {renderDropDownLeading(
                            opt,
                            resolvedSize === 'sm' ? 14 : 15,
                            isSelected || branchActive
                          )}
                          <span className="min-w-0">
                            <span className="block truncate">{opt.label}</span>
                            {opt.description && (
                              <span className="block text-[10.5px] font-normal text-[#6F7894] truncate">
                                {opt.description}
                              </span>
                            )}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          {opt.badge && (
                            <span className="rounded-full bg-[#F3EEFF] border border-[#DDD4FC] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#5227CC]">
                              {opt.badge}
                            </span>
                          )}
                          {hasChildren ? (
                            <span className="inline-flex items-center gap-1 text-[#5227CC]/75">
                              {branchActive && (
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 rounded-full bg-[#5227CC]"
                                />
                              )}
                              <DrillChevronIcon direction="right" size={14} />
                            </span>
                          ) : (
                            isSelected && (
                              <span className="orias-nav-star-land inline-flex shrink-0 drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]">
                                <SelectStar size={12} />
                              </span>
                            )
                          )}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </OriasScrollArea>
          </div>,
          document.body
        )
      : null;

  const labelAlreadyHasAsterisk = Boolean(label && label.trimEnd().endsWith('*'));

  const controlNode = (
    <div
      ref={wrapRef}
      className={`orias-input-wrap relative w-full min-w-0 ${open ? 'orias-input-wrap-open z-40' : ''} ${className}`}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel ?? label}
        onClick={() => {
          if (disabled) return;
          setBurstTick((n) => n + 1);
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`orias-input-prism w-full min-w-0 ${sizeClass} text-left text-[#1A1429] flex items-center justify-between gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
          open ? 'orias-input-prism-open' : ''
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0 overflow-hidden">
          {renderDropDownLeading(selected, resolvedSize === 'sm' ? 14 : 15, true)}
          <span
            key={valueChangeTick > 0 ? `${triggerLabel}-${valueChangeTick}` : 'initial'}
            className={`truncate ${valueChangeTick > 0 ? 'orias-dropdown-value-morph' : ''}`}
          >
            {triggerLabel}
          </span>
        </span>

        {/* 3D Sculpted Crystal Chevron Medallion */}
        <span
          aria-hidden="true"
          className={`orias-dropdown-chevron-gem pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${
            resolvedSize === 'sm' ? 'w-5.5 h-5.5' : 'w-6 h-6'
          } rounded-full inline-flex items-center justify-center ${
            open ? 'rotate-180' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="chevron-down"
            size={resolvedSize === 'sm' ? 12 : 14}
            variant="duotone-purple"
            burstKey={burstTick}
            compact
          />
        </span>
      </button>

      {/* Subtle Clipped Glass Sheen on Focus */}
      <span aria-hidden="true" className="orias-input-sheen" />

      {/* Popping Twinkling Citrine Star when focused or open */}
      <span
        aria-hidden="true"
        className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.52)]"
      >
        <SelectStar size={12} />
      </span>

      {/* Portaled Floating Magical Prism Dropdown Popover */}
      {popover}
    </div>
  );

  if (!label) {
    return controlNode;
  }

  return (
    <div className={`orias-field-group space-y-1.5 ${containerClassName}`}>
      <label
        htmlFor={triggerId}
        className="orias-field-label inline-flex items-center gap-1 text-xs font-semibold text-[#1A1429]"
      >
        <span>{label}</span>
        {required && !labelAlreadyHasAsterisk && (
          <span className="orias-field-required" aria-hidden="true">
            <RequiredSpark size={8} />
          </span>
        )}
      </label>
      {controlNode}
    </div>
  );
}
