import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

export type OriasPresenceVariant =
  | 'portal-close'
  | 'levitate-away'
  | 'stardust-dissolve'
  | 'parchment-fold';

export interface OriasPresenceProps {
  /** Controls whether the child content is visible; keeps node mounted during exit choreography. */
  present: boolean;
  /** Enter/exit choreography style (default 'levitate-away'). */
  variant?: OriasPresenceVariant;
  /** Enter animation duration in ms (default 380). */
  enterDurationMs?: number;
  /** Exit animation duration in ms before unmounting (default 280). */
  exitDurationMs?: number;
  /** Optional callback fired right after the exit animation completes and the node unmounts. */
  onExited?: () => void;
  children: ReactNode;
  className?: string;
  testId?: string;
}

const VARIANT_CLASSES: Record<OriasPresenceVariant, { enter: string; exit: string }> = {
  'portal-close': {
    enter: 'orias-presence-portal-in',
    exit: 'orias-presence-portal-out',
  },
  'levitate-away': {
    enter: 'orias-presence-levitate-in',
    exit: 'orias-presence-levitate-out',
  },
  'stardust-dissolve': {
    enter: 'orias-presence-stardust-in',
    exit: 'orias-presence-stardust-out',
  },
  'parchment-fold': {
    enter: 'orias-presence-parchment-in',
    exit: 'orias-presence-parchment-out',
  },
};

/**
 * OriasPresence — Zero-Dependency Mount & Exit Choreography Wrapper.
 * Keeps children mounted in the DOM until the Orias exit animation finishes so alerts,
 * cards, popups, and list items never vanish abruptly.
 */
export function OriasPresence({
  present,
  variant = 'levitate-away',
  enterDurationMs = 380,
  exitDurationMs = 280,
  onExited,
  children,
  className = '',
  testId = 'orias-presence',
}: OriasPresenceProps) {
  const [rendered, setRendered] = useState(present);
  const [phase, setPhase] = useState<'enter' | 'exit'>(present ? 'enter' : 'exit');

  useEffect(() => {
    if (present) {
      setRendered(true);
      setPhase('enter');
      return;
    }

    if (!rendered) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced || exitDurationMs <= 0) {
      setRendered(false);
      onExited?.();
      return;
    }

    setPhase('exit');
    const timer = window.setTimeout(() => {
      setRendered(false);
      onExited?.();
    }, exitDurationMs);

    return () => window.clearTimeout(timer);
  }, [present, rendered, exitDurationMs, onExited]);

  if (!rendered) return null;

  const animClass =
    phase === 'enter' ? VARIANT_CLASSES[variant].enter : VARIANT_CLASSES[variant].exit;
  const duration = phase === 'enter' ? enterDurationMs : exitDurationMs;

  return (
    <div
      data-testid={testId}
      data-state={phase}
      data-variant={variant}
      className={`${animClass} ${className}`}
      style={{ '--orias-presence-dur': `${duration}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
