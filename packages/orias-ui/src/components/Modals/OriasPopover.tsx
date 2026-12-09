import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

export type OriasPopoverPlacement = 'top' | 'bottom' | 'left' | 'right';
export type OriasPopoverAlign = 'start' | 'center' | 'end';
export type OriasPopoverTone = 'prism' | 'astral' | 'citrine' | 'ice';

export interface OriasPopoverProps {
  /** Trigger element that opens/closes the popover on click */
  trigger: ReactNode;
  /** Optional header title inside the floating crystal card */
  title?: string;
  /** Optional small pill badge shown above/beside the title */
  badge?: string;
  /** Optional leading icon/emblem inside the popover header */
  icon?: ReactNode;
  /** Rich interactive content inside the popover body (links, lists, forms, definitions, etc.) */
  content: ReactNode;
  /** Optional interactive footer row (action buttons, secondary links, etc.) */
  footer?: ReactNode;
  /** Which side of the trigger the popover opens on (default 'bottom') */
  placement?: OriasPopoverPlacement;
  /** Cross-axis alignment for top/bottom placements (default 'center') */
  align?: OriasPopoverAlign;
  /** Magis Playful crystal surface style (default 'prism') */
  tone?: OriasPopoverTone;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Controlled open state */
  open?: boolean;
  /** Initial uncontrolled open state */
  defaultOpen?: boolean;
  /** Callback whenever open state changes */
  onOpenChange?: (nextOpen: boolean) => void;
  /** Show top-right tactile close button (default true) */
  showCloseButton?: boolean;
  /** Show decorative animated Orias 4-point corner sparkles (default true) */
  showSparkles?: boolean;
  /** Optional width utility class override */
  widthClass?: string;
  /** Render wrapper as 'span' for inline text usage (e.g. inside <p>) or 'div' for block usage */
  inline?: boolean;
  disabled?: boolean;
  className?: string;
  testId?: string;
}

const POPOVER_SIZE_CFG: Record<
  OriasScaleSize,
  { width: string; header: string; title: string; body: string; footer: string; closeBtn: string }
> = {
  sm: {
    width: 'w-[min(268px,88vw)]',
    header: 'px-3 pt-2.5 pb-2 gap-2',
    title: 'text-[13.5px]',
    body: 'px-3 py-2.5 text-xs',
    footer: 'px-3 py-2',
    closeBtn: 'w-6 h-6 text-[11px]',
  },
  md: {
    width: 'w-[min(320px,86vw)]',
    header: 'px-4 pt-3.5 pb-2.5 gap-2.5',
    title: 'text-[15px]',
    body: 'px-4 py-3 text-[13px]',
    footer: 'px-4 py-2.5',
    closeBtn: 'w-7 h-7 text-xs',
  },
  lg: {
    width: 'w-[min(380px,90vw)]',
    header: 'px-5 pt-4 pb-3 gap-3',
    title: 'text-base',
    body: 'px-5 py-3.5 text-sm',
    footer: 'px-5 py-3',
    closeBtn: 'w-7.5 h-7.5 text-xs',
  },
};

const POP_ANIMATION: Record<OriasPopoverPlacement, string> = {
  top: 'orias-tooltip-pop-top',
  bottom: 'orias-tooltip-pop-bottom',
  left: 'orias-tooltip-pop-left',
  right: 'orias-tooltip-pop-right',
};

function resolveOuterPosition(
  placement: OriasPopoverPlacement,
  align: OriasPopoverAlign
): string {
  if (placement === 'left') return 'right-full top-1/2 -translate-y-1/2 mr-3.5';
  if (placement === 'right') return 'left-full top-1/2 -translate-y-1/2 ml-3.5';

  const vertical = placement === 'top' ? 'bottom-full mb-3.5' : 'top-full mt-3.5';
  const horizontal =
    align === 'start'
      ? 'left-0'
      : align === 'end'
      ? 'right-0'
      : 'left-1/2 -translate-x-1/2';

  return `${vertical} ${horizontal}`;
}

function resolveBeakPosition(
  placement: OriasPopoverPlacement,
  align: OriasPopoverAlign
): string {
  if (placement === 'left') {
    return '-right-[7px] top-1/2 -translate-y-1/2 border-r-[1.75px] border-t-[1.75px]';
  }
  if (placement === 'right') {
    return '-left-[7px] top-1/2 -translate-y-1/2 border-l-[1.75px] border-b-[1.75px]';
  }

  const horizontal =
    align === 'start'
      ? 'left-6'
      : align === 'end'
      ? 'right-6'
      : 'left-1/2 -translate-x-1/2';

  if (placement === 'top') {
    return `-bottom-[7px] ${horizontal} border-r-[1.75px] border-b-[1.75px]`;
  }
  return `-top-[7px] ${horizontal} border-l-[1.75px] border-t-[1.75px]`;
}

