import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterTableRows,
  paginateTableRows,
  sortTableRows,
  toggleAllVisibleSelection,
  toggleRowSelection,
  toggleTableSort,
} from '../../../lib/utils/Table/table.ts';

test('toggleTableSort cycles null -> asc -> desc -> null and resets on new column', () => {
  const s1 = toggleTableSort({ columnKey: null, direction: null }, 'name');
  assert.deepEqual(s1, { columnKey: 'name', direction: 'asc' });

  const s2 = toggleTableSort(s1, 'name');
  assert.deepEqual(s2, { columnKey: 'name', direction: 'desc' });

  const s3 = toggleTableSort(s2, 'name');
  assert.deepEqual(s3, { columnKey: null, direction: null });

  const s4 = toggleTableSort(s2, 'score');
  assert.deepEqual(s4, { columnKey: 'score', direction: 'asc' });
});

test('sortTableRows and filterTableRows handle numeric and Indonesian string columns accurately', () => {
  const rows = [
    { id: '1', name: 'Cermin Putih', power: 72 },
    { id: '2', name: 'Elang Biru', power: 98 },
    { id: '3', name: 'Bintang Kuning', power: 85 },
  ];

  const ascNum = sortTableRows(rows, { columnKey: 'power', direction: 'asc' }, (r) => r.power);
  assert.deepEqual(
    ascNum.map((r) => r.id),
    ['1', '3', '2']
  );

  const descName = sortTableRows(rows, { columnKey: 'name', direction: 'desc' }, (r) => r.name);
  assert.deepEqual(
    descName.map((r) => r.id),
    ['2', '1', '3']
  );

  const filtered = filterTableRows(rows, 'elang', (r) => [r.name, r.power]);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, '2');
});

test('paginateTableRows and row selection helpers clamp pages and toggle cleanly', () => {
  const items = ['a', 'b', 'c', 'd', 'e'];
  const p2 = paginateTableRows(items, 2, 2);
  assert.deepEqual(p2.items, ['c', 'd']);
  assert.equal(p2.totalPages, 3);
  assert.equal(p2.startIndex, 3);
  assert.equal(p2.endIndex, 4);

  const clamped = paginateTableRows(items, 99, 2);
  assert.equal(clamped.safePage, 3);
  assert.deepEqual(clamped.items, ['e']);

  const sel1 = toggleRowSelection(['a'], 'b');
  assert.deepEqual(sel1, ['a', 'b']);
  const sel2 = toggleRowSelection(sel1, 'a');
  assert.deepEqual(sel2, ['b']);

  const selAll = toggleAllVisibleSelection(['b'], ['a', 'b', 'c']);
  assert.deepEqual(selAll.sort(), ['a', 'b', 'c']);
  const deselAll = toggleAllVisibleSelection(selAll, ['a', 'b', 'c']);
  assert.deepEqual(deselAll, []);
});
