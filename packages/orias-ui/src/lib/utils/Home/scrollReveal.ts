export interface RevealRect {
  top: number;
  bottom: number;
}

export type InitialRevealState = 'above-fold' | 'below-fold';

/**
 * Classifies page blocks on initial mount against the scroll container viewport.
 * Blocks already intersecting or above the viewport reveal immediately with
 * a staggered page-entrance cascade; blocks strictly below the fold wait for
 * IntersectionObserver scroll reveal.
 */
export function classifyInitialRevealElements(
  rects: readonly RevealRect[],
  viewportTop: number,
  viewportBottom: number,
  bufferPx = 24
): InitialRevealState[] {
  const revealThresholdBottom = viewportBottom - bufferPx;

  return rects.map((rect) => {
    if (rect.top <= revealThresholdBottom || rect.bottom <= viewportTop) {
      return 'above-fold';
    }
    return 'below-fold';
  });
}

/**
 * Computes a bounded staggered delay (in ms) for Orias Crystal Levitation
 * cascades so initial page entrance feels brisk, rhythmic, and never sluggish.
 */
export function computeRevealStaggerDelay(
  index: number,
  stepMs = 75,
  maxDelayMs = 300
): number {
  if (index <= 0) return 0;
  return Math.min(index * stepMs, maxDelayMs);
}
