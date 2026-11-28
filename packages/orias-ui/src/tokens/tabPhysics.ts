export interface TabRect {
  left: number;
  width: number;
}

export interface SlingshotBridge {
  direction: 1 | -1;
  bridgeLeft: number;
  bridgeWidth: number;
  targetLeft: number;
  targetWidth: number;
  distance: number;
  stretchDurationMs: number;
  settleDurationMs: number;
}

export function getTabDirection(fromIndex: number, toIndex: number): 1 | -1 {
  return toIndex >= fromIndex ? 1 : -1;
}

export function calculateSlingshotBridge(
  from: TabRect,
  to: TabRect,
  speedMultiplier = 1
): SlingshotBridge {
  const fromCenter = from.left + from.width / 2;
  const toCenter = to.left + to.width / 2;
  const direction: 1 | -1 = toCenter >= fromCenter ? 1 : -1;

  const bridgeLeft = Math.min(from.left, to.left);
  const bridgeRight = Math.max(from.left + from.width, to.left + to.width);
  const bridgeWidth = Math.max(to.width, bridgeRight - bridgeLeft);
  const distance = Math.abs(toCenter - fromCenter);

  const baseStretch = Math.round(Math.min(125, Math.max(70, 62 + distance * 0.14)));
  const baseSettle = Math.round(Math.min(250, Math.max(170, 158 + distance * 0.16)));

  const mult = Math.max(0.5, speedMultiplier);
  return {
    direction,
    bridgeLeft,
    bridgeWidth,
    targetLeft: to.left,
    targetWidth: to.width,
    distance: Math.round(distance),
    stretchDurationMs: Math.round(baseStretch * mult),
    settleDurationMs: Math.round(baseSettle * mult),
  };
}

export interface VerticalRect {
  top: number;
  height: number;
}

export interface VerticalCometGlide {
  direction: 1 | -1;
  stretchTop: number;
  stretchHeight: number;
  targetTop: number;
  targetHeight: number;
  distance: number;
  stretchDurationMs: number;
  settleDurationMs: number;
}

/**
 * Computes two-phase "Comet Ribbon Glide" vertical physics for sidebar active highlight.
 * - Short jumps (<= 96px): liquid-crystal stretch connecting source and destination seamlessly.
 * - Longer jumps (> 96px): comet nose reaches target while a glowing elastic tail trails behind.
 */
export function calculateVerticalCometGlide(
  from: VerticalRect,
  to: VerticalRect
): VerticalCometGlide {
  const fromCenter = from.top + from.height / 2;
  const toCenter = to.top + to.height / 2;
  const direction: 1 | -1 = toCenter >= fromCenter ? 1 : -1;
  const distance = Math.abs(toCenter - fromCenter);

  let stretchTop: number;
  let stretchHeight: number;

  if (distance <= 96) {
    stretchTop = Math.min(from.top, to.top);
    const spanBottom = Math.max(from.top + from.height, to.top + to.height);
    stretchHeight = Math.max(to.height, spanBottom - stretchTop);
  } else {
    const tailExtra = Math.min(distance * 0.42, 84);
    stretchHeight = Math.round(to.height + tailExtra);
    stretchTop =
      direction === 1
        ? Math.round(to.top + to.height - stretchHeight)
        : Math.round(to.top);
  }

  const stretchDurationMs = Math.round(Math.min(130, Math.max(78, 72 + distance * 0.14)));
  const settleDurationMs = Math.round(Math.min(280, Math.max(200, 188 + distance * 0.18)));

  return {
    direction,
    stretchTop,
    stretchHeight,
    targetTop: Math.round(to.top),
    targetHeight: Math.round(to.height),
    distance: Math.round(distance),
    stretchDurationMs,
    settleDurationMs,
  };
}
