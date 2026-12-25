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

export type OriasDrawerPlacement = 'right' | 'left' | 'bottom' | 'top';
export type OriasDrawerSize = 'sm' | 'md' | 'lg';

export interface OriasDrawerProps {
  /** Controls visibility of the drawer */
  open: boolean;
  /** Called on backdrop click, Escape key, flick-to-dismiss, or close button click */
  onClose: () => void;
  /** Edge from which the crystal wing drawer glides in (default `'right'`) */
  placement?: OriasDrawerPlacement;
  /** Width (for left/right) or max height (for top/bottom) preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Drawer heading title */
  title: string;
  /** Optional short subtitle under the title */
  subtitle?: string;
  /** Optional custom leading icon rendered in a 3D crystal medallion beside the title */
  icon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut rendered beside the title */
  iconId?: string;
  /** Optional sticky footer (e.g. Checkout / Apply Filter buttons) */
  footer?: ReactNode;
  /** Drawer scrollable body content */
  children: ReactNode;
  /** Allow dragging the luminous leading edge to resize live OR flicking outward to dismiss (default `true`) */
  resizable?: boolean;
  /** Show twinkling Citrine star accent perched on the leading crystal corner (default `true`) */
  sparkle?: boolean;
  /** Additional classes on the drawer panel */
  className?: string;
  /** Additional classes on the scrollable body container */
  bodyClassName?: string;
  /** Test ID */
  testId?: string;
}

const DEFAULT_HORIZONTAL_PX: Record<OriasDrawerSize, number> = {
  sm: 340,
  md: 430,
  lg: 560,
};

const DEFAULT_VERTICAL_VH: Record<OriasDrawerSize, number> = {
  sm: 46,
  md: 64,
  lg: 84,
};

const DRAWER_PAD_CFG: Record<
  OriasDrawerSize,
  { header: string; title: string; body: string; footer: string }
> = {
  sm: {
    header: 'px-5 pt-5 pb-2 gap-3',
    title: 'text-base',
    body: 'px-5 py-3.5',
    footer: 'px-5 pt-2 pb-5',
  },
  md: {
    header: 'px-6 pt-5.5 pb-2.5 gap-3.5',
    title: 'text-lg',
    body: 'px-6 py-4',
    footer: 'px-6 pt-2.5 pb-5.5',
  },
  lg: {
    header: 'px-6 pt-6 pb-3 gap-4',
    title: 'text-xl',
    body: 'px-6 py-4',
    footer: 'px-6 pt-2.5 pb-6',
  },
};

