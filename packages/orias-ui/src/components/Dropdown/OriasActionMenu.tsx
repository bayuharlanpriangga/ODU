import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon, useIconBursts } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';

export interface OriasActionMenuItem {
  id: string;
  label: string;
  description?: string;
  iconId?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface OriasActionMenuProps {
  items: readonly OriasActionMenuItem[];
  activeId?: string;
  onSelect: (id: string) => void;
  placeholder?: string;
  triggerAriaLabel?: string;
  triggerTestId?: string;
  menuTestId?: string;
  size?: 'sm' | 'md';
  className?: string;
}

function ActionStar({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
      />
    </svg>
  );
}

/**
 * OriasActionMenu — Rich Context / Action Menu Dropdown with Icons & Descriptions
 * Portals its floating crystal popover to document.body (z-[90]) with auto-flip,
 * scroll/resize tracking, cascading item entrance, and active Citrine star.
 */
export function OriasActionMenu({
  items,
  activeId,
  onSelect,
  placeholder = 'Pilih aksi',
  triggerAriaLabel,
  triggerTestId = 'dropdown-action-trigger',
  menuTestId = 'dropdown-action-menu',
  size = 'md',
  className = '',
}: OriasActionMenuProps) {
  const [open, setOpen] = useState(false);
  const [popoverStyle, setPopoverStyle] = useState<CSSProperties | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const { bursts, triggerBurst } = useIconBursts();

  const activeItem =
    items.find((item) => item.id === activeId) ?? items[0] ?? null;

  const updatePopoverPosition = useCallback(() => {
    const triggerWrap = wrapRef.current;
    if (!triggerWrap) return;
    const rect = triggerWrap.getBoundingClientRect();
    const gap = 10;
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const estimatedHeight = Math.min(320, items.length * 56 + 20);
    const spaceBelow = viewportH - rect.bottom - gap;
    const spaceAbove = rect.top - gap;
    const openUpward = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;
    const width = Math.max(rect.width, 220);
    const left = Math.min(Math.max(8, rect.left), Math.max(8, viewportW - width - 8));

    if (openUpward) {
      setPopoverStyle({
        position: 'fixed',
        left,
        width: rect.width,
        minWidth: 220,
        bottom: viewportH - rect.top + gap,
        maxHeight: Math.min(320, Math.max(140, spaceAbove - 8)),
      });
    } else {
      setPopoverStyle({
        position: 'fixed',
        left,
        width: rect.width,
        minWidth: 220,
        top: rect.bottom + gap,
        maxHeight: Math.min(320, Math.max(140, spaceBelow - 8)),
      });
    }
  }, [items.length]);

  useLayoutEffect(() => {
    if (!open) {
      setPopoverStyle(null);
      return;
    }
    updatePopoverPosition();
  }, [open, updatePopoverPosition]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !wrapRef.current?.contains(target) &&
        !popoverRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onViewportChange = () => updatePopoverPosition();

    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onViewportChange, { passive: true });
    window.addEventListener('scroll', onViewportChange, {
      capture: true,
      passive: true,
    });
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange, true);
    };
  }, [open, updatePopoverPosition]);

  const heightClass = size === 'sm' ? 'h-10 px-3 text-xs' : 'h-11 px-3.5 text-sm';

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        data-testid={triggerTestId}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={triggerAriaLabel}
        onClick={() => {
          triggerBurst('action-menu-trigger');
          setOpen((o) => !o);
        }}
        className={`w-full ${heightClass} rounded-[13px] font-semibold flex items-center justify-between gap-2 cursor-pointer transition-all duration-200 ${
          open ? 'orias-tab-active text-[#1A1429]' : 'orias-dropdown-trigger text-[#1A1429]'
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          {activeItem?.icon ? (
            activeItem.icon
          ) : activeItem?.iconId ? (
            <OriasAnimatedIcon
              iconId={activeItem.iconId}
              size={size === 'sm' ? 14 : 16}
              variant="duotone-purple"
              burstKey={bursts['action-menu-trigger'] ?? 0}
              compact
            />
          ) : null}
          <span className="truncate">{activeItem?.label ?? placeholder}</span>
        </span>
        <span
          aria-hidden="true"
          className={`inline-flex transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="chevron-down"
            size={size === 'sm' ? 13 : 15}
            variant="duotone-purple"
            compact
          />
        </span>
      </button>

      {open &&
        popoverStyle &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            role="menu"
            data-testid={menuTestId}
            style={popoverStyle}
            className="orias-dropdown-prism z-[90] overflow-hidden"
          >
            <OriasScrollArea
              surface="inset"
              edgeInset={10}
              depKey={items.length}
              viewportClassName="p-2 space-y-1"
              viewportStyle={{ maxHeight: popoverStyle.maxHeight }}
            >
            {items.map((item, idx) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => {
                    onSelect(item.id);
                    setOpen(false);
                  }}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className={`orias-dropdown-item-cascade w-full px-3 py-2.5 rounded-[12px] text-left flex items-center justify-between gap-2.5 cursor-pointer transition-all duration-150 disabled:opacity-45 disabled:pointer-events-none ${
                    isSelected
                      ? 'orias-nav-active text-[#1A1429]'
                      : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/55'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    {item.icon ? (
                      item.icon
                    ) : item.iconId ? (
                      <OriasAnimatedIcon
                        iconId={item.iconId}
                        size={16}
                        variant={isSelected ? 'duotone-ice' : 'duotone-purple'}
                        compact
                      />
                    ) : null}
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold truncate">
                        {item.label}
                      </span>
                      {item.description && (
                        <span className="block text-[10px] text-[#545A6E] truncate">
                          {item.description}
                        </span>
                      )}
                    </span>
                  </span>
                  {isSelected && (
                    <span className="orias-nav-star-land inline-flex shrink-0">
                      <ActionStar size={11} />
                    </span>
                  )}
                </button>
              );
            })}
            </OriasScrollArea>
          </div>,
          document.body
        )}
    </div>
  );
}
