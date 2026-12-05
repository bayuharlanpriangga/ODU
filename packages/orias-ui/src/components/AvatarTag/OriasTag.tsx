import type { ReactNode } from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';

export type OriasTagVariant = 'prism' | 'soft' | 'outline' | 'solid';
export type OriasTagStatus = 'default' | 'info' | 'success' | 'warning' | 'danger';
export type OriasTagSize = 'sm' | 'md' | 'lg';

export interface OriasTagProps {
  children: ReactNode;
  /** Visual framing style within the Orias Prism system (default `'prism'`) */
  variant?: OriasTagVariant;
  /** Optional semantic status for state badges (default `'default'`) */
  status?: OriasTagStatus;
  /** Size scale (default `'md'`) */
  size?: OriasTagSize;
  /** Optional official Orias icon ID */
  iconId?: string;
  /** Optional status indicator dot */
  dot?: boolean;
  /** Optional iconic 4-point Citrine star sparkle */
  sparkle?: boolean;
  /** Interactive selected state (turns into a toggleable filter chip) */
  selected?: boolean;
  /** Click handler for interactive filter/selectable tags */
  onClick?: () => void;
  /** Show remove (`×`) button */
  removable?: boolean;
  /** Called when remove button is clicked */
  onRemove?: () => void;
  className?: string;
  testId?: string;
}

const SIZE_CLASSES: Record<OriasTagSize, { pad: string; text: string; icon: number; dot: string }> = {
  sm: { pad: 'px-2 py-0.5 gap-1', text: 'text-[10.5px]', icon: 11, dot: 'w-1.5 h-1.5' },
  md: { pad: 'px-3 py-1 gap-1.5', text: 'text-xs', icon: 13, dot: 'w-2 h-2' },
  lg: { pad: 'px-3.5 py-1.5 gap-2', text: 'text-[13px]', icon: 15, dot: 'w-2 h-2' },
};

const STATUS_STYLES: Record<Exclude<OriasTagStatus, 'default'>, { box: string; dot: string }> = {
  info: {
    box: 'bg-[#EAF6FF] border-[#93D2FF] text-[#0A549E] shadow-[0_2px_0_rgba(147,210,255,0.45)]',
    dot: 'bg-[#49A6F2]',
  },
  success: {
    box: 'bg-[#ECFDF5] border-[#86EFAC] text-[#065F46] shadow-[0_2px_0_rgba(134,239,172,0.45)]',
    dot: 'bg-[#10B981]',
  },
  warning: {
    box: 'bg-[#FFFBE6] border-[#F5D66B] text-[#854D0E] shadow-[0_2px_0_rgba(245,214,107,0.5)]',
    dot: 'bg-[#F59E0B]',
  },
  danger: {
    box: 'bg-[#FFF1F4] border-[#F9A8B8] text-[#9F1239] shadow-[0_2px_0_rgba(249,168,184,0.45)]',
    dot: 'bg-[#E53E6A]',
  },
};

function TagSparkle({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M8 0.8L9.85 6.15L15.2 8L9.85 9.85L8 15.2L6.15 9.85L0.8 8L6.15 6.15L8 0.8Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasTag — Tactile Magical & Playful Chip / Filter Tag / Semantic Status Badge
 * Supports selectable filter mode, removable chips, official Orias icons, and sparkle accents.
 */
export function OriasTag({
  children,
  variant = 'prism',
  status = 'default',
  size = 'md',
  iconId,
  dot = false,
  sparkle = false,
  selected = false,
  onClick,
  removable = false,
  onRemove,
  className = '',
  testId = 'orias-tag',
}: OriasTagProps) {
  const sz = SIZE_CLASSES[size];

  let surfaceClass = '';
  let dotColorClass = 'bg-[#5227CC]';

  if (selected) {
    surfaceClass =
      'bg-gradient-to-r from-[#5227CC] via-[#5E38DC] to-[#49A6F2] border-[#3F1AA8] text-white shadow-[0_2.5px_0_rgba(59,24,153,0.45)]';
    dotColorClass = 'bg-[#FFD426]';
  } else if (status !== 'default') {
    surfaceClass = STATUS_STYLES[status].box;
    dotColorClass = STATUS_STYLES[status].dot;
  } else if (variant === 'solid') {
    surfaceClass =
      'bg-[#5227CC] border-[#3B179E] text-white shadow-[0_2px_0_rgba(45,17,128,0.45)]';
    dotColorClass = 'bg-[#FFD426]';
  } else if (variant === 'soft') {
    surfaceClass =
      'bg-[#F3EEFF] border-[#D8CBFD] text-[#5227CC] shadow-[0_2px_0_rgba(216,203,253,0.5)]';
    dotColorClass = 'bg-[#5227CC]';
  } else if (variant === 'outline') {
    surfaceClass =
      'bg-white border-[#D4DBE6] text-[#1A1429] shadow-[0_2px_0_rgba(212,219,230,0.65)] hover:border-[#93D2FF]';
    dotColorClass = 'bg-[#49A6F2]';
  } else {
    // 'prism' default
    surfaceClass =
      'bg-gradient-to-r from-[#F6F2FF] via-[#EFF7FF] to-[#FFFDF0] border-[#C8D9F7] text-[#1A1429] shadow-[0_2px_0_rgba(147,210,255,0.5)]';
    dotColorClass = 'bg-[#5227CC]';
  }

  const interactiveClass = onClick
    ? 'cursor-pointer transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]'
    : '';

  const content = (
    <>
      {dot && <span aria-hidden="true" className={`rounded-full shrink-0 ${sz.dot} ${dotColorClass}`} />}
      {sparkle && <TagSparkle size={sz.icon} />}
      {iconId && (
        <OriasAnimatedIcon
          iconId={iconId}
          size={sz.icon + 1}
          variant={selected || variant === 'solid' ? 'citrine-accent' : 'duotone-purple'}
          compact
        />
      )}
      <span className="truncate font-semibold leading-tight">{children}</span>
    </>
  );

  if (onClick && !removable) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        data-testid={testId}
        className={`inline-flex items-center rounded-full border select-none ${sz.pad} ${sz.text} ${surfaceClass} ${interactiveClass} ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      data-testid={testId}
      className={`inline-flex items-center rounded-full border select-none ${sz.pad} ${sz.text} ${surfaceClass} ${className}`}
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="inline-flex items-center gap-1.5 cursor-pointer focus:outline-none"
        >
          {content}
        </button>
      ) : (
        content
      )}

      {removable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          aria-label="Hapus tag"
          data-testid={`${testId}-remove`}
          className={`ml-0.5 w-4 h-4 rounded-full inline-flex items-center justify-center text-[11px] font-bold leading-none transition-colors cursor-pointer ${
            selected || variant === 'solid'
              ? 'hover:bg-white/25 text-white'
              : 'hover:bg-[#5227CC]/12 text-[#545A6E] hover:text-[#5227CC]'
          }`}
        >
          ×
        </button>
      )}
    </span>
  );
}