const POPOVER_TONE_STYLES: Record<
  OriasPopoverTone,
  {
    surface: string;
    beak: string;
    headerBorder: string;
    footerBorder: string;
    badge: string;
    title: string;
    body: string;
    closeBtn: string;
    starPrimary: string;
    starSecondary: string;
  }
> = {
  prism: {
    surface: 'orias-popover-prism text-[#1A1429]',
    beak: 'bg-[#FAF9FF] border-[#7C5AF0]',
    headerBorder: 'border-[#E6E2FA]',
    footerBorder: 'border-[#E6E2FA] bg-[#F8F6FF]/75',
    badge: 'bg-[#EFEAFE] border-[#D4C5FC] text-[#5227CC]',
    title: 'text-[#1A1429]',
    body: 'text-[#313852]',
    closeBtn:
      'bg-white border-[#D7D2F5] text-[#5227CC] hover:bg-[#EFEAFE] shadow-[0_2px_0_rgba(124,90,240,0.22)]',
    starPrimary: '#FFD426',
    starSecondary: '#49A6F2',
  },
  astral: {
    surface: 'orias-popover-astral text-[#F4F5FF]',
    beak: 'bg-[#211746] border-[#7C5AF0]',
    headerBorder: 'border-[#392970]',
    footerBorder: 'border-[#392970] bg-[#160F31]/80',
    badge: 'bg-[#2E2060] border-[#7C5AF0]/60 text-[#FFD426]',
    title: 'text-[#FFFFFF]',
    body: 'text-[#E3E7F7]',
    closeBtn:
      'bg-[#281C54] border-[#523B9E] text-[#FFD426] hover:bg-[#34246C] shadow-[0_2px_0_rgba(0,0,0,0.45)]',
    starPrimary: '#FFD426',
    starSecondary: '#93D2FF',
  },
  citrine: {
    surface: 'orias-popover-citrine text-[#1A1429]',
    beak: 'bg-[#FFF5C7] border-[#D4A300]',
    headerBorder: 'border-[#EDD37A]',
    footerBorder: 'border-[#EDD37A] bg-[#FFF8D8]/85',
    badge: 'bg-white/90 border-[#E5B800] text-[#7A5900]',
    title: 'text-[#2D2100]',
    body: 'text-[#43350B]',
    closeBtn:
      'bg-white/90 border-[#E5B800] text-[#7A5900] hover:bg-white shadow-[0_2px_0_rgba(212,163,0,0.3)]',
    starPrimary: '#5227CC',
    starSecondary: '#49A6F2',
  },
  ice: {
    surface: 'orias-popover-ice text-[#1A1429]',
    beak: 'bg-[#EFF8FF] border-[#49A6F2]',
    headerBorder: 'border-[#C6E6FF]',
    footerBorder: 'border-[#C6E6FF] bg-[#EDF7FF]/85',
    badge: 'bg-white border-[#93D2FF] text-[#0A549E]',
    title: 'text-[#122640]',
    body: 'text-[#244365]',
    closeBtn:
      'bg-white border-[#93D2FF] text-[#0A549E] hover:bg-[#E5F4FF] shadow-[0_2px_0_rgba(73,166,242,0.28)]',
    starPrimary: '#FFD426',
    starSecondary: '#5227CC',
  },
};

/**
 * OriasPopover — Interactive Magical Playful Floating Crystal Card
 * Unlike OriasTooltip (hover-only, pointer-events-none hint), OriasPopover is
 * click-triggered and fully interactive (`role="dialog"`): supports rich headers,
 * category badges, interactive buttons/links/forms in body & footer, close control,
 * tactile 3D crystal plinth depth, prismatic border, and animated corner sparkles.
 */
