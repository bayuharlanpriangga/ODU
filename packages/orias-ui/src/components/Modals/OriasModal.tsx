import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface OriasModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  /** Optional custom leading icon rendered in a 3D crystal medallion beside the title */
  icon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut rendered beside the title */
  iconId?: string;
  /** Modal size preset (default follows OriasProvider, which defaults to `'sm'`) */
  size?: OriasModalSize | 'auto';
  /** Allow dragging the modal by its sculpted crystal handle/header & double-clicking to re-center (default `true`) */
  draggable?: boolean;
  /** Allow flexible 1:1 horizontal resizing by dragging the left/right crystal edges (default `true`) */
  resizable?: boolean;
  /** Show fluid Expand/Collapse width toggle in the header (default `false`) */
  expandable?: boolean;
  /** Whether clicking the backdrop closes the modal (default `true`). When `false`, clicking backdrop triggers an elastic recoil pulse. */
  dismissOnBackdrop?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  /** Extra classes on the modal card container (e.g. custom max-w-[...]) */
  className?: string;
  /** Extra classes on the scrollable body container */
  bodyClassName?: string;
  testId?: string;
}

// Singleton pointer tracker so every OriasModal automatically blooms from the trigger click point
let lastGlobalPointer: { x: number; y: number; at: number } | null = null;
let pointerTrackerAttached = false;

function ensurePointerTracker() {
  if (pointerTrackerAttached || typeof window === 'undefined') return;
  pointerTrackerAttached = true;
  window.addEventListener(
    'pointerdown',
    (e) => {
      lastGlobalPointer = { x: e.clientX, y: e.clientY, at: performance.now() };
    },
    { capture: true, passive: true }
  );
}

function computeOriginVector(): { ox: number; oy: number } {
  if (typeof window === 'undefined' || !lastGlobalPointer) {
    return { ox: 0, oy: 20 };
  }
  const age = performance.now() - lastGlobalPointer.at;
  if (age > 700) {
    return { ox: 0, oy: 20 };
  }
  const rawX = (lastGlobalPointer.x - window.innerWidth / 2) * 0.34;
  const rawY = (lastGlobalPointer.y - window.innerHeight / 2) * 0.34;
  return {
    ox: Math.round(Math.max(-220, Math.min(220, rawX))),
    oy: Math.round(Math.max(-140, Math.min(140, rawY))),
  };
}

const MODAL_SIZE_CFG: Record<
  OriasModalSize,
  {
    maxWidth: string;
    headerPad: string;
    titleText: string;
    subtitleText: string;
    ctrlBtn: string;
    ctrlIcon: number;
    bodyPad: string;
    footerPad: string;
    starSize: number;
  }
> = {
  sm: {
    maxWidth: 'max-w-[420px]',
    headerPad: 'px-5 pt-2 pb-2 gap-3',
    titleText: 'text-base sm:text-lg',
    subtitleText: 'text-[11.5px]',
    ctrlBtn: 'w-8 h-8',
    ctrlIcon: 14,
    bodyPad: 'px-5 py-3.5',
    footerPad: 'px-5 pt-1.5 pb-5 gap-2',
    starSize: 14,
  },
  md: {
    maxWidth: 'max-w-lg',
    headerPad: 'px-6 pt-2 pb-2.5 gap-3.5',
    titleText: 'text-lg sm:text-xl',
    subtitleText: 'text-xs',
    ctrlBtn: 'w-8.5 h-8.5',
    ctrlIcon: 15,
    bodyPad: 'px-6 py-4',
    footerPad: 'px-6 pt-2 pb-5.5 gap-2.5',
    starSize: 15,
  },
  lg: {
    maxWidth: 'max-w-2xl',
    headerPad: 'px-6 pt-2.5 pb-3 gap-4',
    titleText: 'text-xl sm:text-2xl',
    subtitleText: 'text-xs',
    ctrlBtn: 'w-9 h-9',
    ctrlIcon: 15,
    bodyPad: 'px-6 py-4',
    footerPad: 'px-6 pt-2.5 pb-6 gap-3',
    starSize: 16,
  },
  xl: {
    maxWidth: 'max-w-4xl',
    headerPad: 'px-6 pt-2.5 pb-3 gap-4',
    titleText: 'text-xl sm:text-2xl',
    subtitleText: 'text-xs',
    ctrlBtn: 'w-9 h-9',
    ctrlIcon: 15,
    bodyPad: 'px-6 py-4',
    footerPad: 'px-6 pt-2.5 pb-6 gap-3',
    starSize: 16,
  },
  full: {
    maxWidth: 'max-w-[calc(100vw-24px)]',
    headerPad: 'px-5 sm:px-6 pt-4 pb-2.5 gap-3',
    titleText: 'text-lg sm:text-xl',
    subtitleText: 'text-xs',
    ctrlBtn: 'w-8.5 h-8.5',
    ctrlIcon: 15,
    bodyPad: 'px-5 sm:px-6 py-4',
    footerPad: 'px-5 sm:px-6 pt-2 pb-5 gap-2.5',
    starSize: 15,
  },
};

