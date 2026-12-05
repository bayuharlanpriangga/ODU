import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { TONE_META, type NotificationTone } from './shared';

export type { NotificationTone } from './shared';

export interface OriasBannerProps {
  tone: NotificationTone;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  testId?: string;
}

/**
 * OriasBanner — Full-width magical crystal announcement & status banner
 */
export function OriasBanner({
  tone,
  title,
  message,
  actionLabel,
  onAction,
  onDismiss,
  testId,
}: OriasBannerProps) {
  const meta = TONE_META[tone];

  return (
    <div
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      data-testid={testId}
      style={{ borderColor: meta.borderStyle }}
      className={`relative rounded-[16px] border-[1.5px] ${meta.bgClass} px-4 py-3.5 shadow-[0_3px_0_rgba(147,210,255,0.34),0_12px_24px_-16px_rgba(82,39,204,0.2)] flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-3.5 transition-all duration-200`}
    >
      <div className="flex items-start gap-3 min-w-0">
        <span
          className={`w-9 h-9 rounded-[11px] ${meta.badgeBg} inline-flex items-center justify-center shrink-0 mt-0.5`}
        >
          <OriasAnimatedIcon
            iconId={meta.iconId}
            size={18}
            variant={meta.iconVariant}
            compact
          />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#1A1429] leading-snug">
            {title}
          </p>
          <p className="mt-0.5 text-xs text-[#545A6E] leading-relaxed">
            {message}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-auto sm:ml-0">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className={`px-3 py-1.5 rounded-[10px] text-xs font-semibold ${meta.badgeBg} ${meta.badgeText} hover:brightness-95 transition-all cursor-pointer whitespace-nowrap`}
          >
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={`Tutup banner ${title}`}
            className="w-8 h-8 rounded-[9px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#1A1429] hover:bg-white/75 transition-colors cursor-pointer"
          >
            <OriasAnimatedIcon iconId="close" size={14} variant="mono" compact />
          </button>
        )}
      </div>
    </div>
  );
}
