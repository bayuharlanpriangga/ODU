import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { OriasAnimatedIcon } from './OriasIcon';

export type NotificationTone = 'info' | 'success' | 'warning' | 'danger';

export interface OriasToastItem {
  id: string;
  tone: NotificationTone;
  title: string;
  message: string;
  durationMs?: number;
}

const TONE_META: Record<
  NotificationTone,
  {
    iconId: string;
    iconVariant: 'duotone-ice' | 'duotone-purple' | 'citrine-accent' | 'mono';
    bgClass: string;
    borderStyle: string;
    wandGradient: string;
    badgeText: string;
    badgeBg: string;
  }
> = {
  info: {
    iconId: 'info-prism',
    iconVariant: 'duotone-ice',
    bgClass: 'bg-gradient-to-r from-[#F0F8FF] via-[#FFFFFF] to-[#F5FAFF]',
    borderStyle: '#93D2FF',
    wandGradient: 'linear-gradient(180deg, #49A6F2 0%, #93D2FF 100%)',
    badgeText: 'text-[#0A549E]',
    badgeBg: 'bg-[#E5F4FF]',
  },
  success: {
    iconId: 'check-bezel',
    iconVariant: 'duotone-purple',
    bgClass: 'bg-gradient-to-r from-[#F5F0FF] via-[#F4FAFF] to-[#FFFCE8]',
    borderStyle: '#7B57E8',
    wandGradient: 'var(--orias-scrollbar-gradient-y)',
    badgeText: 'text-[#5227CC]',
    badgeBg: 'bg-[#EFEAFE]',
  },
  warning: {
    iconId: 'alert-chamfer',
    iconVariant: 'citrine-accent',
    bgClass: 'bg-gradient-to-r from-[#FFFBE3] via-[#FFFFFF] to-[#FFFDF2]',
    borderStyle: '#F2BE00',
    wandGradient: 'linear-gradient(180deg, #FFD426 0%, #E5B800 100%)',
    badgeText: 'text-[#8F6E00]',
    badgeBg: 'bg-[#FFF5C2]',
  },
  danger: {
    iconId: 'alert-chamfer',
    iconVariant: 'mono',
    bgClass: 'bg-gradient-to-r from-[#FFF1F4] via-[#FFFFFF] to-[#FFF7F9]',
    borderStyle: '#FB7185',
    wandGradient: 'linear-gradient(180deg, #E11D48 0%, #FB7185 100%)',
    badgeText: 'text-[#BE123C]',
    badgeBg: 'bg-[#FFE4E9]',
  },
};

interface OriasBannerProps {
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
      className={`relative rounded-[16px] border-[1.5px] ${meta.bgClass} pl-5 pr-4 py-3.5 shadow-[0_3px_0_rgba(147,210,255,0.34),0_12px_24px_-16px_rgba(82,39,204,0.2)] flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-3.5 transition-all duration-200`}
    >
      {/* Left Luminous Vertical Wand Bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-2.5 bottom-2.5 w-1 rounded-full"
        style={{ background: meta.wandGradient }}
      />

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
          <p className={`text-sm font-bold text-[#1A1429] leading-snug`}>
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

interface OriasToastViewportProps {
  toasts: readonly OriasToastItem[];
  onDismiss: (id: string) => void;
}

/**
 * OriasToastViewport — Floating Crystal Toast Stack with 4-Color Countdown Prism Bar
 */
export function OriasToastViewport({ toasts, onDismiss }: OriasToastViewportProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      data-testid="orias-toast-viewport"
      className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2.5 w-[340px] max-w-[calc(100vw-2rem)] pointer-events-none"
    >
      {toasts.map((toast) => {
        const meta = TONE_META[toast.tone];
        const duration = toast.durationMs ?? 4200;

        return (
          <div
            key={toast.id}
            role={toast.tone === 'danger' ? 'alert' : 'status'}
            data-testid={`orias-toast-${toast.tone}`}
            className="orias-toast-enter orias-dropdown-prism pointer-events-auto relative overflow-hidden p-3.5 pr-3 flex items-start gap-3"
          >
            <span
              className={`w-8 h-8 rounded-[10px] ${meta.badgeBg} inline-flex items-center justify-center shrink-0`}
            >
              <OriasAnimatedIcon
                iconId={meta.iconId}
                size={16}
                variant={meta.iconVariant}
                compact
              />
            </span>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#1A1429] leading-snug">
                {toast.title}
              </p>
              <p className="mt-0.5 text-[11px] text-[#545A6E] leading-relaxed">
                {toast.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label={`Tutup notifikasi ${toast.title}`}
              className="w-7 h-7 rounded-[8px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] hover:bg-[#EFEAFE]/70 transition-colors shrink-0 cursor-pointer"
            >
              <OriasAnimatedIcon iconId="close" size={12} variant="mono" compact />
            </button>

            {/* Shrinking 4-Color Orias Prism Countdown Bar */}
            <span
              aria-hidden="true"
              className="orias-toast-progress pointer-events-none absolute bottom-0 left-0 right-0 h-[3px]"
              style={
                {
                  background:
                    toast.tone === 'success'
                      ? 'var(--orias-scrollbar-gradient-x)'
                      : meta.wandGradient,
                  '--toast-duration': `${duration}ms`,
                } as CSSProperties
              }
            />
          </div>
        );
      })}
    </div>
  );
}

export interface UseOriasToastsOptions {
  maxVisible?: number;
  defaultDurationMs?: number;
}

/**
 * useOriasToasts — Plug-and-play hook to push, auto-dismiss, and clear Orias toasts
 */
export function useOriasToasts(options: UseOriasToastsOptions = {}) {
  const { maxVisible = 4, defaultDurationMs = 4500 } = options;
  const [toasts, setToasts] = useState<OriasToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const seqRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current.clear();
    setToasts([]);
  }, []);

  const push = useCallback(
    (payload: Omit<OriasToastItem, 'id'>) => {
      seqRef.current += 1;
      const id = `orias-toast-${payload.tone}-${seqRef.current}`;
      const durationMs = payload.durationMs ?? defaultDurationMs;

      const nextToast: OriasToastItem = {
        ...payload,
        id,
        durationMs,
      };

      setToasts((prev) => [nextToast, ...prev].slice(0, maxVisible));

      if (durationMs > 0) {
        const timerId = window.setTimeout(() => {
          timersRef.current.delete(id);
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, durationMs);
        timersRef.current.set(id, timerId);
      }

      return id;
    },
    [defaultDurationMs, maxVisible]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return { toasts, push, dismiss, clearAll };
}

