import { useEffect, useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface OriasModalProps {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Modal size preset (default follows OriasProvider, which defaults to `'sm'`) */
  size?: OriasModalSize | 'auto';
  footer?: ReactNode;
  children: ReactNode;
  /** Extra classes on the modal card container (e.g. custom max-w-[...]) */
  className?: string;
  /** Extra classes on the scrollable body container */
  bodyClassName?: string;
  testId?: string;
}

const MODAL_SIZE_CFG: Record<
  OriasModalSize,
  {
    maxWidth: string;
    headerPad: string;
    titleText: string;
    subtitleText: string;
    closeBtn: string;
    closeIcon: number;
    bodyPad: string;
    footerPad: string;
    starSize: number;
  }
> = {
  sm: {
    maxWidth: 'max-w-[400px]',
    headerPad: 'px-4 pt-3.5 pb-3 gap-3',
    titleText: 'text-base sm:text-lg',
    subtitleText: 'text-[11.5px]',
    closeBtn: 'w-8 h-8 rounded-[9px]',
    closeIcon: 14,
    bodyPad: 'px-4 py-3.5',
    footerPad: 'px-4 py-3 gap-2',
    starSize: 14,
  },
  md: {
    maxWidth: 'max-w-lg',
    headerPad: 'px-5 pt-4 pb-3.5 gap-3.5',
    titleText: 'text-lg sm:text-xl',
    subtitleText: 'text-xs',
    closeBtn: 'w-8.5 h-8.5 rounded-[10px]',
    closeIcon: 15,
    bodyPad: 'px-5 py-4',
    footerPad: 'px-5 py-3.5 gap-2.5',
    starSize: 15,
  },
  lg: {
    maxWidth: 'max-w-2xl',
    headerPad: 'px-6 pt-5 pb-4 gap-4',
    titleText: 'text-xl sm:text-2xl',
    subtitleText: 'text-xs',
    closeBtn: 'w-9 h-9 rounded-[11px]',
    closeIcon: 16,
    bodyPad: 'px-6 py-5',
    footerPad: 'px-6 py-4 gap-3',
    starSize: 16,
  },
  xl: {
    maxWidth: 'max-w-4xl',
    headerPad: 'px-6 pt-5 pb-4 gap-4',
    titleText: 'text-xl sm:text-2xl',
    subtitleText: 'text-xs',
    closeBtn: 'w-9 h-9 rounded-[11px]',
    closeIcon: 16,
    bodyPad: 'px-6 py-5',
    footerPad: 'px-6 py-4 gap-3',
    starSize: 16,
  },
  full: {
    maxWidth: 'max-w-[calc(100vw-24px)]',
    headerPad: 'px-4 sm:px-6 pt-4 pb-3.5 gap-3',
    titleText: 'text-lg sm:text-xl',
    subtitleText: 'text-xs',
    closeBtn: 'w-8.5 h-8.5 rounded-[10px]',
    closeIcon: 15,
    bodyPad: 'px-4 sm:px-6 py-4',
    footerPad: 'px-4 sm:px-6 py-3.5 gap-2.5',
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

/**
 * OriasModal — Reusable Magical & Playful Crystal Dialog
 * Features rounded 4-color prism gradient border, buoyant pop-in spring animation,
 * twinkling Citrine corner star, soft frosted lavender-ink backdrop, and full Escape / backdrop dismiss.
 * Defaults cleanly to `'sm'` (mobile-friendly compact dialog) and scales smoothly up to `'xl'` / `'full'`.
 */
export function OriasModal({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  size,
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
  const cfg = MODAL_SIZE_CFG[resolvedSize];

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const dialogNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid={testId}
      data-size={resolvedSize}
      className="orias-mobile-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1A1429]/48"
      onClick={onClose}
    >
      <div
        className={`orias-modal-prism relative ${cfg.maxWidth} w-full max-h-[90vh] flex flex-col ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Twinkling Citrine Star Accent perched on Top-Right Crystal Rim */}
        <span
          aria-hidden="true"
          className="orias-nav-star-land pointer-events-none absolute -top-2 -right-2 z-20 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.52)]"
        >
          <ModalCornerStar size={cfg.starSize} />
        </span>

        {/* Crystal Header */}
        <div className={`${cfg.headerPad} border-b border-[#E5EAF4] flex items-start justify-between shrink-0`}>
          <div className="min-w-0">
            {eyebrow && (
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#5227CC]">
                {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className={`mt-0.5 font-display ${cfg.titleText} font-bold text-[#1A1429] tracking-[-0.02em] leading-snug`}
            >
              {title}
            </h2>
            {subtitle && (
              <p className={`mt-0.5 ${cfg.subtitleText} text-[#545A6E] leading-relaxed`}>
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup ${title}`}
            className={`orias-dropdown-trigger ${cfg.closeBtn} inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] shrink-0 cursor-pointer`}
          >
            <OriasAnimatedIcon iconId="close" size={cfg.closeIcon} variant="duotone-purple" compact />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className={`flex-1 overflow-y-auto ${cfg.bodyPad} ${bodyClassName}`}>{children}</div>

        {/* Optional Footer Bar */}
        {footer && (
          <div className={`${cfg.footerPad} bg-gradient-to-r from-[#F9F8FF]/90 via-[#F6FAFF]/90 to-[#FFFDF5]/90 border-t border-[#E5EAF4] rounded-b-[20px] flex flex-wrap items-center justify-between shrink-0`}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(dialogNode, document.body) : dialogNode;
}
