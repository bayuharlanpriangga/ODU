import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

export type OriasTooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export type OriasTooltipTone = 'prism' | 'astral' | 'citrine' | 'ice';
export type OriasTooltipTrigger = 'hover' | 'click';

export interface OriasTooltipProps {
  /** Primary tooltip message or rich custom content */
  content: ReactNode;
  /** Optional bold crystal header title inside the tooltip */
  title?: string;
  /** Optional keyboard shortcut pill (e.g. "⌘K" or "Shift+R") */
  shortcut?: string;
  /** Which side of the trigger the floating tooltip spawns from */
  placement?: OriasTooltipPlacement;
  /** Visual crystal surface style (default 'prism') */
  tone?: OriasTooltipTone;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Open on hover+focus (default) or toggle on click */
  trigger?: OriasTooltipTrigger;
  /** Hover open delay in ms (default 90ms) */
  delayMs?: number;
  /** Show decorative animated corner stardust glints (default true) */
  showSparkles?: boolean;
  /** Optional maximum width CSS class override */
  maxWidthClass?: string;
  /** Stretch tooltip trigger wrapper to full width of its container (useful for progress bars & cards) */
  fullWidth?: boolean;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  testId?: string;
}

const TOOLTIP_SIZE_CFG: Record<
  OriasScaleSize,
  { maxWidth: string; pad: string; text: string }
> = {
  sm: { maxWidth: 'max-w-[min(220px,84vw)]', pad: 'px-2.5 py-2 rounded-[13px]', text: 'text-[11px]' },
  md: { maxWidth: 'max-w-[min(260px,86vw)]', pad: 'px-3.5 py-2.5 rounded-[16px]', text: 'text-xs' },
  lg: { maxWidth: 'max-w-[min(310px,90vw)]', pad: 'px-4 py-3 rounded-[18px]', text: 'text-[13px]' },
};

const POP_ANIMATION: Record<OriasTooltipPlacement, string> = {
  top: 'orias-tooltip-pop-top',
  bottom: 'orias-tooltip-pop-bottom',
  left: 'orias-tooltip-pop-left',
  right: 'orias-tooltip-pop-right',
};

const BEAK_EDGE_CLASS: Record<OriasTooltipPlacement, string> = {
  top: '-bottom-[6px] border-r-[1.5px] border-b-[1.5px]',
  bottom: '-top-[6px] border-l-[1.5px] border-t-[1.5px]',
  left: '-right-[6px] border-r-[1.5px] border-t-[1.5px]',
  right: '-left-[6px] border-l-[1.5px] border-b-[1.5px]',
};

const TONE_STYLES: Record<
  OriasTooltipTone,
  {
    surface: string;
    beak: string;
    title: string;
    body: string;
    star: string;
    shortcut: string;
  }
> = {
  prism: {
    surface:
      'orias-tooltip-prism text-[#1A1429]',
    beak: 'bg-[#F5F8FF] border-[#7C5AF0]',
    title: 'text-[#5227CC]',
    body: 'text-[#313852]',
    star: '#FFD426',
    shortcut: 'bg-[#EFEAFE] border-[#D4C5FC] text-[#5227CC]',
  },
  astral: {
    surface:
      'border-[1.5px] border-[#7C5AF0] bg-gradient-to-br from-[#23154A] via-[#1A1429] to-[#112546] text-white shadow-[0_6px_0_rgba(82,39,204,0.34),0_20px_36px_-14px_rgba(26,20,41,0.68)]',
    beak: 'bg-[#1D163A] border-[#7C5AF0]',
    title: 'text-[#FFD426]',
    body: 'text-[#E8EEFF]',
    star: '#FFD426',
    shortcut: 'bg-white/12 border-white/25 text-[#FFE885]',
  },
  citrine: {
    surface:
      'border-2 border-[#1A1429] bg-gradient-to-br from-[#FFFDF2] via-[#FFF4BD] to-[#FFE270] text-[#1A1429] shadow-[0_5px_0_#D4A500,0_18px_30px_-14px_rgba(229,184,0,0.55)]',
    beak: 'bg-[#FFEB94] border-[#1A1429]',
    title: 'text-[#5227CC]',
    body: 'text-[#2D2300]',
    star: '#5227CC',
    shortcut: 'bg-white/85 border-[#1A1429]/25 text-[#1A1429]',
  },
  ice: {
    surface:
      'border-[1.5px] border-[#49A6F2] bg-gradient-to-br from-[#FFFFFF] via-[#EFF8FF] to-[#D9EEFF] text-[#1A1429] shadow-[0_5px_0_rgba(73,166,242,0.32),0_18px_32px_-14px_rgba(10,84,158,0.32)]',
    beak: 'bg-[#E5F4FF] border-[#49A6F2]',
    title: 'text-[#0A549E]',
    body: 'text-[#204266]',
    star: '#49A6F2',
    shortcut: 'bg-white border-[#93D2FF] text-[#0A549E]',
  },
};

