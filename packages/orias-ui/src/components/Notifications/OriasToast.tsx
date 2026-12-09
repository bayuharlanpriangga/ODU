import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { TONE_META, type NotificationTone } from './shared';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

export interface OriasToastItem {
  id: string;
  tone: NotificationTone;
  title: string;
  message: string;
  durationMs?: number;
}

export interface OriasToastViewportProps {
  toasts: readonly OriasToastItem[];
  onDismiss: (id: string) => void;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  className?: string;
}

const TOAST_SIZE_CFG: Record<
  OriasScaleSize,
  { width: string; cardPad: string; iconBox: string; iconSize: number; title: string; msg: string }
> = {
  sm: {
    width: 'w-[296px]',
    cardPad: 'p-2.5 pr-2 gap-2.5',
    iconBox: 'w-7 h-7 rounded-[8px]',
    iconSize: 14,
    title: 'text-[11.5px]',
    msg: 'text-[10.5px]',
  },
  md: {
    width: 'w-[340px]',
    cardPad: 'p-3.5 pr-3 gap-3',
    iconBox: 'w-8 h-8 rounded-[10px]',
    iconSize: 16,
    title: 'text-xs',
    msg: 'text-[11px]',
  },
  lg: {
    width: 'w-[390px]',
    cardPad: 'p-4 pr-3.5 gap-3.5',
    iconBox: 'w-9 h-9 rounded-[11px]',
    iconSize: 18,
    title: 'text-sm',
    msg: 'text-xs',
  },
};

/**
 * OriasToastViewport — Floating Crystal Toast Stack with 4-Color Countdown Prism Bar
 */
export function OriasToastViewport({
  toasts,
  onDismiss,
  size: rawSize,
  className = '',
}: OriasToastViewportProps) {
  const resolvedSize = useOriasSize(rawSize);
  const sz = TOAST_SIZE_CFG[resolvedSize];

  if (toasts.length === 0) return null;

  const viewportNode = (
    <div
      aria-live="polite"
      data-testid="orias-toast-viewport"
      data-size={resolvedSize}
      className={`fixed bottom-16 lg:bottom-6 right-3 sm:right-6 z-50 flex flex-col gap-2 ${sz.width} max-w-[calc(100vw-1.5rem)] pointer-events-none ${className}`}
    >
      {toasts.map((toast) => {
        const meta = TONE_META[toast.tone];
        const duration = toast.durationMs ?? 4200;

        return (
          <div
            key={toast.id}
            role={toast.tone === 'danger' ? 'alert' : 'status'}
            data-testid={`orias-toast-${toast.tone}`}
            className={`orias-toast-enter orias-dropdown-prism pointer-events-auto relative overflow-hidden ${sz.cardPad} flex items-start`}
          >
            <span
              className={`${sz.iconBox} ${meta.badgeBg} inline-flex items-center justify-center shrink-0`}
            >
              <OriasAnimatedIcon
                iconId={meta.iconId}
                size={sz.iconSize}
                variant={meta.iconVariant}
                compact
              />
            </span>

            <div className="flex-1 min-w-0">
              <p className={`${sz.title} font-bold text-[#1A1429] leading-snug`}>
                {toast.title}
              </p>
              <p className={`mt-0.5 ${sz.msg} text-[#545A6E] leading-relaxed`}>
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
                  background: meta.progressGradient,
                  '--toast-duration': `${duration}ms`,
                } as CSSProperties
              }
            />
          </div>
        );
      })}
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(viewportNode, document.body) : viewportNode;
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
