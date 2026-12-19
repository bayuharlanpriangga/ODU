import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampCardDrawCount,
  clampSpinDurationMs,
  computeWheelSegments,
  computeWheelStopRotation,
  describeWheelSlicePath,
  getCardSpreadSlotLabel,
  getDefaultSpinDurationMs,
  getSegmentIndexAtPointer,
  pickWeightedUniqueWinners,
  pickWeightedWinnerIndex,
  shuffleEntries,
  type OriasSpinnerEntry,
} from '../../../lib/utils/Spinner/spinner.ts';

const SAMPLE_ENTRIES: OriasSpinnerEntry[] = [
  { id: '1', label: 'Pizza', weight: 1 },
  { id: '2', label: 'Ramen', weight: 3 },
  { id: '3', label: 'Sushi', weight: 1 },
  { id: '4', label: 'Sate', weight: 1 },
];

test('pickWeightedWinnerIndex respects weights cleanly', () => {
  // Total weight = 6: [0..1)=Pizza, [1..4)=Ramen, [4..5)=Sushi, [5..6)=Sate
  assert.equal(pickWeightedWinnerIndex(SAMPLE_ENTRIES, () => 0.05), 0);
  assert.equal(pickWeightedWinnerIndex(SAMPLE_ENTRIES, () => 0.45), 1);
  assert.equal(pickWeightedWinnerIndex(SAMPLE_ENTRIES, () => 0.72), 2);
  assert.equal(pickWeightedWinnerIndex(SAMPLE_ENTRIES, () => 0.95), 3);
  assert.equal(pickWeightedWinnerIndex([], () => 0.5), -1);
});

test('computeWheelStopRotation lands accurately inside the chosen winning segment', () => {
  const segments = computeWheelSegments(SAMPLE_ENTRIES);
  assert.equal(segments.length, 4);
  assert.equal(Math.round(segments[3].endDeg), 360);

  for (const seg of segments) {
    const stopDeg = computeWheelStopRotation(42, seg, 5, () => 0.5);
    assert.ok(stopDeg > 42 + 5 * 360 - 1);
    const landedIdx = getSegmentIndexAtPointer(stopDeg, segments);
    assert.equal(landedIdx, seg.index);
  }
});

test('describeWheelSlicePath and shuffleEntries work cleanly', () => {
  const path = describeWheelSlicePath(150, 150, 120, 0, 90);
  assert.ok(path.startsWith('M 150 150 L'));
  assert.ok(path.endsWith('Z'));

  const fullPath = describeWheelSlicePath(150, 150, 120, 0, 360);
  assert.ok(fullPath.includes('A 120 120 0 1 1'));

  const shuffled = shuffleEntries(SAMPLE_ENTRIES, () => 0.25);
  assert.equal(shuffled.length, SAMPLE_ENTRIES.length);
  assert.deepEqual(
    shuffled.map((e) => e.id).sort(),
    SAMPLE_ENTRIES.map((e) => e.id).sort()
  );
});

test('clampSpinDurationMs and getDefaultSpinDurationMs bound duration safely', () => {
  assert.equal(clampSpinDurationMs(200), 1000);
  assert.equal(clampSpinDurationMs(99999), 15000);
  assert.equal(clampSpinDurationMs(4250), 4250);
  assert.equal(clampSpinDurationMs(Number.NaN), 3500);
  assert.ok(getDefaultSpinDurationMs('crystal-wheel') >= 1000);
  assert.ok(getDefaultSpinDurationMs('mystic-card-draw') >= 1000);
  assert.ok(getDefaultSpinDurationMs('crystal-vortex-draw') >= 1000);
});

test('pickWeightedUniqueWinners and card spread helpers support 1 to 5 unique draws', () => {
  assert.equal(clampCardDrawCount(0, 5), 1);
  assert.equal(clampCardDrawCount(7, 5), 5);
  assert.equal(clampCardDrawCount(4, 3), 3);

  const drawn = pickWeightedUniqueWinners(SAMPLE_ENTRIES, 3, () => 0.15);
  assert.equal(drawn.length, 3);
  const uniqueIds = new Set(drawn.map((e) => e.id));
  assert.equal(uniqueIds.size, 3);

  const capped = pickWeightedUniqueWinners(SAMPLE_ENTRIES, 5, () => 0.5);
  assert.equal(capped.length, SAMPLE_ENTRIES.length);

  assert.equal(getCardSpreadSlotLabel(0, 1), 'Kartu Takdir');
  assert.equal(getCardSpreadSlotLabel(1, 3), 'Masa Kini');
  assert.equal(getCardSpreadSlotLabel(4, 5), 'Takdir Akhir');
});
