import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateScrollProgress,
  filterCommandItems,
  formatNavIndex,
  getActiveSectionId,
  getPageIndexMap,
  getPagesInGroup,
} from './navigationUtils';

test('formatNavIndex zero-pads architectural index rail numbers', () => {
  assert.equal(formatNavIndex(0), '01');
  assert.equal(formatNavIndex(8), '09');
  assert.equal(formatNavIndex(9), '10');
});

test('calculateScrollProgress clamps ratios between 0 and 1 cleanly', () => {
  assert.equal(calculateScrollProgress(0, 1200, 900), 0);
  assert.equal(calculateScrollProgress(150, 1200, 900), 0.5);
  assert.equal(calculateScrollProgress(300, 1200, 900), 1);
  assert.equal(calculateScrollProgress(500, 1200, 900), 1);
  assert.equal(calculateScrollProgress(0, 800, 900), 0);
});

test('getActiveSectionId selects the last section at or above threshold', () => {
  const sections = [
    { id: 'sec-1', top: -220 },
    { id: 'sec-2', top: 90 },
    { id: 'sec-3', top: 480 },
  ];
  assert.equal(getActiveSectionId(sections, 140), 'sec-2');
  assert.equal(getActiveSectionId([], 140), null);
});

test('getPagesInGroup and getPageIndexMap cover all 15 documentation pages', () => {
  assert.equal(getPagesInGroup('Pengantar').length, 1);
  assert.equal(getPagesInGroup('Fondasi').length, 3);
  assert.equal(getPagesInGroup('Komponen').length, 11);
  const indexMap = getPageIndexMap();
  assert.equal(indexMap.overview, '01');
  assert.equal(indexMap.tabs, '08');
  assert.equal(indexMap.dropdown, '09');
  assert.equal(indexMap.forms, '10');
  assert.equal(indexMap.modal, '11');
  assert.equal(indexMap.notifications, '12');
  assert.equal(indexMap.loading, '13');
  assert.equal(indexMap.charts, '14');
  assert.equal(indexMap.calendar, '15');
});

test('filterCommandItems returns matching pages, live sections, and actions', () => {
  const liveSections = [
    { id: 'sec-scrollbar', label: 'Gaya Scrollbar Gradien Palet' },
    { id: 'sec-wcag', label: 'Simulasi Pasangan Teks & Latar' },
  ];
  const results = filterCommandItems('scrollbar', liveSections);
  assert.ok(results.some((item) => item.kind === 'page' && item.pageId === 'colors'));
  assert.ok(results.some((item) => item.kind === 'section' && item.sectionId === 'sec-scrollbar'));

  const exportResults = filterCommandItems('ekspor', liveSections);
  assert.ok(exportResults.some((item) => item.kind === 'action' && item.id === 'action-export'));
});