export function OriasPopover({
  trigger,
  title,
  badge,
  icon,
  content,
  footer,
  placement = 'bottom',
  align = 'center',
  tone = 'prism',
  size,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  showCloseButton = true,
  showSparkles = true,
  widthClass,
  inline = false,
  disabled = false,
  className = '',
  testId = 'orias-popover',
}: OriasPopoverProps) {
  const resolvedSize = useOriasSize(size);
  const popSz = POPOVER_SIZE_CFG[resolvedSize];
  const effectiveWidthClass = widthClass ?? popSz.width;
  const popoverId = useId();
  const titleId = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const rootRef = useRef<HTMLSpanElement | null>(null);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen, setOpen]);

  const styleCfg = POPOVER_TONE_STYLES[tone];
  const outerPos = resolveOuterPosition(placement, align);
  const beakPos = resolveBeakPosition(placement, align);

  return (
    <span
      ref={rootRef}
      data-testid={testId}
      data-open={isOpen ? 'true' : 'false'}
      data-tone={tone}
      className={`relative ${inline ? 'inline-block align-baseline' : 'inline-flex items-center w-fit h-fit self-start'} ${className}`}
    >
      <span
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-expanded={isOpen}
        aria-controls={isOpen ? popoverId : undefined}
        aria-haspopup="dialog"
        aria-disabled={disabled || undefined}
        data-testid={`${testId}-trigger`}
        onClick={(e) => {
          if (disabled) return;
          e.stopPropagation();
          setOpen(!isOpen);
        }}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(!isOpen);
          }
        }}
        className={inline ? 'inline cursor-pointer' : 'inline-flex items-center cursor-pointer'}
      >
        {trigger}
      </span>

      {isOpen && !disabled && (
        <span
          id={popoverId}
          role="dialog"
          aria-labelledby={title ? titleId : undefined}
          data-testid={`${testId}-panel`}
          data-placement={placement}
          data-tone={tone}
          data-size={resolvedSize}
          onClick={(e) => e.stopPropagation()}
          className={`pointer-events-auto absolute z-50 block ${effectiveWidthClass} ${outerPos}`}
        >
          <span
            className={`relative block rounded-[20px] text-left ${POP_ANIMATION[placement]} ${styleCfg.surface}`}
          >
            {/* Floating Animated Orias Corner Stardust Sparkles */}
            {showSparkles && (
              <>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="orias-tooltip-glint pointer-events-none absolute -top-2.5 -right-2.5 z-20"
                >
                  <path
                    d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
                    fill={styleCfg.starPrimary}
                    stroke="#1A1429"
                    strokeWidth="0.6"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="orias-tooltip-glint pointer-events-none absolute -bottom-2 -left-2 z-20"
                  style={{ animationDelay: '260ms' }}
                >
                  <path
                    d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
                    fill={styleCfg.starSecondary}
                  />
                </svg>
              </>
            )}

            {/* Header Band */}
            {(title || badge || icon || showCloseButton) && (
              <span
                className={`flex items-start justify-between ${popSz.header} border-b ${styleCfg.headerBorder}`}
              >
                <span className="flex items-start gap-2.5 min-w-0">
                  {icon && (
                    <span className="shrink-0 mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-[10px] bg-white/80 border border-[#D8CEFF] shadow-[0_2px_0_rgba(82,39,204,0.16)]">
                      {icon}
                    </span>
                  )}
                  <span className="block min-w-0">
                    {badge && (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 mb-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider leading-none ${styleCfg.badge}`}
                      >
                        <span aria-hidden="true">✦</span>
                        <span>{badge}</span>
                      </span>
                    )}
                    {title && (
                      <span
                        id={titleId}
                        className={`block font-display ${popSz.title} font-extrabold tracking-tight leading-snug ${styleCfg.title}`}
                      >
                        {title}
                      </span>
                    )}
                  </span>
                </span>

                {showCloseButton && (
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Tutup popover"
                    data-testid={`${testId}-close`}
                    className={`shrink-0 ${popSz.closeBtn} rounded-[9px] border inline-flex items-center justify-center font-extrabold transition-transform duration-150 active:translate-y-[1px] cursor-pointer ${styleCfg.closeBtn}`}
                  >
                    ✕
                  </button>
                )}
              </span>
            )}

            {/* Interactive Rich Body */}
            <span className={`block ${popSz.body} leading-relaxed ${styleCfg.body}`}>
              {content}
            </span>

            {/* Optional Interactive Footer Actions */}
            {footer && (
              <span
                className={`flex flex-wrap items-center justify-between gap-2 ${popSz.footer} rounded-b-[18px] border-t ${styleCfg.footerBorder}`}
              >
                {footer}
              </span>
            )}

            {/* Sculpted Diamond Crystal Beak Pointer */}
            <span
              aria-hidden="true"
              className={`absolute w-3 h-3 rotate-45 ${beakPos} ${styleCfg.beak}`}
            />
          </span>
        </span>
      )}
    </span>
  );
}
