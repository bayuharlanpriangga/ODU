export interface EnergyStreamMetrics {
  /** Whether content overflows along this axis */
  scrollable: boolean;
  /** Normalized scroll progress [0..1] */
  progress: number;
  /** Pixel length of the flowing energy segment */
  segmentSize: number;
  /** Pixel offset from start edge along this axis */
  segmentOffset: number;
}

/**
 * Computes geometry for a zero-gutter Edge Energy Stream overlay scrollbar.
 * Guarantees graceful minimum filament length so the glowing energy stream never collapses.
 */
export function computeEnergyStreamMetrics(
  scrollPos: number,
  scrollSize: number,
  clientSize: number,
  minSegmentSize = 52
): EnergyStreamMetrics {
  const maxScroll = scrollSize - clientSize;
  if (clientSize <= 0 || maxScroll <= 2) {
    return {
      scrollable: false,
      progress: 0,
      segmentSize: 0,
      segmentOffset: 0,
    };
  }

  const ratio = Math.min(1, Math.max(0, clientSize / scrollSize));
  const clampedMin = Math.min(minSegmentSize, Math.max(24, clientSize * 0.45));
  const segmentSize = Math.min(clientSize, Math.max(clampedMin, clientSize * ratio));
  const progress = Math.min(1, Math.max(0, scrollPos / maxScroll));
  const maxOffset = Math.max(0, clientSize - segmentSize);
  const segmentOffset = progress * maxOffset;

  return {
    scrollable: true,
    progress,
    segmentSize,
    segmentOffset,
  };
}

/**
 * Translates a pointer delta or click position along the edge rail into a target scroll offset.
 */
export function computeScrollOffsetFromEdgeClick(
  pointerPosInTrack: number,
  trackSize: number,
  segmentSize: number,
  scrollSize: number,
  clientSize: number
): number {
  const maxScroll = Math.max(0, scrollSize - clientSize);
  const maxOffset = Math.max(1, trackSize - segmentSize);
  const centeredOffset = Math.min(
    maxOffset,
    Math.max(0, pointerPosInTrack - segmentSize / 2)
  );
  return (centeredOffset / maxOffset) * maxScroll;
}

export function computeScrollOffsetFromDrag(
  startScrollPos: number,
  pointerDelta: number,
  trackSize: number,
  segmentSize: number,
  scrollSize: number,
  clientSize: number
): number {
  const maxScroll = Math.max(0, scrollSize - clientSize);
  const maxOffset = Math.max(1, trackSize - segmentSize);
  const next = startScrollPos + (pointerDelta / maxOffset) * maxScroll;
  return Math.min(maxScroll, Math.max(0, next));
}
