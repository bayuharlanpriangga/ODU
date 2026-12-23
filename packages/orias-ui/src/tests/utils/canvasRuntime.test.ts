import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createTrailBuffer,
  pushTrailPoint,
  resetTrailBuffer,
  resolveAdaptiveFps,
} from '../../lib/utils/canvasRuntime';

test('OriasTrailBuffer stores points in circular Float32Array without overflow and resets cleanly', () => {
  const buf = createTrailBuffer(4);
  assert.equal(buf.capacity, 4);
  assert.equal(buf.count, 0);

  pushTrailPoint(buf, 10, 20);
  pushTrailPoint(buf, 30, 40);
  pushTrailPoint(buf, 50, 60);
  pushTrailPoint(buf, 70, 80);
  assert.equal(buf.count, 4);
  assert.equal(buf.head, 0);

  // Overwrite oldest slot cleanly
  pushTrailPoint(buf, 90, 100);
  assert.equal(buf.count, 4);
  assert.equal(buf.head, 1);
  assert.equal(buf.xs[0], 90);
  assert.equal(buf.ys[0], 100);

  resetTrailBuffer(buf);
  assert.equal(buf.count, 0);
  assert.equal(buf.head, 0);
});

test('resolveAdaptiveFps caps high-refresh displays and steps down smoothly under load', () => {
  // Never exceeds 60 FPS even if requested higher
  assert.equal(resolveAdaptiveFps(144, 2, 3), 60);
  assert.equal(resolveAdaptiveFps(45, 3, 4), 45);
  assert.equal(resolveAdaptiveFps(36, 4, 4), 36);

  // Steps down to <= 30 FPS when > 8 canvases are visible or frame time > 8ms
  assert.equal(resolveAdaptiveFps(60, 10, 4), 30);
  assert.equal(resolveAdaptiveFps(45, 4, 9.5), 30);

  // Steps down to <= 24 FPS under heavy simultaneous load (> 14 canvases or > 12ms)
  assert.equal(resolveAdaptiveFps(45, 16, 4), 24);
  assert.equal(resolveAdaptiveFps(36, 5, 14), 24);
});
