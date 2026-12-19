import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSlingshotBridge,
  calculateVerticalCometGlide,
  computeTargetTabScrollLeft,
  getHorizontalSlideState,
  getTabDirection,
  resolveMagicWandActiveLabel,
} from '../../../lib/physics/Tabs/tabs';

test('getTabDirection returns 1 when moving right and -1 when moving left', () => {
  assert.equal(getTabDirection(0, 2), 1);
  assert.equal(getTabDirection(1, 1), 1);
  assert.equal(getTabDirection(3, 0), -1);
});

test('calculateSlingshotBridge computes full optical span for forward jump', () => {
  const bridge = calculateSlingshotBridge(
    { left: 4, width: 80 },
    { left: 204, width: 96 },
    1
  );
  assert.equal(bridge.direction, 1);
  assert.equal(bridge.bridgeLeft, 4);
  assert.equal(bridge.bridgeWidth, 296);
  assert.equal(bridge.targetLeft, 204);
  assert.equal(bridge.targetWidth, 96);
  assert.ok(bridge.stretchDurationMs >= 70 && bridge.stretchDurationMs <= 125);
  assert.ok(bridge.settleDurationMs >= 170 && bridge.settleDurationMs <= 250);
});

test('calculateSlingshotBridge computes backward span and scales with slow-motion multiplier', () => {
  const normal = calculateSlingshotBridge(
    { left: 180, width: 90 },
    { left: 4, width: 70 },
    1
  );
  const slow = calculateSlingshotBridge(
    { left: 180, width: 90 },
    { left: 4, width: 70 },
    2
  );
  assert.equal(normal.direction, -1);
  assert.equal(normal.bridgeLeft, 4);
  assert.equal(normal.bridgeWidth, 266);
  assert.equal(slow.stretchDurationMs, normal.stretchDurationMs * 2);
  assert.equal(slow.settleDurationMs, normal.settleDurationMs * 2);
});

test('calculateVerticalCometGlide creates seamless liquid stretch for adjacent sidebar items', () => {
  const glide = calculateVerticalCometGlide(
    { top: 40, height: 38 },
    { top: 82, height: 38 }
  );
  assert.equal(glide.direction, 1);
  assert.equal(glide.stretchTop, 40);
  assert.equal(glide.stretchHeight, 80);
  assert.equal(glide.targetTop, 82);
  assert.equal(glide.targetHeight, 38);
  assert.ok(glide.stretchDurationMs >= 78 && glide.stretchDurationMs <= 130);
  assert.ok(glide.settleDurationMs >= 200 && glide.settleDurationMs <= 280);
});

test('calculateVerticalCometGlide clamps comet tail for long downward and upward sidebar jumps', () => {
  const down = calculateVerticalCometGlide(
    { top: 20, height: 38 },
    { top: 380, height: 38 }
  );
  assert.equal(down.direction, 1);
  assert.equal(down.targetTop, 380);
  assert.equal(down.stretchHeight, 38 + 84);
  assert.equal(down.stretchTop, 380 + 38 - down.stretchHeight);

  const up = calculateVerticalCometGlide(
    { top: 380, height: 38 },
    { top: 20, height: 38 }
  );
  assert.equal(up.direction, -1);
  assert.equal(up.targetTop, 20);
  assert.equal(up.stretchTop, 20);
  assert.equal(up.stretchHeight, 38 + 84);
});

test('resolveMagicWandActiveLabel shows active non-default label only when tabs are closing or closed', () => {
  const tabs = [
    { id: 'semua', label: 'Semua' },
    { id: 'navigasi', label: 'Navigasi' },
    { id: 'integrasi', label: 'Integrasi' },
  ] as const;

  // Open tabs never show label inside the wand button
  assert.equal(
    resolveMagicWandActiveLabel({ tabs, value: 'navigasi', isTabsOpen: true }),
    null
  );
  // Closing/closed tabs show label only for non-default tabs
  assert.equal(
    resolveMagicWandActiveLabel({ tabs, value: 'semua', isTabsOpen: false }),
    null
  );
  assert.equal(
    resolveMagicWandActiveLabel({ tabs, value: 'navigasi', isTabsOpen: false }),
    'Navigasi'
  );
  assert.equal(
    resolveMagicWandActiveLabel({
      tabs,
      value: 'navigasi',
      isTabsOpen: false,
      defaultTabId: 'navigasi',
    }),
    null
  );
  assert.equal(
    resolveMagicWandActiveLabel({
      tabs,
      value: 'integrasi',
      isTabsOpen: false,
      showActiveLabelInWand: false,
    }),
    null
  );
});

test('getHorizontalSlideState detects overflow and left/right scroll boundaries', () => {
  assert.deepEqual(getHorizontalSlideState(0, 400, 380), {
    isOverflowing: false,
    canScrollLeft: false,
    canScrollRight: false,
  });

  assert.deepEqual(getHorizontalSlideState(0, 400, 720), {
    isOverflowing: true,
    canScrollLeft: false,
    canScrollRight: true,
  });

  assert.deepEqual(getHorizontalSlideState(160, 400, 720), {
    isOverflowing: true,
    canScrollLeft: true,
    canScrollRight: true,
  });

  assert.deepEqual(getHorizontalSlideState(320, 400, 720), {
    isOverflowing: true,
    canScrollLeft: true,
    canScrollRight: false,
  });
});

test('computeTargetTabScrollLeft centers tab within clamped horizontal bounds', () => {
  assert.equal(computeTargetTabScrollLeft(0, 80, 400, 720), 0);
  assert.equal(computeTargetTabScrollLeft(360, 100, 400, 720), 210);
  assert.equal(computeTargetTabScrollLeft(640, 80, 400, 720), 320);
  assert.equal(computeTargetTabScrollLeft(100, 80, 400, 300), 0);
});
