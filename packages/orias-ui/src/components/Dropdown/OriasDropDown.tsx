import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export interface OriasDropDownOption {
  value: string;
  label: string;
  swatch?: string;
  iconId?: string;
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
  /** Optional extra className for the floating options popover */
  popoverClassName?: string;
  className?: string;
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
  popoverClassName = '',
  className = '',
}: OriasDropDownProps) {
  const resolvedSize = useOriasSize(size);
  const [open, setOpen] = useState(false);
  const [burstTick, setBurstTick] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  const updateMenuPosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const gap = 8;
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const estimatedHeight = Math.min(256, options.length * 42 + 20);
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
        maxHeight: Math.min(256, Math.max(120, spaceAbove - 8)),
      });
    } else {
      setMenuStyle({
        position: 'fixed',
        left: clampedLeft,
        width: rect.width,
        top: rect.bottom + gap,
        maxHeight: Math.min(256, Math.max(120, spaceBelow - 8)),
      });
    }
  }, [options.length]);

  useLayoutEffect(() => {
    if (!open) {
      setMenuStyle(null);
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
  }, [open, updateMenuPosition]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const idx = options.findIndex((o) => o.value === value);
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const next = options[(idx + delta + options.length) % options.length];
      if (next) onChange(next.value);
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
            className={`orias-dropdown-prism z-[90] p-2 space-y-1 overflow-y-auto ${popoverClassName}`}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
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
                      : 'border border-transparent font-medium text-[#1A1429] hover:bg-[#EFEAFE]/55'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    {opt.swatch && (
                      <span
                        aria-hidden="true"
                        className="w-3.5 h-3.5 rounded-full border border-[#1A1429]/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] shrink-0"
                        style={{ backgroundColor: opt.swatch }}
                      />
                    )}
                    {opt.iconId && (
                      <OriasAnimatedIcon
                        iconId={opt.iconId}
                        size={resolvedSize === 'sm' ? 14 : 15}
                        variant={isSelected ? 'duotone-purple' : 'duotone-ice'}
                        compact
                      />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {isSelected && (
                    <span className="orias-nav-star-land inline-flex shrink-0">
                      <SelectStar size={12} />
                    </span>
                  )}
                </button>
              );
            })}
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
          {selected?.swatch && (
            <span
              aria-hidden="true"
              className="w-3.5 h-3.5 rounded-full border border-[#1A1429]/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] shrink-0"
              style={{ backgroundColor: selected.swatch }}
            />
          )}
          {selected?.iconId && (
            <OriasAnimatedIcon
              iconId={selected.iconId}
              size={size === 'sm' ? 14 : 15}
              variant="duotone-purple"
              compact
            />
          )}
          <span className="truncate">{selected?.label ?? ''}</span>
        </span>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 inline-flex transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="chevron-down"
            size={size === 'sm' ? 14 : 16}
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
