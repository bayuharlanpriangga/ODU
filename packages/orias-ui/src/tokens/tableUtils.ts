// ============================================================================
// Orias Table Utilities — Pure Sorting, Filtering, Pagination & Selection Logic
// ============================================================================

export type OriasTableSortDirection = 'asc' | 'desc' | null;
export type OriasTableDensity = 'compact' | 'comfortable' | 'spacious';

export interface OriasTableSortState {
  columnKey: string | null;
  direction: OriasTableSortDirection;
}

/**
 * Cycles sort state cleanly: unsorted -> asc -> desc -> unsorted.
 * Clicking a different column always begins with ascending order.
 */
export function toggleTableSort(
  current: OriasTableSortState,
  columnKey: string
): OriasTableSortState {
  if (current.columnKey !== columnKey) {
    return { columnKey, direction: 'asc' };
  }
  if (current.direction === 'asc') {
    return { columnKey, direction: 'desc' };
  }
  if (current.direction === 'desc') {
    return { columnKey: null, direction: null };
  }
  return { columnKey, direction: 'asc' };
}

/**
 * Immutable locale- & type-aware sorter supporting strings, numbers, Dates, and nullish values.
 */
export function sortTableRows<T>(
  rows: readonly T[],
  sortState: OriasTableSortState,
  getValue: (row: T, columnKey: string) => string | number | Date | null | undefined
): T[] {
  if (!sortState.columnKey || !sortState.direction) {
    return [...rows];
  }

  const key = sortState.columnKey;
  const factor = sortState.direction === 'asc' ? 1 : -1;

  return [...rows].sort((a, b) => {
    const valA = getValue(a, key);
    const valB = getValue(b, key);

    const aEmpty = valA === null || valA === undefined || valA === '';
    const bEmpty = valB === null || valB === undefined || valB === '';
    if (aEmpty && bEmpty) return 0;
    if (aEmpty) return 1;
    if (bEmpty) return -1;

    if (valA instanceof Date && valB instanceof Date) {
      return (valA.getTime() - valB.getTime()) * factor;
    }

    if (typeof valA === 'number' && typeof valB === 'number') {
      return (valA - valB) * factor;
    }

    return String(valA).localeCompare(String(valB), 'id', { numeric: true, sensitivity: 'base' }) * factor;
  });
}

/**
 * Case-insensitive search filter across extracted string fields per row.
 */
export function filterTableRows<T>(
  rows: readonly T[],
  query: string,
  getSearchFields: (row: T) => readonly (string | number | null | undefined)[]
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...rows];
  return rows.filter((row) =>
    getSearchFields(row).some((field) =>
      field !== null && field !== undefined && String(field).toLowerCase().includes(q)
    )
  );
}

export interface PaginatedTableResult<T> {
  items: T[];
  safePage: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
}

/**
 * Slices rows cleanly for the requested 1-based page with safe bounds.
 */
export function paginateTableRows<T>(
  rows: readonly T[],
  page: number,
  pageSize: number
): PaginatedTableResult<T> {
  const totalItems = rows.length;
  const safeSize = Math.max(1, Math.floor(pageSize));
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const safePage = Math.max(1, Math.min(Math.floor(page) || 1, totalPages));
  const start = (safePage - 1) * safeSize;
  const items = rows.slice(start, start + safeSize);

  return {
    items,
    safePage,
    totalPages,
    totalItems,
    startIndex: totalItems === 0 ? 0 : start + 1,
    endIndex: Math.min(totalItems, start + items.length),
  };
}

export function toggleRowSelection(
  selectedKeys: readonly string[],
  rowKey: string
): string[] {
  return selectedKeys.includes(rowKey)
    ? selectedKeys.filter((k) => k !== rowKey)
    : [...selectedKeys, rowKey];
}

export function toggleAllVisibleSelection(
  selectedKeys: readonly string[],
  visibleKeys: readonly string[]
): string[] {
  if (visibleKeys.length === 0) return [...selectedKeys];
  const allSelected = visibleKeys.every((k) => selectedKeys.includes(k));
  if (allSelected) {
    const visibleSet = new Set(visibleKeys);
    return selectedKeys.filter((k) => !visibleSet.has(k));
  }
  const next = new Set(selectedKeys);
  for (const k of visibleKeys) next.add(k);
  return Array.from(next);
}
