import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';

export type OriasBottomSheetHeight = 'auto' | 'half' | 'tall' | 'full';

export interface OriasBottomSheetProps {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Sheet snap height preset: `'auto'` (default), `'half'` (55vh), `'tall'` (80vh), `'full'` (92vh) */
  height?: OriasBottomSheetHeight;
  /** Allow dragging the enchanted wand handle downward to dismiss (default true) */
  draggable?: boolean;
  /** Optional sticky footer bar */
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  testId?: string;
}

const SHEET_HEIGHT_CLASS: Record<OriasBottomSheetHeight, string> = {
  auto: 'max-h-[82vh]',
  half: 'h-[56vh] max-h-[88vh]',
  tall: 'h-[80vh] max-h-[92vh]',
  full: 'h-[92vh]',
};

/**
 * OriasBottomSheet — Playful Levitating Magic Cloud-Scroll Bottom Sheet
 * Mobile-first thumb-friendly sheet with REAL touch & mouse drag-to-dismiss physics,
 * sculpted 4-color Orias Prism top rim, enchanted golden wand-handle crest,
 * and elastic backdrop fade.
 */
export function OriasBottomSheet({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  height = 'auto',
  draggable = true,
  footer,
  children,
  className = '',
  bodyClassName = '',
  testId = 'orias-bottom-sheet',
}: OriasBottomSheetProps) {
  const titleId = useId();
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startYRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!open) {
      setDragY(0);
      setDragging(false);
      startYRef.current = null;
      return;
    }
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

  if (!open) return null;

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    // Ignore clicks on buttons inside header (like close X button)
    if ((e.target as HTMLElement).closest('button')) return;
    startYRef.current = e.clientY;
    startTimeRef.current = Date.now();
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || startYRef.current === null) return;
    const delta = e.clientY - startYRef.current;
    // Rubber-band resistance upward, 1:1 smooth real-time tracking downward
    if (delta < 0) {
      setDragY(delta * 0.2);
    } else {
      setDragY(delta);
    }
  };

  const handlePointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    const elapsed = Math.max(1, Date.now() - startTimeRef.current);
    const velocity = dragY / elapsed;
    setDragging(false);
    startYRef.current = null;

    if (dragY > 105 || (dragY > 45 && velocity > 0.45)) {
      setDragY(0);
      onClose();
    } else {
      setDragY(0);
    }
  };

  const backdropAlpha = Math.max(0.08, 0.52 - Math.max(0, dragY) / 480);

  const node = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      data-testid={testId}
      className="fixed inset-0 z-[72] flex items-end justify-center sm:px-4 orias-atelier-backdrop-in"
      style={{
        backgroundColor: `rgba(22, 16, 46, ${backdropAlpha.toFixed(3)})`,
        backdropFilter: 'blur(5px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Dedicated Drag Transform Layer (NEVER carries a CSS animation so inline translateY tracks 1:1 in real time!) */}
      <div
        className={`w-full max-w-[540px] ${SHEET_HEIGHT_CLASS[height]} flex flex-col will-change-transform`}
        style={{
          transform: `translate3d(0, ${dragY}px, 0)`,
          transition: dragging
            ? 'none'
            : 'transform 280ms cubic-bezier(0.22, 1.18, 0.36, 1)',
        }}
      >
        {/* Outer 4-Color Orias Prism Curved Top Shell (Entrance Animation Layer) */}
        <div
          className={`orias-sheet-rise-in relative flex-1 min-h-0 pt-[2.5px] px-[2px] rounded-t-[30px] shadow-[0_-18px_52px_-14px_rgba(82,39,204,0.42)] flex flex-col overflow-visible ${className}`}
          style={{
            background:
              'linear-gradient(95deg, #5227CC 0%, #49A6F2 42%, #93D2FF 70%, #FFD426 100%)',
          }}
        >
          {/* Perched Miniature Golden Crescent-Star Arch Crest */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-20 drop-shadow-[0_3px_8px_rgba(82,39,204,0.42)]"
          >
            <svg width="78" height="20" viewBox="0 0 78 20" fill="none">
              <path
                d="M 8 14 Q 24 6 39 10 Q 54 6 70 14 Q 56 17 39 15 Q 22 17 8 14 Z"
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M 39 2.5 L 41.2 8.2 L 47 10.4 L 41.2 12.6 L 39 18.3 L 36.8 12.6 L 31 10.4 L 36.8 8.2 Z"
                fill="#5227CC"
                stroke="#1A1429"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="39" cy="10.4" r="2" fill="#FFD426" />
            </svg>
          </div>

          <div className="relative flex-1 min-h-0 flex flex-col rounded-t-[28px] bg-gradient-to-b from-[#FAF7FF] via-[#FFFFFF] to-[#F4F8FF] overflow-hidden">
            {/* Draggable Top Region: Handle Bar + Optional Header */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              data-testid={`${testId}-handle`}
              className={`shrink-0 select-none touch-none ${
                draggable ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              <div className="pt-3.5 pb-2 px-4 flex flex-col items-center justify-center">
                <div className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="text-[10px] text-[#FFD426]">
                    ✦
                  </span>
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ${
                      dragging
                        ? 'w-16 bg-gradient-to-r from-[#5227CC] via-[#49A6F2] to-[#FFD426]'
                        : 'w-11 bg-[#CFC6EE] hover:bg-[#5227CC]/60'
                    }`}
                  />
                  <span aria-hidden="true" className="text-[10px] text-[#49A6F2]">
                    ✦
                  </span>
                </div>
              </div>

              {(title || eyebrow) && (
                <div className="px-5 pt-1 pb-3 border-b border-[#E6ECF8] flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    {eyebrow && (
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5227CC]">
                        ✦ {eyebrow}
                      </p>
                    )}
                    {title && (
                      <h3
                        id={titleId}
                        className="font-display text-base sm:text-lg font-extrabold text-[#1A1429] leading-snug"
                      >
                        {title}
                      </h3>
                    )}
                    {subtitle && (
                      <p className="text-xs text-[#545A6E] mt-0.5 leading-snug">
                        {subtitle}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup bottom sheet"
                    className="w-8 h-8 rounded-[10px] border border-[#DCE5F7] bg-white hover:border-[#5227CC] hover:bg-[#F4EEFF] text-[#545A6E] hover:text-[#5227CC] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <OriasAnimatedIcon iconId="close" size={14} variant="duotone-purple" compact />
                  </button>
                </div>
              )}
            </div>

            {/* Scrollable Sheet Body */}
            <div className={`flex-1 min-h-0 overflow-y-auto px-5 py-4 ${bodyClassName}`}>
              {children}
            </div>

            {/* Optional Sticky Gilded Footer */}
            {footer && (
              <div className="px-5 py-3.5 border-t border-[#E6ECF8] bg-gradient-to-r from-[#F9F6FF] via-[#FFFFFF] to-[#FFFDF0] shrink-0">
                {footer}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}
