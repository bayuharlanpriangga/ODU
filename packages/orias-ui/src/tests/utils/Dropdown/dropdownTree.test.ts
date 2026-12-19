import test from 'node:test';
import assert from 'node:assert/strict';
import {
  doesDropDownBranchContainValue,
  findDropDownOptionPath,
  hasDropDownChildren,
  resolveDropDownLevel,
  type OriasHierarchicalOption,
} from '../../../lib/utils/Dropdown/dropdownTree';

const TREE: readonly OriasHierarchicalOption[] = [
  {
    value: 'group-b',
    label: 'Kategori B',
    children: [
      { value: 'b-1', label: 'Sub B1' },
      {
        value: 'b-2',
        label: 'Sub B2',
        children: [
          { value: 'b-2-a', label: 'Detail B2A' },
          { value: 'b-2-b', label: 'Detail B2B' },
        ],
      },
    ],
  },
  {
    value: 'group-c',
    label: 'Kategori C',
    children: [
      { value: 'c-1', label: 'Sub C1' },
      { value: 'c-2', label: 'Sub C2' },
    ],
  },
  { value: 'direct', label: 'Langsung' },
];

test('hasDropDownChildren distinguishes flat lists from nested trees accurately', () => {
  assert.equal(hasDropDownChildren([{ value: 'a', label: 'A' }]), false);
  assert.equal(hasDropDownChildren(TREE), true);
});

test('findDropDownOptionPath resolves multi-level paths and returns null for unknown values', () => {
  const deepPath = findDropDownOptionPath(TREE, 'b-2-b');
  assert.ok(deepPath);
  assert.deepEqual(
    deepPath.map((n) => n.value),
    ['group-b', 'b-2', 'b-2-b']
  );

  const flatPath = findDropDownOptionPath(TREE, 'direct');
  assert.deepEqual(flatPath?.map((n) => n.value), ['direct']);

  assert.equal(findDropDownOptionPath(TREE, 'missing'), null);
});

test('resolveDropDownLevel drills into nested categories and falls back cleanly on invalid paths', () => {
  const root = resolveDropDownLevel(TREE, []);
  assert.equal(root.trail.length, 0);
  assert.equal(root.items.length, 3);

  const levelB = resolveDropDownLevel(TREE, ['group-b']);
  assert.deepEqual(levelB.trail.map((n) => n.value), ['group-b']);
  assert.deepEqual(levelB.items.map((n) => n.value), ['b-1', 'b-2']);

  const levelB2 = resolveDropDownLevel(TREE, ['group-b', 'b-2']);
  assert.deepEqual(levelB2.trail.map((n) => n.value), ['group-b', 'b-2']);
  assert.deepEqual(levelB2.items.map((n) => n.value), ['b-2-a', 'b-2-b']);

  const safeInvalid = resolveDropDownLevel(TREE, ['group-c', 'non-existent']);
  assert.deepEqual(safeInvalid.trail.map((n) => n.value), ['group-c']);
  assert.deepEqual(safeInvalid.items.map((n) => n.value), ['c-1', 'c-2']);
});

test('doesDropDownBranchContainValue identifies ancestor branches accurately', () => {
  assert.equal(doesDropDownBranchContainValue(TREE[0], 'b-2-a'), true);
  assert.equal(doesDropDownBranchContainValue(TREE[1], 'b-2-a'), false);
  assert.equal(doesDropDownBranchContainValue(TREE[1], 'c-2'), true);
});
