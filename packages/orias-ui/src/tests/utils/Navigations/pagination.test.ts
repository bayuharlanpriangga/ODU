import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPaginationItems, clampPaginationPage } from '../../../lib/utils/Navigations/pagination';

test('clampPaginationPage bounds invalid and out-of-range page numbers safely', () => {
  assert.equal(clampPaginationPage(0, 5), 1);
  assert.equal(clampPaginationPage(-4, 5), 1);
  assert.equal(clampPaginationPage(9, 5), 5);
  assert.equal(clampPaginationPage(3.8, 5), 3);
  assert.equal(clampPaginationPage(Number.NaN, 5), 1);
});

test('buildPaginationItems lists every page directly for short page counts', () => {
  const items = buildPaginationItems(2, 5);
  assert.deepEqual(items, [
    { type: 'page', page: 1 },
    { type: 'page', page: 2 },
    { type: 'page', page: 3 },
    { type: 'page', page: 4 },
    { type: 'page', page: 5 },
  ]);
  assert.deepEqual(buildPaginationItems(1, 0), []);
});

test('buildPaginationItems inserts smart ellipses at start, middle, and end for large page counts', () => {
  const nearStart = buildPaginationItems(2, 12);
  assert.deepEqual(nearStart, [
    { type: 'page', page: 1 },
    { type: 'page', page: 2 },
    { type: 'page', page: 3 },
    { type: 'page', page: 4 },
    { type: 'page', page: 5 },
    { type: 'ellipsis', id: 'end' },
    { type: 'page', page: 12 },
  ]);

  const middle = buildPaginationItems(6, 12);
  assert.deepEqual(middle, [
    { type: 'page', page: 1 },
    { type: 'ellipsis', id: 'start' },
    { type: 'page', page: 5 },
    { type: 'page', page: 6 },
    { type: 'page', page: 7 },
    { type: 'ellipsis', id: 'end' },
    { type: 'page', page: 12 },
  ]);

  const nearEnd = buildPaginationItems(11, 12);
  assert.deepEqual(nearEnd, [
    { type: 'page', page: 1 },
    { type: 'ellipsis', id: 'start' },
    { type: 'page', page: 8 },
    { type: 'page', page: 9 },
    { type: 'page', page: 10 },
    { type: 'page', page: 11 },
    { type: 'page', page: 12 },
  ]);
});