function ModalCornerStar({ size = 14 }: { size?: number }) {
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

function ExpandToggleIcon({ expanded, size = 14 }: { expanded: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {expanded ? (
        <path
          d="M6.2 2.8V6.2H2.8M9.8 13.2V9.8H13.2M6.2 6.2L2.5 2.5M9.8 9.8L13.5 13.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M9.8 2.8H13.2V6.2M6.2 13.2H2.8V9.8M13.2 2.8L9.2 6.8M2.8 13.2L6.8 9.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/**
 * OriasModal — Spatial Living 3D Full-HD+++ Crystal Dialog
 * Features:
 * - Sculpted 3D Full-HD crystal slab with 2px diagonal prism bevel, recessed crystal drag trough,
 *   and cursor-tracking optical glass specular sheen
 * - Origin-Bloom Open & Smooth Return Exit from the last clicked trigger position
 * - Weightless Draggable Crystal Header with subtle horizontal banking inertia (`rotateZ`) & double-click re-center
 * - Flexible 1:1 horizontal side-edge resizing (drag left/right edges to widen/narrow freely, double-click to reset)
 * - Crystal-clear zero-blur backdrop that lightens further when shifted/resized so underlying content stays razor-sharp
 * - Seamless unified pearl surface (no harsh header/footer divider boxes)
 */
export function OriasModal({
  open,
  onClose,
  title,
  subtitle,
  icon,
  iconId,
  size,
  draggable = true,
  resizable = true,
  expandable = false,
  dismissOnBackdrop = true,
  footer,
  children,
  className = '',
  bodyClassName = '',
  testId = 'orias-modal-dialog',
}: OriasModalProps) {
  const titleId = useId();
  const baseSize = useOriasSize(
    size === 'xl' || size === 'full' ? undefined : (size as OriasGlobalSize | undefined)
  );
  const resolvedSize: OriasModalSize =
    size === 'xl' || size === 'full' ? size : baseSize;

  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [recoilTick, setRecoilTick] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragBankDeg, setDragBankDeg] = useState(0);
  const [customWidthPx, setCustomWidthPx] = useState<number | null>(null);
  const [originVec, setOriginVec] = useState({ ox: 0, oy: 20 });

  const shellRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const recoilTimerRef = useRef<number | null>(null);
  const bankDecayTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startClientX: number;
    startClientY: number;
    lastClientX: number;
    baseX: number;
    baseY: number;
  }>({ active: false, startClientX: 0, startClientY: 0, lastClientX: 0, baseX: 0, baseY: 0 });

  useEffect(() => {
    ensurePointerTracker();
  }, []);

  // Manage smooth Origin-Bloom enter & Return exit lifecycle
  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      setOriginVec(computeOriginVector());
      setClosing(false);
      setExpanded(false);
      setDragOffset({ x: 0, y: 0 });
      setDragBankDeg(0);
      setCustomWidthPx(null);
      setIsDragging(false);
      setIsResizing(false);
      setRendered(true);
    } else if (rendered) {
      setClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
        closeTimerRef.current = null;
      }, 220);
    }

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (recoilTimerRef.current !== null) {
        window.clearTimeout(recoilTimerRef.current);
      }
      if (bankDecayTimerRef.current !== null) {
        window.clearTimeout(bankDecayTimerRef.current);
      }
    };
  }, []);

  const handleBackdropClick = () => {
    if (closing) return;
    if (dismissOnBackdrop) {
      onClose();
      return;
    }
    setRecoilTick((n) => n + 1);
    if (recoilTimerRef.current !== null) {
      window.clearTimeout(recoilTimerRef.current);
    }
    recoilTimerRef.current = window.setTimeout(() => {
      setRecoilTick(0);
      recoilTimerRef.current = null;
    }, 340);
  };

  const handleHeaderPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggable || resolvedSize === 'full' || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, select, textarea, [data-no-drag]')) return;

      e.preventDefault();
      dragStateRef.current = {
        active: true,
        startClientX: e.clientX,
        startClientY: e.clientY,
        lastClientX: e.clientX,
        baseX: dragOffset.x,
        baseY: dragOffset.y,
      };
      setIsDragging(true);

      const handleMove = (moveEvent: PointerEvent) => {
        if (!dragStateRef.current.active) return;
        const dx = moveEvent.clientX - dragStateRef.current.startClientX;
        const dy = moveEvent.clientY - dragStateRef.current.startClientY;
        const stepX = moveEvent.clientX - dragStateRef.current.lastClientX;
        dragStateRef.current.lastClientX = moveEvent.clientX;

        const maxX = Math.max(140, window.innerWidth * 0.44);
        const maxY = Math.max(100, window.innerHeight * 0.38);

        setDragOffset({
          x: Math.max(-maxX, Math.min(maxX, dragStateRef.current.baseX + dx)),
          y: Math.max(-maxY, Math.min(maxY, dragStateRef.current.baseY + dy)),
        });

        // Subtle weightless horizontal banking tilt while gliding
        const nextBank = Math.max(-1.35, Math.min(1.35, stepX * 0.085));
        setDragBankDeg(nextBank);
        if (bankDecayTimerRef.current !== null) {
          window.clearTimeout(bankDecayTimerRef.current);
        }
        bankDecayTimerRef.current = window.setTimeout(() => {
          setDragBankDeg(0);
        }, 70);
      };

      const handleUp = () => {
        dragStateRef.current.active = false;
        setIsDragging(false);
        setDragBankDeg(0);
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleUp);
        window.removeEventListener('pointercancel', handleUp);
      };

      window.addEventListener('pointermove', handleMove);
      window.addEventListener('pointerup', handleUp);
      window.addEventListener('pointercancel', handleUp);
    },
    [draggable, resolvedSize, dragOffset.x, dragOffset.y]
  );

  const handleSideResizePointerDown = useCallback(
    (side: 'left' | 'right', e: ReactPointerEvent<HTMLDivElement>) => {
      if (!resizable || resolvedSize === 'full' || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const startWidth = shellRef.current?.getBoundingClientRect().width ?? 512;
      const startX = e.clientX;
      const minW = 320;
      const maxW = Math.min(960, window.innerWidth - 32);

      setIsResizing(true);

      const handleMove = (moveEvent: PointerEvent) => {
        const dx = moveEvent.clientX - startX;
        // Symmetrical expansion feels super smooth & balanced around current modal position
        const deltaW = (side === 'right' ? dx : -dx) * 2;
        const nextW = Math.max(minW, Math.min(maxW, Math.round(startWidth + deltaW)));
        setCustomWidthPx(nextW);
      };

      const handleUp = () => {
        setIsResizing(false);
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleUp);
        window.removeEventListener('pointercancel', handleUp);
      };

      window.addEventListener('pointermove', handleMove);
      window.addEventListener('pointerup', handleUp);
      window.addEventListener('pointercancel', handleUp);
    },
    [resizable, resolvedSize]
  );

  const handleHeaderDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggable) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input')) return;
    setDragOffset({ x: 0, y: 0 });
    setCustomWidthPx(null);
  };

  const handleShellPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
  };

  if (!rendered) return null;

  const effectiveSize: OriasModalSize =
    expanded && resolvedSize !== 'full' ? 'xl' : resolvedSize;
  const cfg = MODAL_SIZE_CFG[effectiveSize];
  const canDrag = draggable && resolvedSize !== 'full';
  const canResize = resizable && resolvedSize !== 'full';
  const canExpand = expandable && resolvedSize !== 'full' && resolvedSize !== 'xl';
  const isInteracting = isDragging || isResizing;
  const isShiftedAside = isInteracting || Math.hypot(dragOffset.x, dragOffset.y) > 24;

  const modalShellStyle: CSSProperties = {
    '--orias-modal-ox': `${originVec.ox}px`,
    '--orias-modal-oy': `${originVec.oy}px`,
    ...(customWidthPx !== null
      ? { width: `${customWidthPx}px`, maxWidth: 'calc(100vw - 24px)' }
      : {}),
  } as CSSProperties;

  const dialogNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid={testId}
      data-size={effectiveSize}
      className={`orias-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 ${
        isShiftedAside ? 'orias-modal-backdrop-shifted' : ''
      } ${closing ? 'orias-modal-backdrop-closing' : ''}`}
      onClick={handleBackdropClick}
    >
      {/* Outer Drag + Banking Inertia Layer (decoupled from bloom/recoil transform keyframes) */}
      <div
        className="w-full flex justify-center"
        style={{
          transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${dragBankDeg.toFixed(2)}deg)`,
          transition: isDragging
            ? 'transform 60ms linear'
            : 'transform 340ms cubic-bezier(0.34, 1.38, 0.64, 1)',
        }}
      >
        <div
          ref={shellRef}
          style={modalShellStyle}
          onPointerMove={handleShellPointerMove}
          className={`orias-modal-prism relative ${
            customWidthPx !== null ? '' : `${cfg.maxWidth} w-full`
          } max-h-[90vh] flex flex-col ${
            closing ? 'orias-modal-prism-closing' : ''
          } ${isInteracting ? 'orias-modal-prism-active select-none' : ''} ${
            recoilTick > 0 ? 'orias-modal-prism-recoil' : ''
          } ${className}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* One-Shot Optical Glass Prism Sheen Sweep on Open */}
          {!closing && <span aria-hidden="true" className="orias-modal-sheen-layer" />}

          {/* Subtle Flexible Side Edge Resize Zones (Invisible until hovered; double-click resets width) */}
          {canResize && (
            <>
              <div
                aria-hidden="true"
                onPointerDown={(e) => handleSideResizePointerDown('left', e)}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setCustomWidthPx(null);
                }}
                className="group absolute left-0 inset-y-8 w-3 -ml-1.5 z-30 cursor-ew-resize flex items-center justify-center touch-none"
              >
                <span className="w-[3px] h-10 rounded-full bg-gradient-to-b from-[#6A3EE6] via-[#49A6F2] to-[#FFD426] opacity-0 group-hover:opacity-85 transition-opacity duration-200" />
              </div>
              <div
                aria-hidden="true"
                onPointerDown={(e) => handleSideResizePointerDown('right', e)}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setCustomWidthPx(null);
                }}
                className="group absolute right-0 inset-y-8 w-3 -mr-1.5 z-30 cursor-ew-resize flex items-center justify-center touch-none"
              >
                <span className="w-[3px] h-10 rounded-full bg-gradient-to-b from-[#6A3EE6] via-[#49A6F2] to-[#FFD426] opacity-0 group-hover:opacity-85 transition-opacity duration-200" />
              </div>
            </>
          )}

          {/* Twinkling Citrine Star Accent perched on Top-Right Crystal Rim */}
          <span
            aria-hidden="true"
            className="orias-nav-star-land pointer-events-none absolute -top-2 -right-2 z-20 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.56)]"
          >
            <ModalCornerStar size={cfg.starSize} />
          </span>

          {/* Sculpted 3D Recessed Crystal Top Drag Trough + Draggable Header */}
          <div
            onPointerDown={handleHeaderPointerDown}
            onDoubleClick={handleHeaderDoubleClick}
            className={`relative z-10 shrink-0 select-none ${
              canDrag ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
            }`}
          >
            {canDrag && (
              <div className="pt-3 pb-1 flex items-center justify-center">
                <div
                  className={`orias-sheet-handle-trough px-3 py-1 inline-flex items-center justify-center ${
                    isDragging ? 'orias-sheet-handle-trough-active' : ''
                  }`}
                >
                  <span
                    className={`orias-sheet-handle-bar block h-[4px] rounded-full ${
                      isDragging ? 'w-14 orias-sheet-handle-bar-active' : 'w-9'
                    }`}
                  />
                </div>
              </div>
            )}

            <div className={`${cfg.headerPad} flex items-start justify-between`}>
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
                  <h2
                    id={titleId}
                    className={`font-display ${cfg.titleText} font-bold text-[#1A1429] tracking-[-0.02em] leading-snug`}
                  >
                    {title}
                  </h2>
                  {subtitle && (
                    <p className={`mt-0.5 ${cfg.subtitleText} text-[#585F76] leading-relaxed`}>
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Clean Minimal Header Controls (Close + Optional Expand) */}
              <div
                data-no-drag="true"
                className="inline-flex items-center gap-1.5 shrink-0"
              >
                {canExpand && (
                  <button
                    type="button"
                    data-testid={`${testId}-expand`}
                    title={expanded ? 'Perkecil tampilan' : 'Perlebar tampilan'}
                    aria-label={expanded ? 'Perkecil tampilan modal' : 'Perlebar tampilan modal'}
                    aria-pressed={expanded}
                    onClick={() => {
                      setDragOffset({ x: 0, y: 0 });
                      setCustomWidthPx(null);
                      setExpanded((prev) => !prev);
                    }}
                    className={`orias-modal-ctrl-btn ${cfg.ctrlBtn} inline-flex items-center justify-center text-[#585F76] cursor-pointer ${
                      expanded ? 'orias-modal-ctrl-btn-active' : ''
                    }`}
                  >
                    <ExpandToggleIcon expanded={expanded} size={cfg.ctrlIcon} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={`Tutup ${title}`}
                  className={`orias-modal-ctrl-btn ${cfg.ctrlBtn} inline-flex items-center justify-center text-[#585F76] hover:text-[#5227CC] cursor-pointer`}
                >
                  <OriasAnimatedIcon
                    iconId="close"
                    size={cfg.ctrlIcon}
                    variant="duotone-purple"
                    compact
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable Modal Body */}
          <OriasScrollArea
            surface="inset"
            edgeInset={8}
            className="relative z-10 flex-1 min-h-0 flex flex-col"
            viewportClassName={`flex-1 min-h-0 ${cfg.bodyPad} ${bodyClassName}`}
          >
            {children}
          </OriasScrollArea>

          {/* Seamless Unified Footer (No harsh border-t or separate boxed background) */}
          {footer && (
            <div
              className={`relative z-10 ${cfg.footerPad} flex flex-wrap items-center justify-between shrink-0`}
            >
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(dialogNode, document.body) : dialogNode;
}
