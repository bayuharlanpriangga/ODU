import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';

export type OriasBottomSheetHeight = 'auto' | 'half' | 'tall' | 'full';

export interface OriasBottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  /** Optional custom leading icon rendered in a 3D crystal medallion beside the title */
  icon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut rendered beside the title */
  iconId?: string;
  /** Initial sheet height preset: `'auto'` (default), `'half'` (54vh), `'tall'` (78vh), `'full'` (92vh) */
  height?: OriasBottomSheetHeight;
  /** Allow flexible free dragging up/down to resize continuously OR flicking down to dismiss (default `true`) */
  draggable?: boolean;
  /** Allow resizing upward freely up to 93vh (default `true`) */
  snapDetents?: boolean;
  /** Optional seamless footer bar */
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  testId?: string;
}

const PRESET_VH: Record<Exclude<OriasBottomSheetHeight, 'auto'>, number> = {
  half: 54,
  tall: 78,
  full: 92,
};

/**
 * OriasBottomSheet — Levitating 3D Full-HD Porcelain-Crystal Canopy
 * - Flexible 1:1 continuous vertical drag: pull the sculpted crystal handle or header UP/DOWN
 *   smoothly to ANY height (260px..93vh) and release right where you want it, double-click
 *   to reset to preset height, or drag past minimum / flick downward to glide smoothly off-screen.
 * - Zero-blur crystal-clear horizon scrim coupled live to sheet position.
 * - Seamless unified surface (no harsh header/footer divider cuts) with cursor-tracking sheen.
 */
