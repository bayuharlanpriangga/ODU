import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { TONE_META, type NotificationTone } from './shared';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

export type { NotificationTone } from './shared';

export interface OriasBannerProps {
  tone: NotificationTone;
  title: string;
  message: string;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  className?: string;
  testId?: string;
}

const BANNER_SIZE_CFG: Record<
  OriasScaleSize,
  {
    shell: string;
    iconBox: string;
    iconSize: number;
    title: string;
    message: string;
    actionBtn: string;
    closeBtn: string;
  }
> = {
  sm: {
    shell: 'rounded-[14px] px-3 py-2.5 gap-2.5',
    iconBox: 'w-7.5 h-7.5 rounded-[9px]',
    iconSize: 15,
    title: 'text-xs',
    message: 'text-[11px]',
    actionBtn: 'px-2.5 py-1 rounded-[8px] text-[11px]',
    closeBtn: 'w-7 h-7 rounded-[8px]',
  },
  md: {
    shell: 'rounded-[16px] px-4 py-3.5 gap-3.5',
    iconBox: 'w-9 h-9 rounded-[11px]',
    iconSize: 18,
    title: 'text-sm',
    message: 'text-xs',
    actionBtn: 'px-3 py-1.5 rounded-[10px] text-xs',
    closeBtn: 'w-8 h-8 rounded-[9px]',
  },
  lg: {
    shell: 'rounded-[18px] px-5 py-4 gap-4',
    iconBox: 'w-10 h-10 rounded-[12px]',
    iconSize: 20,
    title: 'text-base',
    message: 'text-[13px]',
    actionBtn: 'px-3.5 py-2 rounded-[11px] text-xs',
    closeBtn: 'w-9 h-9 rounded-[10px]',
  },
};

/**
 * OriasBanner — Full-width magical crystal announcement & status banner
 */
export function OriasBanner({
  tone,
  title,
  message,
  size: rawSize,
  actionLabel,
  onAction,
  onDismiss,
  className = '',
  testId,
}: OriasBannerProps) {
  const resolvedSize = useOriasSize(rawSize);
  const sz = BANNER_SIZE_CFG[resolvedSize];
  const meta = TONE_META[tone];

  return (
    <div
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      data-testid={testId}
      data-size={resolvedSize}
      style={{ borderColor: meta.borderStyle }}
      className={`relative border-[1.5px] ${meta.bgClass} ${sz.shell} shadow-[0_3px_0_rgba(147,210,255,0.34),0_12px_24px_-16px_rgba(82,39,204,0.2)] flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between transition-all duration-200 ${className}`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <span
          className={`${sz.iconBox} ${meta.badgeBg} inline-flex items-center justify-center shrink-0 mt-0.5`}
        >
          <OriasAnimatedIcon
            iconId={meta.iconId}
            size={sz.iconSize}
            variant={meta.iconVariant}
            compact
          />
        </span>
        <div className="min-w-0">
          <p className={`${sz.title} font-bold text-[#1A1429] leading-snug`}>
            {title}
          </p>
          <p className={`mt-0.5 ${sz.message} text-[#545A6E] leading-relaxed`}>
            {message}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-auto sm:ml-0">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className={`${sz.actionBtn} font-semibold ${meta.badgeBg} ${meta.badgeText} hover:brightness-95 transition-all cursor-pointer whitespace-nowrap`}
          >
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={`Tutup banner ${title}`}
            className={`${sz.closeBtn} inline-flex items-center justify-center text-[#545A6E] hover:text-[#1A1429] hover:bg-white/75 transition-colors cursor-pointer`}
          >
            <OriasAnimatedIcon iconId="close" size={14} variant="mono" compact />
          </button>
        )}
      </div>
    </div>
  );
}
