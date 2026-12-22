import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';

export interface OriasContextMenuItem {
  id: string;
  label?: string;
  description?: string;
  /** Render a thin enchanted divider line instead of a clickable item */
  divider?: boolean;
  /** Optional subtle section heading above a group of items */
  sectionTitle?: string;
  /** Custom leading visual (SVG logo, emoji, JSX icon, etc.) */
  icon?: ReactNode;
  /** Built-in Orias UI icon ID shortcut */
  iconId?: string;
  /** Optional image/logo URL */
  logoSrc?: string;
  /** Optional keyboard shortcut pill (e.g. `'Ctrl+C'`, `'Del'`) */
  shortcut?: string;
  /** Highlight with Citrine checked star */
  checked?: boolean;
  /** Crimson destructive spell action styling */
  danger?: boolean;
  disabled?: boolean;
}

export interface OriasContextMenuProps {
  items: readonly OriasContextMenuItem[];
  onSelect: (itemId: string) => void;
  /** Optional header caption displayed at the top of the spell scroll menu */
  headerTitle?: string;
  /** Enable touch long-press (480ms) on mobile to open the context menu (default true) */
  enableLongPress?: boolean;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  testId?: string;
}

function ContextStar({ size = 11, color = '#FFD426' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.9 6.1L15.4 8L9.9 9.9L8 15.4L6.1 9.9L0.6 8L6.1 6.1L8 0.6Z"
        fill={color}
        stroke="#1A1429"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasContextMenu — Enchanted Archmage Grimoire Right-Click & Mobile Long-Press Menu
 * Wrap any card, file row, canvas, or table row: right-clicking (or long-pressing on mobile)
 * bursts a golden portal star at the cursor/finger and unfolds a 4-color Orias Prism spell
 * scroll menu portaled safely to `document.body` (`z-[95]`) with smart viewport clamping.
 */
export function OriasContextMenu({
  items,
  onSelect,
  headerTitle,
  enableLongPress = true,
  disabled = false,
  children,
  className = '',
  testId = 'orias-context-menu',
}: OriasContextMenuProps) {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<{ x: number; y: number } | null>(null);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const [burstTick, setBurstTick] = useState(0);
  const [focusIdx, setFocusIdx] = useState(0);

  const menuRef = useRef<HTMLDivElement>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);

  const actionableItems = items.filter((it) => !it.divider && !it.sectionTitle && !it.disabled);

  const clearLongPress = () => {
    if (longPressTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    touchOriginRef.current = null;
  };

  useEffect(() => {
    return () => clearLongPress();
  }, []);

  const openAt = useCallback(
    (clientX: number, clientY: number) => {
      if (disabled) return;
      setAnchor({ x: clientX, y: clientY });
      setBurstTick((k) => k + 1);
      setFocusIdx(0);
      setOpen(true);
    },
    [disabled]
  );

  useLayoutEffect(() => {
    if (!open || !anchor || typeof window === 'undefined') {
      setMenuStyle(null);
      return;
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const estW = 248;
    const estH = Math.min(380, items.length * 42 + (headerTitle ? 44 : 18));
    const left = Math.max(10, Math.min(anchor.x, vw - estW - 10));
    const top = Math.max(10, Math.min(anchor.y, vh - estH - 10));

    setMenuStyle({
      position: 'fixed',
      left,
      top,
      minWidth: 232,
      maxWidth: Math.min(284, vw - 20),
    });
  }, [open, anchor, items.length, headerTitle]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      } else if (e.key === 'ArrowDown' && actionableItems.length > 0) {
        e.preventDefault();
        setFocusIdx((i) => (i + 1) % actionableItems.length);
      } else if (e.key === 'ArrowUp' && actionableItems.length > 0) {
        e.preventDefault();
        setFocusIdx((i) => (i - 1 + actionableItems.length) % actionableItems.length);
      } else if (e.key === 'Enter' && actionableItems[focusIdx]) {
        e.preventDefault();
        const picked = actionableItems[focusIdx];
        onSelect(picked.id);
        setOpen(false);
      }
    };
    const onCloseOnScroll = () => setOpen(false);

    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onCloseOnScroll, true);
    window.addEventListener('resize', onCloseOnScroll);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onCloseOnScroll, true);
      window.removeEventListener('resize', onCloseOnScroll);
    };
  }, [open, actionableItems, focusIdx, onSelect]);

  const handleContextMenu = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    openAt(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || !enableLongPress || e.pointerType !== 'touch') return;
    clearLongPress();
    touchOriginRef.current = { x: e.clientX, y: e.clientY };
    const cx = e.clientX;
    const cy = e.clientY;
    longPressTimerRef.current = window.setTimeout(() => {
      openAt(cx, cy);
      clearLongPress();
    }, 480);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!touchOriginRef.current) return;
    const dist = Math.hypot(
      e.clientX - touchOriginRef.current.x,
      e.clientY - touchOriginRef.current.y
    );
    if (dist > 12) clearLongPress();
  };

  const renderItemLeading = (item: OriasContextMenuItem) => {
    const inner =
      item.icon !== undefined && item.icon !== null ? (
        item.icon
      ) : item.logoSrc ? (
        <img
          src={item.logoSrc}
          alt=""
          className="w-4 h-4 rounded-[4px] object-contain"
        />
      ) : item.iconId ? (
        <OriasAnimatedIcon
          iconId={item.iconId}
          size={14}
          variant={item.danger ? 'citrine-accent' : 'duotone-purple'}
          compact
        />
      ) : null;

    if (!inner) return null;

    return (
      <span
        className={`w-7 h-7 rounded-[9px] inline-flex items-center justify-center shrink-0 border transition-all duration-150 ${
          item.danger
            ? 'bg-[#FFF1F3] border-[#FECDD3] group-hover:bg-[#FFE4E8] group-hover:border-[#FDA4AF]'
            : item.checked
              ? 'bg-gradient-to-br from-[#EFEAFE] to-[#FFF7D6] border-[#C9B6FA] shadow-[0_1.5px_0_rgba(82,39,204,0.18)]'
              : 'bg-gradient-to-br from-[#F7F4FF] via-[#FFFFFF] to-[#EFF7FF] border-[#E2DAF8] group-hover:border-[#5227CC]/55 group-hover:shadow-[0_2px_0_rgba(82,39,204,0.16)]'
        }`}
      >
        {inner}
      </span>
    );
  };

  let actionableCursor = -1;

  return (
    <div
      data-testid={testId}
      onContextMenu={handleContextMenu}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={clearLongPress}
      onPointerCancel={clearLongPress}
      className={className}
    >
      {children}

      {/* Miniature Golden Portal Burst at Right-Click / Long-Press Point */}
      {open &&
        anchor &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            key={`ctx-burst-${burstTick}`}
            aria-hidden="true"
            className="orias-ctx-portal-burst pointer-events-none fixed z-[94] w-9 h-9 rounded-full border-2 border-[#FFD426] shadow-[0_0_16px_rgba(255,212,38,0.65)]"
            style={{ left: anchor.x, top: anchor.y }}
          />,
          document.body
        )}

      {/* Enchanted Airy Porcelain Orias Prism Context Menu Popover */}
      {open &&
        menuStyle &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            data-testid={`${testId}-menu`}
            style={menuStyle}
            className="orias-dropdown-prism z-[95] overflow-visible"
          >
            {/* Twin Playful Corner Sparkles */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 z-20 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.55)]"
            >
              <ContextStar size={14} />
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-20 inline-flex drop-shadow-[0_2px_4px_rgba(73,166,242,0.5)]"
            >
              <ContextStar size={10} color="#93D2FF" />
            </span>

            <div className="rounded-[15px] overflow-hidden">
              {headerTitle && (
                <div className="px-3 py-1.5 border-b border-[#EAEFF9] bg-gradient-to-r from-[#F7F3FF] via-[#F2F8FF] to-[#FFFDF2] flex items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#5227CC] truncate">
                    ✦ {headerTitle}
                  </span>
                </div>
              )}

              <OriasScrollArea
                surface="inset"
                edgeInset={8}
                depKey={items.length}
                viewportClassName="p-1.5 space-y-0.5 max-h-[340px]"
              >
                {items.map((item, idx) => {
                  if (item.divider) {
                    return (
                      <div
                        key={item.id}
                        role="separator"
                        className="my-1.5 mx-2 h-[1px] bg-gradient-to-r from-transparent via-[#D7CEF7] to-transparent"
                      />
                    );
                  }
                  if (item.sectionTitle) {
                    return (
                      <p
                        key={item.id}
                        className="px-2.5 pt-1.5 pb-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#7C86A4]"
                      >
                        {item.sectionTitle}
                      </p>
                    );
                  }

                  if (!item.disabled) actionableCursor += 1;
                  const isKeyboardFocused = !item.disabled && actionableCursor === focusIdx;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      onMouseEnter={() => {
                        if (!item.disabled) {
                          const pos = actionableItems.findIndex((a) => a.id === item.id);
                          if (pos >= 0) setFocusIdx(pos);
                        }
                      }}
                      onClick={() => {
                        if (item.disabled) return;
                        onSelect(item.id);
                        setOpen(false);
                      }}
                      style={{ animationDelay: `${Math.min(idx * 20, 140)}ms` }}
                      className={`group orias-dropdown-item-cascade w-full rounded-[12px] px-2 py-1.5 text-left flex items-center justify-between gap-2.5 transition-all duration-150 hover:translate-x-0.5 active:scale-[0.985] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                        item.danger
                          ? isKeyboardFocused
                            ? 'bg-[#FFF1F3] text-[#BE123C] font-bold border border-[#FDA4AF]/75'
                            : 'text-[#BE123C] hover:bg-[#FFF1F3] font-semibold border border-transparent'
                          : item.checked
                            ? 'orias-nav-active text-[#1A1429] font-bold'
                            : isKeyboardFocused
                              ? 'bg-gradient-to-r from-[#F4EEFF] via-[#EFF7FF] to-[#FFFDF4] text-[#5227CC] font-semibold border border-[#D4C5FC]/70'
                              : 'text-[#1A1429] hover:bg-[#F5F1FF]/75 font-medium border border-transparent'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        {renderItemLeading(item)}
                        <span className="min-w-0">
                          <span className="block text-xs truncate leading-snug">
                            {item.label}
                          </span>
                          {item.description && (
                            <span className="block text-[10px] font-normal text-[#6F7894] truncate">
                              {item.description}
                            </span>
                          )}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 shrink-0">
                        {item.shortcut && (
                          <kbd className="rounded-[6px] border border-[#DCE5F5] bg-white/90 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#64748B] shadow-2xs">
                            {item.shortcut}
                          </kbd>
                        )}
                        {item.checked && (
                          <span className="orias-nav-star-land inline-flex">
                            <ContextStar size={11} />
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </OriasScrollArea>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
