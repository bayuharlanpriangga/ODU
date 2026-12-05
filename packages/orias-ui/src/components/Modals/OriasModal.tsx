import { useEffect, useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';

export type OriasModalSize = 'sm' | 'md' | 'lg';

interface OriasModalProps {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  size?: OriasModalSize;
  footer?: ReactNode;
  children: ReactNode;
  testId?: string;
}

const SIZE_CLASSES: Record<OriasModalSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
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
 */
export function OriasModal({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  size = 'md',
  footer,
  children,
  testId = 'orias-modal-dialog',
}: OriasModalProps) {
  const titleId = useId();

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
      className="orias-mobile-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1429]/48"
      onClick={onClose}
    >
      <div
        className={`orias-modal-prism relative ${SIZE_CLASSES[size]} w-full max-h-[88vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Twinkling Citrine Star Accent perched on Top-Right Crystal Rim */}
        <span
          aria-hidden="true"
          className="orias-nav-star-land pointer-events-none absolute -top-2 -right-2 z-20 inline-flex drop-shadow-[0_2px_4px_rgba(229,184,0,0.52)]"
        >
          <ModalCornerStar size={16} />
        </span>

        {/* Crystal Header */}
        <div className="px-6 pt-5 pb-4 border-b border-[#E5EAF4] flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            {eyebrow && (
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5227CC]">
                {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#1A1429] tracking-[-0.02em]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs text-[#545A6E] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup ${title}`}
            className="orias-dropdown-trigger w-9 h-9 rounded-[11px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] shrink-0 cursor-pointer"
          >
            <OriasAnimatedIcon iconId="close" size={16} variant="duotone-purple" compact />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {/* Optional Footer Bar */}
        {footer && (
          <div className="px-6 py-4 bg-gradient-to-r from-[#F9F8FF]/90 via-[#F6FAFF]/90 to-[#FFFDF5]/90 border-t border-[#E5EAF4] rounded-b-[20px] flex flex-wrap items-center justify-between gap-3 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(dialogNode, document.body) : dialogNode;
}
