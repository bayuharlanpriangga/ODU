import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  computeEnergyStreamMetrics,
  computeScrollOffsetFromDrag,
  computeScrollOffsetFromEdgeClick,
} from '../../../lib/utils/Bars/scrollbar';

describe('Orias Edge Energy Stream scrollbar math', () => {
  it('returns non-scrollable metrics when content fits inside client viewport', () => {
    const m = computeEnergyStreamMetrics(0, 300, 300);
    assert.equal(m.scrollable, false);
    assert.equal(m.segmentSize, 0);
    assert.equal(m.segmentOffset, 0);
  });

  it('computes proportional segment length and clamped progress cleanly', () => {
    const top = computeEnergyStreamMetrics(0, 1000, 250);
    assert.equal(top.scrollable, true);
    assert.equal(top.progress, 0);
    assert.equal(top.segmentSize, 62.5);
    assert.equal(top.segmentOffset, 0);

    const mid = computeEnergyStreamMetrics(375, 1000, 250);
    assert.equal(mid.progress, 0.5);
    assert.equal(mid.segmentOffset, (250 - 62.5) * 0.5);

    const end = computeEnergyStreamMetrics(750, 1000, 250);
    assert.equal(end.progress, 1);
    assert.equal(end.segmentOffset, 250 - 62.5);
  });

  it('enforces minimum segment length for very long scrollable documents', () => {
    const m = computeEnergyStreamMetrics(0, 20000, 400, 56);
    assert.equal(m.scrollable, true);
    assert.equal(m.segmentSize, 56);
  });

  it('maps edge clicks and pointer drags to bounded scroll positions', () => {
    const clickedEnd = computeScrollOffsetFromEdgeClick(240, 250, 60, 1000, 250);
    assert.equal(clickedEnd, 750);

    const clickedStart = computeScrollOffsetFromEdgeClick(10, 250, 60, 1000, 250);
    assert.equal(clickedStart, 0);

    const dragged = computeScrollOffsetFromDrag(100, 95, 250, 60, 1000, 250);
    assert.equal(Math.round(dragged), 475);
  });
});
