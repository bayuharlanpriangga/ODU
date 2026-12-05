import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import {
  classifyInitialRevealElements,
  computeRevealStaggerDelay,
} from '../../lib/utils/Home/scrollReveal';

export interface UseOriasScrollRevealOptions {
  /** Ref to the container wrapping your page sections. */
  stageRef: RefObject<HTMLElement | null>;
  /** Optional ref to a custom scroll container (defaults to browser window viewport). */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /** Optional extra elements outside `stageRef` (such as page pagination) to include in reveal. */
  extraRefs?: readonly RefObject<HTMLElement | null>[];
  /** Key that triggers a fresh entrance animation whenever the page/route changes. */
  pageKey?: string | number;
  /** If true, observes direct children of `stageRef.firstElementChild` when a single page wrapper is rendered; otherwise direct children of `stageRef`. Defaults to `true`. */
  unwrapSingleChild?: boolean;
}

/**
 * useOriasScrollReveal — Iconic Orias Page Entrance (staggered above-fold)
 * + Scroll-Triggered Crystal Levitation Reveal (`data-orias-reveal`).
 *
 * Works seamlessly with either a dedicated scroll container or standard `window` scroll,
 * respects `prefers-reduced-motion`, and includes a rapid-scroll safety sweep so no element
 * above the viewport ever remains hidden.
 */
export function useOriasScrollReveal({
  stageRef,
  scrollContainerRef,
  extraRefs = [],
  pageKey = 'default',
  unwrapSingleChild = true,
}: UseOriasScrollRevealOptions) {
  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const scrollEl = scrollContainerRef?.current ?? null;
    const rootNode =
      unwrapSingleChild && stageEl.children.length === 1
        ? stageEl.firstElementChild
        : stageEl;

    const candidates: HTMLElement[] = [];
    if (rootNode) {
      for (const child of Array.from(rootNode.children)) {
        if (child instanceof HTMLElement) {
          candidates.push(child);
        }
      }
    }
    for (const ref of extraRefs) {
      if (ref.current) {
        candidates.push(ref.current);
      }
    }

    if (candidates.length === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const el of candidates) {
        el.dataset.oriasReveal = 'visible';
        el.style.setProperty('--orias-reveal-delay', '0ms');
      }
      return;
    }

    const viewportTop = scrollEl ? scrollEl.getBoundingClientRect().top : 0;
    const viewportBottom = scrollEl
      ? scrollEl.getBoundingClientRect().bottom
      : window.innerHeight;

    const rects = candidates.map((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom };
    });

    const initialStates = classifyInitialRevealElements(
      rects,
      viewportTop,
      viewportBottom,
      20
    );

    const pendingSet = new Set<HTMLElement>();
    let aboveIdx = 0;

    candidates.forEach((el, idx) => {
      if (initialStates[idx] === 'above-fold') {
        el.style.setProperty(
          '--orias-reveal-delay',
          `${computeRevealStaggerDelay(aboveIdx, 75, 280)}ms`
        );
        el.dataset.oriasReveal = 'visible';
        aboveIdx += 1;
      } else {
        el.style.setProperty('--orias-reveal-delay', '0ms');
        el.dataset.oriasReveal = 'pending';
        pendingSet.add(el);
      }
    });

    if (pendingSet.size === 0) return;

    const revealElement = (el: HTMLElement, batchIndex = 0) => {
      if (!pendingSet.has(el)) return;
      pendingSet.delete(el);
      el.style.setProperty(
        '--orias-reveal-delay',
        `${computeRevealStaggerDelay(batchIndex, 65, 195)}ms`
      );
      el.dataset.oriasReveal = 'visible';
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            revealElement(entry.target, batchIdx);
            observer.unobserve(entry.target);
            batchIdx += 1;
          }
        }
      },
      {
        root: scrollEl,
        rootMargin: '0px 0px -28px 0px',
        threshold: 0.04,
      }
    );

    for (const el of pendingSet) {
      observer.observe(el);
    }

    let sweepRaf = 0;
    const sweepVisibleOnScroll = () => {
      if (sweepRaf || pendingSet.size === 0) return;
      sweepRaf = window.requestAnimationFrame(() => {
        sweepRaf = 0;
        const currentBottom = scrollEl
          ? scrollEl.getBoundingClientRect().bottom
          : window.innerHeight;
        let batchIdx = 0;
        for (const el of Array.from(pendingSet)) {
          if (el.getBoundingClientRect().top <= currentBottom - 20) {
            revealElement(el, batchIdx);
            observer.unobserve(el);
            batchIdx += 1;
          }
        }
      });
    };

    const scrollTarget: HTMLElement | Window = scrollEl ?? window;
    scrollTarget.addEventListener('scroll', sweepVisibleOnScroll, { passive: true });

    return () => {
      if (sweepRaf) window.cancelAnimationFrame(sweepRaf);
      scrollTarget.removeEventListener('scroll', sweepVisibleOnScroll);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageKey, scrollContainerRef, stageRef, unwrapSingleChild]);
}

export interface OriasPageStageProps {
  /** Changing this key replays the Prism Portal Sweep and staggered entrance animation. */
  pageKey?: string | number;
  /** Optional custom scroll container ref (defaults to window scroll). */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /** Extra refs outside children (like footer/pagination) to animate in the same reveal pass. */
  extraRefs?: readonly RefObject<HTMLElement | null>[];
  /** Show the top 4-color Prism Portal Sweep light beam on page entry. Defaults to `true`. */
  showPortalSweep?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * OriasPageStage — Drop-in Page Wrapper with Prism Portal Sweep + Crystal Levitation Scroll Reveal.
 */
export function OriasPageStage({
  pageKey = 'page',
  scrollContainerRef,
  extraRefs,
  showPortalSweep = true,
  children,
  className = '',
}: OriasPageStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useOriasScrollReveal({
    stageRef,
    scrollContainerRef,
    extraRefs,
    pageKey,
  });

  return (
    <div className={`relative ${className}`}>
      {showPortalSweep && (
        <div
          key={`portal-${String(pageKey)}`}
          data-testid="orias-portal-sweep"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[3px] overflow-hidden z-20"
        >
          <div className="orias-portal-sweep h-full w-3/5 rounded-full" />
        </div>
      )}

      <div key={String(pageKey)} ref={stageRef}>
        {children}
      </div>
    </div>
  );
}