function DrawerStar({ size = 15 }: { size?: number }) {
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
 * OriasDrawer — Floating Sculpted Crystal Wing (Full HD +++)
 * Architecturally distinct from OriasModal: directional prism-edge wing floating
 * beside a crystal-clear zero-blur workspace, featuring live 1:1 edge-drag resizing,
 * outward flick-to-dismiss physics, double-click preset snap, 3D hinge glide open/exit,
 * and a seamless unified pearl interior with zero harsh divider boxes.
 */
export function OriasDrawer({
  open,
  onClose,
  placement = 'right',
  size,
  title,
  subtitle,
  icon,
  iconId,
  footer,
  children,
  resizable = true,
  sparkle = true,
  className = '',
  bodyClassName = '',
  testId = 'orias-drawer',
}: OriasDrawerProps) {
  const titleId = useId();
  const resolvedSize = useOriasSize(size);
  const padCfg = DRAWER_PAD_CFG[resolvedSize];
  const isHorizontal = placement === 'left' || placement === 'right';

  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);
  const [customExtent, setCustomExtent] = useState<number | null>(null);
  const [isResizing, setIsResizing] = useState(false);
  const [flickShift, setFlickShift] = useState(0);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Smooth enter & slide-out exit lifecycle
  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      setClosing(false);
      setCustomExtent(null);
      setFlickShift(0);
      setIsResizing(false);
      setRendered(true);
    } else if (rendered) {
      setClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
        closeTimerRef.current = null;
      }, 230);
    }

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [open]);

  // Reset custom extent if placement or preset size changes while open
  useEffect(() => {
    setCustomExtent(null);
  }, [placement, resolvedSize]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const handleEdgePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!resizable || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const rect = panelRef.current?.getBoundingClientRect();
      const startExtent = isHorizontal
        ? (rect?.width ?? DEFAULT_HORIZONTAL_PX[resolvedSize])
        : (rect?.height ?? Math.round((window.innerHeight * DEFAULT_VERTICAL_VH[resolvedSize]) / 100));

      const startPos = isHorizontal ? e.clientX : e.clientY;
      const startTime = performance.now();
      let latestDeltaOutward = 0;
      let latestShift = 0;

      const minExtent = isHorizontal ? 280 : 220;
      const maxExtent = isHorizontal
        ? Math.min(820, Math.round(window.innerWidth * 0.78))
        : Math.round(window.innerHeight * 0.88);

      setIsResizing(true);

      const handleMove = (moveEvent: PointerEvent) => {
        const curPos = isHorizontal ? moveEvent.clientX : moveEvent.clientY;
        // Positive deltaInward grows the drawer; negative shrinks / pushes toward wall
        const deltaInward =
          placement === 'right'
            ? startPos - curPos
            : placement === 'left'
              ? curPos - startPos
              : placement === 'bottom'
                ? startPos - curPos
                : curPos - startPos;

        latestDeltaOutward = -deltaInward;
        const rawNext = startExtent + deltaInward;

        if (rawNext < minExtent) {
          // Past minimum width: gently push the wing outward toward wall as dismiss affordance
          setCustomExtent(minExtent);
          const overflowOut = minExtent - rawNext;
          latestShift = overflowOut;
          setFlickShift(overflowOut);
        } else {
          latestShift = 0;
          setFlickShift(0);
          setCustomExtent(Math.min(maxExtent, Math.round(rawNext)));
        }
      };

      const handleUp = () => {
        const elapsed = Math.max(1, performance.now() - startTime);
        const outwardVelocity = latestDeltaOutward / elapsed;
        setIsResizing(false);
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleUp);
        window.removeEventListener('pointercancel', handleUp);

        // Flick rapidly toward wall OR push past threshold -> dismiss smoothly
        if (latestShift > 78 || (latestDeltaOutward > 70 && outwardVelocity > 0.62)) {
          setFlickShift(0);
          onClose();
        } else {
          setFlickShift(0);
        }
      };

      window.addEventListener('pointermove', handleMove);
      window.addEventListener('pointerup', handleUp);
      window.addEventListener('pointercancel', handleUp);
    },
    [resizable, isHorizontal, placement, resolvedSize, onClose]
  );

  const handlePanelPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
  };

  if (!rendered) return null;

  const containerAlign =
    placement === 'right'
      ? 'justify-end items-stretch p-2.5 sm:p-3.5'
      : placement === 'left'
        ? 'justify-start items-stretch p-2.5 sm:p-3.5'
        : placement === 'bottom'
          ? 'items-end justify-center px-2.5 pt-8 pb-2.5 sm:px-4 sm:pb-3.5'
          : 'items-start justify-center px-2.5 pt-2.5 pb-8 sm:px-4 sm:pt-3.5';

  // Asymmetric Sculpted Wing Corner Radii (Distinct architectural silhouette from OriasModal)
  const panelRadius =
    placement === 'right'
      ? 'rounded-l-[28px] rounded-r-[16px]'
      : placement === 'left'
        ? 'rounded-r-[28px] rounded-l-[16px]'
        : placement === 'bottom'
          ? 'rounded-t-[28px] rounded-b-[18px]'
          : 'rounded-b-[28px] rounded-t-[18px]';

  const animClass = closing
    ? `orias-drawer-out-${placement}`
    : `orias-drawer-in-${placement}`;

  const starPos =
    placement === 'left'
      ? '-top-2 -right-2'
      : placement === 'right'
        ? '-top-2 -left-2'
        : placement === 'bottom'
          ? '-top-2 right-6'
          : '-bottom-2 right-6';

  const pushTransform =
    flickShift > 0
      ? placement === 'right'
        ? `translate3d(${flickShift}px, 0, 0)`
        : placement === 'left'
          ? `translate3d(${-flickShift}px, 0, 0)`
          : placement === 'bottom'
            ? `translate3d(0, ${flickShift}px, 0)`
            : `translate3d(0, ${-flickShift}px, 0)`
      : undefined;

  const panelSizeStyle: CSSProperties = isHorizontal
    ? {
        width: customExtent !== null ? `${customExtent}px` : `${DEFAULT_HORIZONTAL_PX[resolvedSize]}px`,
        maxWidth: 'calc(100vw - 20px)',
        height: '100%',
      }
    : {
        width: '100%',
        maxWidth: '680px',
        height: customExtent !== null ? `${customExtent}px` : undefined,
        maxHeight: customExtent !== null ? '90vh' : `${DEFAULT_VERTICAL_VH[resolvedSize]}vh`,
      };

  // Sculpted 3D Crystal Edge Tab Grip Positioning (seamlessly built into leading edge)
  const gripZoneClass =
    placement === 'right'
      ? 'left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 py-6 px-2 cursor-ew-resize items-center justify-center'
      : placement === 'left'
        ? 'right-0 top-1/2 -translate-y-1/2 translate-x-1/2 py-6 px-2 cursor-ew-resize items-center justify-center'
        : placement === 'bottom'
          ? 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 cursor-ns-resize items-center justify-center'
          : 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 px-6 py-2 cursor-ns-resize items-center justify-center';

  const gripHousingClass = isHorizontal
    ? 'w-3.5 h-16 flex items-center justify-center'
    : 'h-3.5 w-16 flex items-center justify-center';

  const gripPillClass = isHorizontal
    ? isResizing
      ? 'w-[3.5px] h-10 rounded-full'
      : 'w-[3px] h-8 group-hover:h-10 rounded-full'
    : isResizing
      ? 'h-[3.5px] w-10 rounded-full'
      : 'h-[3px] w-8 group-hover:w-10 rounded-full';

  const node = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid={testId}
      data-placement={placement}
      className={`orias-drawer-backdrop fixed inset-0 z-50 flex ${
        isResizing ? 'orias-drawer-backdrop-resizing' : ''
      } ${closing ? 'orias-drawer-backdrop-closing' : ''} ${containerAlign}`}
      onClick={onClose}
    >
      {/* Dedicated Flick-Shift Wrapper so resize/flick transform never conflicts with entry/exit animation */}
      <div
        className={isHorizontal ? 'h-full flex' : 'w-full flex justify-center'}
        style={{
          transform: pushTransform,
          transition: isResizing ? 'none' : 'transform 240ms cubic-bezier(0.34, 1.38, 0.64, 1)',
        }}
      >
        <div
          ref={panelRef}
          onClick={(e) => e.stopPropagation()}
          onPointerMove={handlePanelPointerMove}
          style={panelSizeStyle}
          className={`${animClass} orias-drawer-wing relative flex flex-col ${
            isResizing ? 'orias-drawer-wing-resizing select-none' : 'transition-[width,height] duration-260 ease-out'
          } ${panelRadius} ${className}`}
        >
          {/* One-Shot Optical Glass Sheen on Open */}
          {!closing && <span aria-hidden="true" className="orias-modal-sheen-layer" />}

          {/* Integrated Leading-Edge Crystal Resize & Flick-Dismiss Grip */}
          {resizable && (
            <div
              role="separator"
              aria-orientation={isHorizontal ? 'vertical' : 'horizontal'}
              aria-label="Seret untuk mengubah ukuran atau sapu keluar untuk menutup"
              title="Seret untuk ubah ukuran · Klik-ganda untuk reset"
              onPointerDown={handleEdgePointerDown}
              onDoubleClick={(e) => {
                e.stopPropagation();
                setCustomExtent(null);
              }}
              className={`orias-drawer-grip-zone group absolute z-30 flex touch-none ${
                isResizing ? 'orias-drawer-grip-active' : ''
              } ${gripZoneClass}`}
            >
              <span aria-hidden="true" className={`orias-drawer-grip-housing ${gripHousingClass}`}>
                <span className={`orias-drawer-grip-pill block ${gripPillClass}`} />
              </span>
            </div>
          )}

          {/* Refined Golden Citrine Star Accent (Zero Harsh Black Stroke) */}
          {sparkle && (
            <span
              aria-hidden="true"
              className={`orias-nav-star-land pointer-events-none absolute z-20 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.52)] ${starPos}`}
            >
              <DrawerStar size={15} />
            </span>
          )}

          {/* Clean Seamless Header */}
          <div className={`relative z-10 ${padCfg.header} flex items-start justify-between shrink-0`}>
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
                  className={`font-display ${padCfg.title} font-extrabold text-[#1A1429] tracking-[-0.02em] leading-snug`}
                >
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-xs text-[#585F76] mt-0.5 leading-relaxed">{subtitle}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel"
              data-testid={`${testId}-close`}
              className="orias-modal-ctrl-btn w-8.5 h-8.5 inline-flex items-center justify-center text-[#585F76] hover:text-[#5227CC] cursor-pointer shrink-0"
            >
              <OriasAnimatedIcon iconId="close-x" size={14} variant="duotone-purple" compact />
            </button>
          </div>

          {/* Scrollable Content */}
          <OriasScrollArea
            surface="inset"
            edgeInset={8}
            className="relative z-10 flex-1 min-h-0 flex flex-col"
            viewportClassName={`flex-1 min-h-0 ${padCfg.body} ${bodyClassName}`}
          >
            {children}
          </OriasScrollArea>

          {/* Seamless Unified Footer (No harsh border-t divider box) */}
          {footer && (
            <div className={`relative z-10 ${padCfg.footer} shrink-0`}>
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}
