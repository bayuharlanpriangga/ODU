import {
  useCallback,
  useEffect,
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
        className="w-3.5 h-3.5 rounded-full border border-[#1A1429]/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] shrink-0"
        style={{ backgroundColor: opt.swatch }}
      />
    );
  }
  return null;
}

export interface OriasDropDownProps {
  id?: string;
  value: string;
  options: readonly OriasDropDownOption[];
  onChange: (nextValue: string) => void;
  ariaLabel?: string;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Stagger option entrance with Orias cascade animation. Defaults to `true`. */
  cascade?: boolean;
  /** When selecting a nested child option, show full category trail on the trigger (e.g. `B › B2`). Defaults to `true`. */
  displayPath?: boolean;
  /** Separator used between category levels when `displayPath` is enabled (default `' › '`). */
  pathSeparator?: string;
  /** Optional extra className for the floating options popover */
  popoverClassName?: string;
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

/**
 * OriasDropDown — Custom Magical & Playful Prism Dropdown
 * Portals its floating rounded crystal popover to document.body (z-[90]) so it
 * NEVER gets clipped by modals, scroll containers, or neighboring section cards.
 */
export function OriasDropDown({
  id,
  value,
  options,
  onChange,
  ariaLabel,
  size,
  cascade = true,
  displayPath = true,
  pathSeparator = ' › ',
  popoverClassName = '',
  className = '',
}: OriasDropDownProps) {
  const resolvedSize = useOriasSize(size);
  const [open, setOpen] = useState(false);
  const [burstTick, setBurstTick] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const [drillPath, setDrillPath] = useState<string[]>([]);
  const [levelTick, setLevelTick] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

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
      : (selected?.label ?? '');

  const { trail, items: visibleItems } = useMemo(
    () => (isHierarchical ? resolveDropDownLevel(options, drillPath) : { trail: [], items: options }),
    [isHierarchical, options, drillPath]
  );

  const drillInto = (branchValue: string) => {
    setDrillPath((prev) => [...prev, branchValue]);
    setLevelTick((t) => t + 1);
  };

  const drillBack = useCallback(() => {
    setDrillPath((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
    setLevelTick((t) => t + 1);
  }, []);

  const updateMenuPosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const gap = 8;
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const headerExtra = trail.length > 0 ? 40 : 0;
    const estimatedHeight = Math.min(276, visibleItems.length * 42 + 20 + headerExtra);
    const spaceBelow = viewportH - rect.bottom - gap;
    const spaceAbove = rect.top - gap;
    const openUpward = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;

    const maxWidth = Math.max(rect.width, 180);
    const clampedLeft = Math.min(
      Math.max(8, rect.left),
      Math.max(8, viewportW - maxWidth - 8)
    );

    if (openUpward) {
      setMenuStyle({
        position: 'fixed',
        left: clampedLeft,
        width: rect.width,
        bottom: viewportH - rect.top + gap,
        maxHeight: Math.min(276, Math.max(120, spaceAbove - 8)),
      });
    } else {
      setMenuStyle({
        position: 'fixed',
        left: clampedLeft,
        width: rect.width,
        top: rect.bottom + gap,
        maxHeight: Math.min(276, Math.max(120, spaceBelow - 8)),
      });
    }
  }, [visibleItems.length, trail.length]);

  useLayoutEffect(() => {
    if (!open) {
      setMenuStyle(null);
      setDrillPath([]);
      return;
    }
    updateMenuPosition();
  }, [open, updateMenuPosition]);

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

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      } else if ((event.key === 'ArrowLeft' || event.key === 'Backspace') && drillPath.length > 0) {
        event.preventDefault();
        drillBack();
      }
    };

    const handleViewportChange = () => {
      updateMenuPosition();
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleViewportChange, { passive: true });
    window.addEventListener('scroll', handleViewportChange, { capture: true, passive: true });

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange, true);
    };
  }, [open, updateMenuPosition, drillPath.length, drillBack]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      if (!isHierarchical) {
        const idx = options.findIndex((o) => o.value === value);
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        const next = options[(idx + delta + options.length) % options.length];
        if (next) onChange(next.value);
      }
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((prev) => !prev);
      setBurstTick((n) => n + 1);
    }
  };

  const sizeClass =
    resolvedSize === 'sm'
      ? 'h-9 pl-3 pr-9 text-xs font-medium'
      : resolvedSize === 'lg'
      ? 'h-12 pl-4 pr-10 text-base'
      : 'h-11 pl-3.5 pr-10 text-sm';

  const popover =
    open && menuStyle && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel}
            style={menuStyle}
            className={`orias-dropdown-prism z-[90] overflow-hidden ${popoverClassName}`}
          >
            <OriasScrollArea
              surface="inset"
              edgeInset={10}
              depKey={`${drillPath.join('/')}-${visibleItems.length}`}
              viewportClassName="p-2 space-y-1"
              viewportStyle={{ maxHeight: menuStyle.maxHeight }}
            >
            {/* Optional Drill-Down Back Header (rendered ONLY when inside a nested category) */}
            {trail.length > 0 && (
              <div className="pb-1 mb-1 border-b border-[#E5ECF7]">
                <button
                  type="button"
                  onClick={drillBack}
                  data-testid="orias-dropdown-back"
                  className={`w-full px-2.5 py-1.5 rounded-[10px] text-left flex items-center gap-2 font-display font-bold text-[#5227CC] bg-[#F5F1FF]/75 hover:bg-[#ECE4FF] transition-colors cursor-pointer ${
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

            <div key={`level-${drillPath.join('/')}-${levelTick}`} className="space-y-1">
              {visibleItems.map((opt, idx) => {
                const hasChildren = Boolean(opt.children && opt.children.length > 0);
                const isSelected = !hasChildren && opt.value === value;
                const branchActive = hasChildren && doesDropDownBranchContainValue(opt, value);

                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    aria-haspopup={hasChildren ? 'listbox' : undefined}
                    onClick={() => {
                      if (hasChildren) {
                        drillInto(opt.value);
                        return;
                      }
                      onChange(opt.value);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    style={
                      cascade
                        ? { animationDelay: `${Math.min(idx * 26, 180)}ms` }
                        : undefined
                    }
                    className={`${
                      cascade ? 'orias-dropdown-item-cascade ' : ''
                    }w-full px-3 py-2 rounded-[12px] text-left flex items-center justify-between gap-2.5 transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                      resolvedSize === 'sm' ? 'text-xs' : 'text-sm'
                    } ${
                      isSelected
                        ? 'orias-nav-active font-semibold text-[#1A1429]'
                        : branchActive
                          ? 'border border-[#DDD4FC] bg-[#F8F5FF]/90 font-semibold text-[#1A1429] hover:bg-[#EFEAFE]/75'
                          : 'border border-transparent font-medium text-[#1A1429] hover:bg-[#EFEAFE]/55'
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
                          <span className="orias-nav-star-land inline-flex shrink-0">
                            <SelectStar size={12} />
                          </span>
                        )
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            </OriasScrollArea>
          </div>,
          document.body
        )
      : null;

  return (
    <div
      ref={wrapRef}
      className={`orias-input-wrap relative w-full min-w-0 ${open ? 'orias-input-wrap-open z-40' : ''} ${className}`}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => {
          setBurstTick((n) => n + 1);
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleKeyDown}
        className={`orias-input-prism w-full min-w-0 ${sizeClass} text-left text-[#1A1429] flex items-center justify-between gap-2 cursor-pointer ${
          open ? 'orias-input-prism-open' : ''
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          {renderDropDownLeading(selected, resolvedSize === 'sm' ? 14 : 15, true)}
          <span className="truncate">{triggerLabel}</span>
        </span>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 inline-flex transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="chevron-down"
            size={resolvedSize === 'sm' ? 14 : 16}
            variant="duotone-purple"
            burstKey={burstTick}
            compact
          />
        </span>
      </button>

      {/* Popping Twinkling Citrine Star when focused or open */}
      <span
        aria-hidden="true"
        className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.5)]"
      >
        <SelectStar size={12} />
      </span>

      {/* Portaled Floating Magical Prism Dropdown Popover */}
      {popover}
    </div>
  );
}