/**
 * OriasTooltip — Magical Playful Floating Crystal Hint Bubble
 * Features 4 iconic Orias crystal surfaces (prism, astral, citrine, ice),
 * directional chromatic spring-pop physics, floating corner stardust sparkles,
 * sculpted diamond beak pointer, keyboard shortcut badges, and full a11y support.
 */
export function OriasTooltip({
  content,
  title,
  shortcut,
  placement = 'top',
  tone = 'prism',
  size,
  trigger = 'hover',
  delayMs = 90,
  showSparkles = true,
  maxWidthClass,
  fullWidth = false,
  disabled = false,
  children,
  className = '',
  testId = 'orias-tooltip',
}: OriasTooltipProps) {
  const resolvedSize = useOriasSize(size);
  const tipSz = TOOLTIP_SIZE_CFG[resolvedSize];
  const effectiveMaxWidth = maxWidthClass ?? tipSz.maxWidth;
  const tooltipId = useId();
  const [open, setOpen] = useState(false);
  const [resolvedPlacement, setResolvedPlacement] =
    useState<OriasTooltipPlacement>(placement);
  const [portalCoords, setPortalCoords] = useState<{
    left: number;
    top: number;
    beakStyle: CSSProperties;
  } | null>(null);

  const rootRef = useRef<HTMLSpanElement | null>(null);
  const bubbleRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const updatePosition = useCallback(() => {
    const triggerEl = rootRef.current;
    const bubbleEl = bubbleRef.current;
    if (!triggerEl || !bubbleEl) return;

    const triggerRect = triggerEl.getBoundingClientRect();
    const bubbleRect = bubbleEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 11;
    const pad = 10;

    let nextPlacement: OriasTooltipPlacement = placement;
    if (
      placement === 'top' &&
      triggerRect.top < bubbleRect.height + gap + pad &&
      vh - triggerRect.bottom > triggerRect.top
    ) {
      nextPlacement = 'bottom';
    } else if (
      placement === 'bottom' &&
      vh - triggerRect.bottom < bubbleRect.height + gap + pad &&
      triggerRect.top > vh - triggerRect.bottom
    ) {
      nextPlacement = 'top';
    } else if (
      placement === 'left' &&
      triggerRect.left < bubbleRect.width + gap + pad &&
      vw - triggerRect.right > triggerRect.left
    ) {
      nextPlacement = 'right';
    } else if (
      placement === 'right' &&
      vw - triggerRect.right < bubbleRect.width + gap + pad &&
      triggerRect.left > vw - triggerRect.right
    ) {
      nextPlacement = 'left';
    }

    const triggerCenterX = triggerRect.left + triggerRect.width / 2;
    const triggerCenterY = triggerRect.top + triggerRect.height / 2;

    let left = 0;
    let top = 0;
    let beakStyle: CSSProperties = {};

    if (nextPlacement === 'top' || nextPlacement === 'bottom') {
      const idealLeft = triggerCenterX - bubbleRect.width / 2;
      left = Math.max(pad, Math.min(idealLeft, vw - bubbleRect.width - pad));
      top =
        nextPlacement === 'top'
          ? Math.max(pad, triggerRect.top - bubbleRect.height - gap)
          : Math.min(vh - bubbleRect.height - pad, triggerRect.bottom + gap);

      const beakLeft = Math.max(
        14,
        Math.min(triggerCenterX - left, bubbleRect.width - 14)
      );
      beakStyle = { left: `${beakLeft}px`, transform: 'translateX(-50%) rotate(45deg)' };
    } else {
      const idealTop = triggerCenterY - bubbleRect.height / 2;
      top = Math.max(pad, Math.min(idealTop, vh - bubbleRect.height - pad));
      left =
        nextPlacement === 'left'
          ? Math.max(pad, triggerRect.left - bubbleRect.width - gap)
          : Math.min(vw - bubbleRect.width - pad, triggerRect.right + gap);

      const beakTop = Math.max(
        12,
        Math.min(triggerCenterY - top, bubbleRect.height - 12)
      );
      beakStyle = { top: `${beakTop}px`, transform: 'translateY(-50%) rotate(45deg)' };
    }

    setResolvedPlacement(nextPlacement);
    setPortalCoords({ left, top, beakStyle });
  }, [placement]);

  useLayoutEffect(() => {
    if (!open || disabled) {
      setPortalCoords(null);
      return;
    }
    updatePosition();
    const raf = window.requestAnimationFrame(updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, disabled, updatePosition, content, title]);

  // Dismiss on Escape or outside click (when click-triggered)
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (
        trigger === 'click' &&
        rootRef.current &&
        !rootRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open, trigger]);

  const scheduleOpen = () => {
    if (disabled) return;
    clearTimer();
    if (delayMs <= 0) {
      setOpen(true);
      return;
    }
    timerRef.current = window.setTimeout(() => setOpen(true), delayMs);
  };

  const scheduleClose = () => {
    clearTimer();
    setOpen(false);
  };

  const styleCfg = TONE_STYLES[tone];

  return (
    <span
      ref={rootRef}
      data-testid={testId}
      data-open={open ? 'true' : 'false'}
      className={`relative ${fullWidth ? 'flex w-full' : 'inline-flex'} items-center ${className}`}
      onMouseEnter={trigger === 'hover' ? scheduleOpen : undefined}
      onMouseLeave={trigger === 'hover' ? scheduleClose : undefined}
      onFocus={trigger === 'hover' ? scheduleOpen : undefined}
      onBlur={trigger === 'hover' ? scheduleClose : undefined}
      onClick={
        trigger === 'click' && !disabled
          ? () => setOpen((prev) => !prev)
          : undefined
      }
    >
      <span
        aria-describedby={open ? tooltipId : undefined}
        className={fullWidth ? 'block w-full' : 'inline-flex items-center'}
      >
        {children}
      </span>

      {/* Portal Tooltip Bubble — renders on document.body (z-[95]) so overflow-hidden/scroll containers NEVER clip it */}
      {open &&
        !disabled &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={bubbleRef}
            id={tooltipId}
            role="tooltip"
            data-testid={`${testId}-bubble`}
            data-placement={resolvedPlacement}
            data-tone={tone}
            data-size={resolvedSize}
            className={`pointer-events-none fixed z-[95] w-max ${effectiveMaxWidth}`}
            style={
              portalCoords
                ? { left: `${portalCoords.left}px`, top: `${portalCoords.top}px` }
                : { left: '-9999px', top: '-9999px', opacity: 0 }
            }
          >
            {/* Inner Animated Magical Crystal Card */}
            <span
              className={`relative block ${tipSz.pad} text-left ${POP_ANIMATION[resolvedPlacement]} ${styleCfg.surface}`}
            >
              {/* Playful Animated Corner Stardust Sparkles */}
              {showSparkles && (
                <>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="orias-tooltip-glint pointer-events-none absolute -top-2 -right-2"
                  >
                    <path
                      d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
                      fill="#FFD426"
                    />
                  </svg>
                  <svg
                    width="8"
                    height="8"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="orias-tooltip-glint pointer-events-none absolute -bottom-1.5 -left-1.5"
                    style={{ animationDelay: '220ms' }}
                  >
                    <path
                      d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
                      fill="#49A6F2"
                    />
                  </svg>
                </>
              )}

              {/* Header Row (Optional Title + Star + Shortcut Pill) */}
              {(title || shortcut) && (
                <span className="flex items-center justify-between gap-2 mb-1">
                  {title ? (
                    <span
                      className={`inline-flex items-center gap-1 font-display text-[11px] font-extrabold tracking-tight ${styleCfg.title}`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ color: styleCfg.star }}
                        className="text-xs leading-none"
                      >
                        ✦
                      </span>
                      <span>{title}</span>
                    </span>
                  ) : (
                    <span />
                  )}
                  {shortcut && (
                    <kbd
                      className={`inline-flex items-center rounded-[6px] border px-1.5 py-0.5 font-mono text-[9px] font-extrabold leading-none ${styleCfg.shortcut}`}
                    >
                      {shortcut}
                    </kbd>
                  )}
                </span>
              )}

              {/* Main Content */}
              <span className={`flex items-start gap-1.5 ${tipSz.text} font-semibold leading-snug ${styleCfg.body}`}>
                {!title && (
                  <span
                    aria-hidden="true"
                    style={{ color: styleCfg.star }}
                    className="shrink-0 mt-0.5 text-[11px] leading-none"
                  >
                    ✦
                  </span>
                )}
                <span>{content}</span>
              </span>

              {/* Sculpted Crystal Beak Pointer (tracks trigger center even when viewport-clamped) */}
              <span
                aria-hidden="true"
                className={`absolute w-2.5 h-2.5 ${BEAK_EDGE_CLASS[resolvedPlacement]} ${styleCfg.beak}`}
                style={portalCoords?.beakStyle}
              />
            </span>
          </span>,
          document.body
        )}
    </span>
  );
}
