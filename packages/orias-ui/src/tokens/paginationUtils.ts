export type OriasPaginationItem =
  | { type: 'page'; page: number }
  | { type: 'ellipsis'; id: 'start' | 'end' };

/** Clamps a 1-indexed page number safely within [1, Math.max(1, totalPages)]. */
export function clampPaginationPage(page: number, totalPages: number): number {
  const safeTotal = Math.max(1, Math.floor(totalPages));
  if (!Number.isFinite(page)) return 1;
  return Math.min(safeTotal, Math.max(1, Math.floor(page)));
}

function range(start: number, end: number): number[] {
  const result: number[] = [];
  for (let i = start; i <= end; i += 1) {
    result.push(i);
  }
  return result;
}

/**
 * Generates an ordered pagination sequence with smart start/end ellipses.
 * Never replaces a single missing page number with an ellipsis.
 */
export function buildPaginationItems(
  page: number,
  totalPages: number,
  siblingCount = 1,
  boundaryCount = 1
): OriasPaginationItem[] {
  const safeTotal = Math.floor(totalPages);
  if (!Number.isFinite(safeTotal) || safeTotal <= 0) return [];

  const safeSibling = Math.max(0, Math.floor(siblingCount));
  const safeBoundary = Math.max(1, Math.floor(boundaryCount));
  const current = clampPaginationPage(page, safeTotal);

  const maxVisibleWithoutEllipsis = safeBoundary * 2 + safeSibling * 2 + 3;
  if (safeTotal <= maxVisibleWithoutEllipsis) {
    return range(1, safeTotal).map((p) => ({ type: 'page', page: p }));
  }

  const startPages = range(1, Math.min(safeBoundary, safeTotal));
  const endPages = range(Math.max(safeTotal - safeBoundary + 1, safeBoundary + 1), safeTotal);

  const siblingsStart = Math.max(
    Math.min(current - safeSibling, safeTotal - safeBoundary - safeSibling * 2 - 1),
    safeBoundary + 2
  );
  const siblingsEnd = Math.min(
    Math.max(current + safeSibling, safeBoundary + safeSibling * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : safeTotal - 1
  );

  const items: OriasPaginationItem[] = [];

  for (const p of startPages) {
    items.push({ type: 'page', page: p });
  }

  if (siblingsStart > safeBoundary + 2) {
    items.push({ type: 'ellipsis', id: 'start' });
  } else if (safeBoundary + 1 < safeTotal - safeBoundary) {
    items.push({ type: 'page', page: safeBoundary + 1 });
  }

  for (const p of range(siblingsStart, siblingsEnd)) {
    items.push({ type: 'page', page: p });
  }

  if (siblingsEnd < safeTotal - safeBoundary - 1) {
    items.push({ type: 'ellipsis', id: 'end' });
  } else if (safeTotal - safeBoundary > safeBoundary) {
    items.push({ type: 'page', page: safeTotal - safeBoundary });
  }

  for (const p of endPages) {
    items.push({ type: 'page', page: p });
  }

  return items;
}
