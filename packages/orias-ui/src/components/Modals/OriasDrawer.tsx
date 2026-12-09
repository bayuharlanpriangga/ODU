import { useEffect, useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasDrawerPlacement = 'right' | 'left' | 'bottom' | 'top';
export type OriasDrawerSize = 'sm' | 'md' | 'lg';

export interface OriasDrawerProps {
  /** Controls visibility of the drawer */
  open: boolean;
  /** Called on backdrop click, Escape key, or close button click */
  onClose: () => void;
  /** Edge from which the crystal drawer glides in (default `'right'`) */
  placement?: OriasDrawerPlacement;
  /** Width (for left/right) or max height (for top/bottom) preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Optional eyebrow label above the title */
  eyebrow?: string;
  /** Drawer heading title */
  title: string;
  /** Optional short subtitle under the title */
  subtitle?: string;
  /** Optional sticky footer (e.g. Checkout / Apply Filter buttons) */
  footer?: ReactNode;
  /** Drawer scrollable body content */
  children: ReactNode;
  /** Show twinkling Citrine star accent perched on the crystal corner (default true) */
  sparkle?: boolean;
  /** Additional classes on the drawer panel */
  className?: string;
  /** Additional classes on the scrollable body container */
  bodyClassName?: string;
  /** Test ID */
  testId?: string;
}

const HORIZONTAL_SIZE: Record<OriasDrawerSize, string> = {
  sm: 'max-w-[320px]',
  md: 'max-w-[420px]',
  lg: 'max-w-[560px]',
};

const VERTICAL_SIZE: Record<OriasDrawerSize, string> = {
  sm: 'max-h-[45vh]',
  md: 'max-h-[64vh]',
  lg: 'max-h-[84vh]',
};

const DRAWER_PAD_CFG: Record<
  OriasDrawerSize,
  { header: string; title: string; body: string; footer: string }
> = {
  sm: {
    header: 'px-4 pt-3.5 pb-3 gap-3',
    title: 'text-base',
    body: 'px-4 py-3.5',
    footer: 'px-4 py-3',
  },
  md: {
    header: 'px-5 pt-4 pb-3.5 gap-3.5',
    title: 'text-lg',
    body: 'px-5 py-4',
    footer: 'px-5 py-3.5',
  },
  lg: {
    header: 'px-6 pt-5 pb-4 gap-4',
    title: 'text-lg',
    body: 'px-6 py-5',
    footer: 'px-6 py-4',
  },
};

function DrawerStar({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasDrawer — Magical & Playful Slide-Over Side Sheet / Bottom Sheet
 * Floating frosted crystal panel with 4-color Orias Prism edge ribbon, buoyant spring
 * slide-in, twinkling Citrine star accent, Escape / backdrop dismiss, and tactile footer slot.
 */
export function OriasDrawer({
  open,
  onClose,
  placement = 'right',
  size,
  eyebrow,
  title,
  subtitle,
  footer,
  children,
  sparkle = true,
  className = '',
  bodyClassName = '',
  testId = 'orias-drawer',
}: OriasDrawerProps) {
  const titleId = useId();
  const resolvedSize = useOriasSize(size);
  const padCfg = DRAWER_PAD_CFG[resolvedSize];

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

  if (!open) return null;

  const isHorizontal = placement === 'left' || placement === 'right';
  const containerAlign =
    placement === 'right'
      ? 'justify-end items-stretch p-2.5 sm:p-3.5'
      : placement === 'left'
      ? 'justify-start items-stretch p-2.5 sm:p-3.5'
      : placement === 'bottom'
      ? 'items-end justify-center px-2 pt-8 pb-0 sm:px-4'
      : 'items-start justify-center px-2 pt-0 pb-8 sm:px-4';

  const panelRadius =
    placement === 'bottom'
      ? 'rounded-t-[28px] rounded-b-none'
      : placement === 'top'
      ? 'rounded-b-[28px] rounded-t-none'
      : 'rounded-[24px]';

  const panelDimensions = isHorizontal
    ? `w-full ${HORIZONTAL_SIZE[resolvedSize]} h-full`
    : `w-full max-w-[680px] ${VERTICAL_SIZE[resolvedSize]}`;

  const animClass = `orias-drawer-in-${placement}`;

  const prismRibbonStyle =
    placement === 'right'
      ? 'inset-y-4 left-0 w-[3.5px] rounded-r-full bg-gradient-to-b from-[#5227CC] via-[#49A6F2] to-[#FFD426]'
      : placement === 'left'
      ? 'inset-y-4 right-0 w-[3.5px] rounded-l-full bg-gradient-to-b from-[#5227CC] via-[#49A6F2] to-[#FFD426]'
      : placement === 'bottom'
      ? 'inset-x-6 top-0 h-[3.5px] rounded-b-full bg-gradient-to-r from-[#5227CC] via-[#49A6F2] to-[#FFD426]'
      : 'inset-x-6 bottom-0 h-[3.5px] rounded-t-full bg-gradient-to-r from-[#5227CC] via-[#49A6F2] to-[#FFD426]';

  const starPos =
    placement === 'left'
      ? '-top-2 -right-2'
      : placement === 'right'
      ? '-top-2 -left-2'
      : '-top-2 right-6';

  const node = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid={testId}
      data-placement={placement}
      className={`orias-mobile-backdrop-in fixed inset-0 z-50 flex bg-[#1A1429]/45 backdrop-blur-[2px] ${containerAlign}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${animClass} relative flex flex-col bg-white border border-[#D4DBE6] shadow-[0_24px_60px_-20px_rgba(45,20,120,0.42),0_0_0_1px_rgba(147,210,255,0.4)] ${panelRadius} ${panelDimensions} ${className}`}
      >
        {/* Signature 4-Color Orias Prism Edge Ribbon */}
        <span aria-hidden="true" className={`pointer-events-none absolute ${prismRibbonStyle}`} />

        {/* Twinkling Citrine Star Accent */}
        {sparkle && (
          <span
            aria-hidden="true"
            className={`orias-nav-star-land pointer-events-none absolute z-20 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.52)] ${starPos}`}
          >
            <DrawerStar size={16} />
          </span>
        )}

        {/* Tactile Drag-Pill Handle for Bottom Sheet */}
        {placement === 'bottom' && (
          <div className="pt-3 pb-1 flex justify-center shrink-0">
            <span
              aria-hidden="true"
              className="w-12 h-1.5 rounded-full bg-gradient-to-r from-[#D4C5FC] via-[#93D2FF] to-[#FFE270]"
            />
          </div>
        )}

        {/* Header */}
        <div className={`${padCfg.header} border-b border-[#E7EDF7] flex items-start justify-between shrink-0`}>
          <div className="min-w-0">
            {eyebrow && (
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC] mb-1">
                ✦ {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className={`font-display ${padCfg.title} font-extrabold text-[#1A1429] leading-snug`}
            >
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-[#545A6E] mt-1 leading-relaxed">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            data-testid={`${testId}-close`}
            className="w-8 h-8 rounded-[11px] bg-[#F5F7FC] border border-[#DCE4F2] inline-flex items-center justify-center text-[#545A6E] hover:bg-[#EFEAFE] hover:border-[#BFA8FC] hover:text-[#5227CC] transition-all cursor-pointer shrink-0 active:scale-95"
          >
            <OriasAnimatedIcon iconId="close-x" size={14} variant="duotone-purple" compact />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className={`flex-1 overflow-y-auto ${padCfg.body} ${bodyClassName}`}>{children}</div>

        {/* Optional Sticky Footer */}
        {footer && (
          <div className={`${padCfg.footer} border-t border-[#E7EDF7] bg-gradient-to-r from-[#FAF8FF] via-[#F7FBFF] to-[#FFFDF5] rounded-b-[24px] shrink-0`}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}