export function OriasBottomSheet({
  open,
  onClose,
  title,
  subtitle,
  icon,
  iconId,
  height = 'auto',
  draggable = true,
  snapDetents = true,
  footer,
  children,
  className = '',
  bodyClassName = '',
  testId = 'orias-bottom-sheet',
}: OriasBottomSheetProps) {
  const titleId = useId();
  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);
  const [customHeightPx, setCustomHeightPx] = useState<number | null>(null);
  const [dismissShiftY, setDismissShiftY] = useState(0);
  const [dragging, setDragging] = useState(false);

  const canopyRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Sync external preset height changes cleanly
  useEffect(() => {
    setCustomHeightPx(null);
  }, [height]);

  // Smooth rise-in & slide-down exit lifecycle
  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      setCustomHeightPx(null);
      setDismissShiftY(0);
      setDragging(false);
      setClosing(false);
      setRendered(true);
    } else if (rendered) {
      setClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
        setDismissShiftY(0);
        setCustomHeightPx(null);
        closeTimerRef.current = null;
      }, 240);
    }

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [open, height]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleDragPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggable || closing || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      // Only ignore clicks on the Close button (NEVER block dragging on the handle itself!)
      if (target?.closest('[data-sheet-close="true"]')) return;

      e.preventDefault();
      e.stopPropagation();

      const startHeight = canopyRef.current?.getBoundingClientRect().height ?? 360;
      const startY = e.clientY;
      const startTime = performance.now();

      const minHeight = Math.min(260, Math.round(startHeight * 0.85));
      const maxHeight = Math.round(window.innerHeight * 0.93);

      let latestDeltaDown = 0;
      let latestShiftY = 0;

      setDragging(true);

      const handleMove = (moveEvent: PointerEvent) => {
        const deltaDown = moveEvent.clientY - startY; // positive = drag down, negative = drag up
        latestDeltaDown = deltaDown;

        if (deltaDown < 0) {
          // Dragging UP: flexible continuous resize upward!
          latestShiftY = 0;
          setDismissShiftY(0);
          if (snapDetents) {
            const desired = startHeight - deltaDown;
            if (desired <= maxHeight) {
              setCustomHeightPx(Math.round(desired));
            } else {
              // Gentle rubber-band past maxHeight
              setCustomHeightPx(maxHeight);
              const over = desired - maxHeight;
              setDismissShiftY(-over * 0.14);
            }
          } else {
            setDismissShiftY(deltaDown * 0.15);
          }
        } else {
          // Dragging DOWN: shrink flexibly down to minHeight first, then slide sheet smoothly toward dismiss
          const desired = startHeight - deltaDown;
          if (desired >= minHeight) {
            latestShiftY = 0;
            setDismissShiftY(0);
            setCustomHeightPx(Math.round(desired));
          } else {
            setCustomHeightPx(minHeight);
            const overflowDown = minHeight - desired;
            latestShiftY = overflowDown;
            setDismissShiftY(overflowDown);
          }
        }
      };

      const handleUp = () => {
        const elapsed = Math.max(1, performance.now() - startTime);
        const downwardVelocity = latestDeltaDown / elapsed;

        setDragging(false);
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleUp);
        window.removeEventListener('pointercancel', handleUp);

        // Dismiss smoothly if pulled past threshold OR flicked fast downward
        if (latestShiftY > 78 || (latestDeltaDown > 75 && downwardVelocity > 0.6)) {
          setDismissShiftY(0);
          onClose();
        } else {
          setDismissShiftY(0);
        }
      };

      window.addEventListener('pointermove', handleMove);
      window.addEventListener('pointerup', handleUp);
      window.addEventListener('pointercancel', handleUp);
    },
    [draggable, closing, snapDetents, onClose]
  );

  const handleCanopyPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = canopyRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
  };

  if (!rendered) return null;

  // Crystal-clear ZERO-BLUR scrim that lightens smoothly while dragging or sliding down
  const backdropAlpha = closing
    ? 0
    : dragging
      ? Math.max(0.05, 0.14 - Math.max(0, dismissShiftY) / 600)
      : 0.2;

  const heightStyle =
    customHeightPx !== null
      ? { height: `${customHeightPx}px`, maxHeight: '94vh' }
      : height === 'auto'
        ? { maxHeight: '84vh' }
        : { height: `${PRESET_VH[height]}vh`, maxHeight: '94vh' };

  const node = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      data-testid={testId}
      className="fixed inset-0 z-[72] flex items-end justify-center sm:px-4 sm:pb-4 transition-[background-color] duration-220"
      style={{
        backgroundColor: `rgba(22, 16, 40, ${backdropAlpha.toFixed(3)})`,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Dedicated Flexible Height & Slide Layer */}
      <div
        className="w-full max-w-[560px] flex flex-col will-change-transform"
        style={{
          ...heightStyle,
          transform: `translate3d(0, ${dismissShiftY}px, 0)`,
          transition: dragging
            ? 'none'
            : 'transform 280ms cubic-bezier(0.22, 1.2, 0.36, 1), height 280ms cubic-bezier(0.22, 1.12, 0.36, 1)',
        }}
      >
        {/* Levitating 3D Full-HD Porcelain-Crystal Canopy */}
        <div
          ref={canopyRef}
          onClick={(e) => e.stopPropagation()}
          onPointerMove={handleCanopyPointerMove}
          className={`${
            closing ? 'orias-sheet-drop-out' : 'orias-sheet-rise-in'
          } orias-sheet-canopy relative flex-1 min-h-0 flex flex-col rounded-t-[32px] sm:rounded-[30px] overflow-hidden ${
            dragging ? 'orias-sheet-canopy-dragging select-none' : ''
          } ${className}`}
        >
          {/* One-Shot Optical Glass Sheen on Open */}
          {!closing && <span aria-hidden="true" className="orias-modal-sheen-layer" />}

          {/* Flexible Draggable Top Horizon Region (Double-click resets height) */}
          <div
            onPointerDown={handleDragPointerDown}
            onDoubleClick={(e) => {
              if ((e.target as HTMLElement | null)?.closest('[data-sheet-close="true"]')) return;
              setCustomHeightPx(null);
            }}
            data-testid={`${testId}-handle`}
            className={`relative z-10 shrink-0 select-none touch-none ${
              draggable ? (dragging ? 'cursor-grabbing' : 'cursor-ns-resize') : ''
            }`}
          >
            {/* Sculpted Recessed Crystal Handle Trough */}
            <div className="pt-3.5 pb-2 px-4 flex items-center justify-center">
              <div
                className={`orias-sheet-handle-trough px-3.5 py-1.5 inline-flex items-center justify-center ${
                  dragging ? 'orias-sheet-handle-trough-active' : ''
                }`}
              >
                <span
                  className={`orias-sheet-handle-bar block h-[4.5px] rounded-full ${
                    dragging
                      ? 'w-16 orias-sheet-handle-bar-active'
                      : 'w-10'
                  }`}
                />
              </div>
            </div>

            {title && (
              <div className="px-6 pt-1 pb-2.5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  {(icon || iconId) && (
                    <span className="mt-0.5 w-9 h-9 rounded-[12px] border border-[#DDD4FC] bg-gradient-to-br from-[#F7F3FF] via-[#FFFFFF] to-[#ECF6FF] shadow-[0_2.5px_0_rgba(182,174,236,0.48),inset_0_1.5px_0_rgba(255,255,255,1)] inline-flex items-center justify-center shrink-0">
                      {icon ?? (
                        <OriasAnimatedIcon
                          iconId={iconId!}
                          size={18}
                          variant="duotone-purple"
                          compact
                        />
                      )}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3
                      id={titleId}
                      className="font-display text-base sm:text-lg font-extrabold text-[#1A1429] tracking-[-0.02em] leading-snug"
                    >
                      {title}
                    </h3>
                    {subtitle && (
                      <p className="text-xs text-[#585F76] mt-0.5 leading-snug">
                        {subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  data-sheet-close="true"
                  onClick={onClose}
                  aria-label="Tutup bottom sheet"
                  className="orias-modal-ctrl-btn w-8.5 h-8.5 inline-flex items-center justify-center text-[#585F76] hover:text-[#5227CC] shrink-0 cursor-pointer"
                >
                  <OriasAnimatedIcon iconId="close" size={14} variant="duotone-purple" compact />
                </button>
              </div>
            )}
          </div>

          {/* Scrollable Sheet Body */}
          <OriasScrollArea
            surface="inset"
            edgeInset={8}
            className="relative z-10 flex-1 min-h-0 flex flex-col"
            viewportClassName={`flex-1 min-h-0 px-6 py-3.5 ${bodyClassName}`}
          >
            {children}
          </OriasScrollArea>

          {/* Seamless Unified Footer */}
          {footer && (
            <div className="relative z-10 px-6 pt-2 pb-5 shrink-0">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}
