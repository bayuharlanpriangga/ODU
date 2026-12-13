import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  resolvePortalClipPaths,
  type OriasPortalShape,
} from '../../lib/utils/Motion/motionPrimitives';

export interface OriasPortalRevealProps {
  /** Content revealed through the Orias astral portal aperture. */
  children: ReactNode;
  /** Portal aperture geometry: 4-point star iris, diamond rift, prism curtain, or crystal arc. */
  shape?: OriasPortalShape;
  /** Duration of the portal opening transition in ms (default 680). */
  durationMs?: number;
  /** Initial delay before opening in ms (default 0). */
  delayMs?: number;
  /** Trigger reveal when scrolled into viewport via IntersectionObserver (default false = immediate on mount). */
  scrollTrigger?: boolean;
  /** Only trigger once when using scrollTrigger (default true). */
  once?: boolean;
  /** Show the 4-color Orias sheen sweep across the aperture while opening (default true). */
  showSheen?: boolean;
  /** Change this value to cleanly replay the portal reveal animation on demand. */
  replayKey?: string | number;
  className?: string;
  testId?: string;
}

/**
 * OriasPortalReveal — Starlight Iris & Prism Aperture Reveal.
 * Opens content through a magical 4-point star iris, diamond rift, prism curtain,
 * or crystal arc accompanied by a 4-color Orias sheen sweep.
 */
export function OriasPortalReveal({
  children,
  shape = 'star-iris',
  durationMs = 680,
  delayMs = 0,
  scrollTrigger = false,
  once = true,
  showSheen = true,
  replayKey = 0,
  className = '',
  testId = 'orias-portal-reveal',
}: OriasPortalRevealProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const [sheenCycle, setSheenCycle] = useState(0);

  const clip = resolvePortalClipPaths(shape);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setOpened(true);
      return;
    }

    setOpened(false);

    if (!scrollTrigger || typeof IntersectionObserver === 'undefined') {
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setOpened(true);
          setSheenCycle((c) => c + 1);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2) window.cancelAnimationFrame(raf2);
      };
    }

    const node = hostRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setOpened(true);
            setSheenCycle((c) => c + 1);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setOpened(false);
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [scrollTrigger, once, replayKey, shape]);

  const portalStyle: CSSProperties = {
    clipPath: opened ? clip.open : clip.closed,
    opacity: opened ? 1 : 0.18,
    transform: opened ? 'scale(1)' : 'scale(0.92)',
    transitionProperty: 'clip-path, opacity, transform',
    transitionDuration: `${durationMs}ms`,
    transitionDelay: `${delayMs}ms`,
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
    willChange: 'clip-path, transform, opacity',
  };

  return (
    <div
      ref={hostRef}
      data-testid={testId}
      data-state={opened ? 'open' : 'closed'}
      data-shape={shape}
      className={`relative overflow-hidden ${className}`}
      style={portalStyle}
    >
      {children}

      {showSheen && opened && sheenCycle > 0 && (
        <div
          key={`sheen-${sheenCycle}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-10"
        >
          <div
            className="orias-portal-sheen absolute inset-y-0 -left-1/3 w-2/3"
            style={
              {
                '--orias-portal-dur': `${Math.max(420, durationMs + 60)}ms`,
                animationDelay: `${delayMs}ms`,
              } as CSSProperties
            }
          />
        </div>
      )}
    </div>
  );
}
