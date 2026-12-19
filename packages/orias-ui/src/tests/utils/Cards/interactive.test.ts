import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  collectTreeBranchIds,
  computeRatingFillRatio,
  filterTreeNodes,
  moveKanbanCard,
} from '../../../lib/utils/Cards/interactive.ts';

test('clampSlideIndex wraps when loop is true and clamps when loop is false', () => {
  assert.equal(clampSlideIndex(-1, 4, true), 3);
  assert.equal(clampSlideIndex(4, 4, true), 0);
  assert.equal(clampSlideIndex(-2, 4, false), 0);
  assert.equal(clampSlideIndex(9, 4, false), 3);
  assert.equal(clampSlideIndex(1, 0, true), 0);
});

test('computeRatingFillRatio resolves full, half, and empty stars accurately', () => {
  assert.equal(computeRatingFillRatio(3.5, 0), 1);
  assert.equal(computeRatingFillRatio(3.5, 2), 1);
  assert.equal(computeRatingFillRatio(3.5, 3), 0.5);
  assert.equal(computeRatingFillRatio(3.5, 4), 0);
});

test('collectTreeBranchIds collects nested expandable folder IDs only', () => {
  const tree = [
    {
      id: 'root',
      label: 'Orias UI',
      children: [
        {
          id: 'forms',
          label: 'Forms',
          children: [{ id: 'rating', label: 'OriasRating.tsx' }],
        },
        { id: 'readme', label: 'README.md' },
      ],
    },
  ];
  assert.deepEqual(collectTreeBranchIds(tree), ['root', 'forms']);
});

test('filterTreeNodes preserves ancestors and auto-expands matching branches', () => {
  const tree = [
    {
      id: 'packages',
      label: 'packages',
      children: [
        {
          id: 'cards',
          label: 'Cards',
          children: [
            { id: 'carousel', label: 'OriasCarousel.tsx', badge: 'Baru' },
            { id: 'timeline', label: 'OriasTimeline.tsx' },
          ],
        },
        { id: 'bars', label: 'Bars', children: [{ id: 'divider', label: 'OriasDivider.tsx' }] },
      ],
    },
  ];

  const result = filterTreeNodes(tree, 'timeline');
  assert.equal(result.nodes.length, 1);
  assert.equal(result.nodes[0].children?.length, 1);
  assert.equal(result.nodes[0].children?.[0].id, 'cards');
  assert.equal(result.nodes[0].children?.[0].children?.[0].id, 'timeline');
  assert.ok(result.autoExpandIds.includes('packages'));
  assert.ok(result.autoExpandIds.includes('cards'));
});

test('moveKanbanCard immutably moves cards across columns and clamps targetIndex', () => {
  const cols = [
    { id: 'todo', cards: [{ id: 'c1' }, { id: 'c2' }] },
    { id: 'doing', cards: [{ id: 'c3' }] },
    { id: 'done', cards: [] },
  ];

  const next = moveKanbanCard(cols, 'c1', 'doing', 0);
  assert.deepEqual(
    next.map((c) => c.cards.map((k) => k.id)),
    [['c2'], ['c1', 'c3'], []]
  );
  assert.equal(cols[0].cards.length, 2);

  const same = moveKanbanCard(cols, 'missing', 'done');
  assert.equal(same[2].cards.length, 0);
});
