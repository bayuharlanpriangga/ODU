export interface TreeFilterableNode {
  id: string;
  label: string;
  meta?: string;
  badge?: string;
  children?: readonly TreeFilterableNode[];
}

export interface KanbanMovableCard {
  id: string;
}

export interface KanbanMovableColumn<TCard extends KanbanMovableCard = KanbanMovableCard> {
  id: string;
  cards: readonly TCard[];
}

/** Wrap or clamp slide index safely for Carousel & Lightbox */
export function clampSlideIndex(index: number, count: number, loop = true): number {
  if (count <= 0) return 0;
  if (loop) {
    return ((index % count) + count) % count;
  }
  return Math.max(0, Math.min(count - 1, index));
}

/** Resolve 0 / 0.5 / 1 fill ratio for a glyph at `slotIndex` */
export function computeRatingFillRatio(value: number, slotIndex: number): 0 | 0.5 | 1 {
  if (value >= slotIndex + 1) return 1;
  if (value >= slotIndex + 0.5) return 0.5;
  return 0;
}

/** Collect all branch IDs that have at least one child node */
export function collectTreeBranchIds<T extends TreeFilterableNode>(nodes: readonly T[]): string[] {
  const ids: string[] = [];
  const walk = (list: readonly T[]) => {
    for (const node of list) {
      if (node.children && node.children.length > 0) {
        ids.push(node.id);
        walk(node.children as readonly T[]);
      }
    }
  };
  walk(nodes);
  return ids;
}

/** Recursively filter a tree while preserving ancestors of matching descendants */
export function filterTreeNodes<T extends TreeFilterableNode>(
  nodes: readonly T[],
  rawQuery: string
): { nodes: T[]; autoExpandIds: string[] } {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return { nodes: nodes as T[], autoExpandIds: [] };
  }

  const expanded: string[] = [];

  const filterList = (list: readonly T[]): T[] => {
    const out: T[] = [];
    for (const item of list) {
      const selfMatches =
        item.label.toLowerCase().includes(query) ||
        (item.meta?.toLowerCase().includes(query) ?? false) ||
        (item.badge?.toLowerCase().includes(query) ?? false);

      const matchedChildren = item.children
        ? filterList(item.children as readonly T[])
        : [];

      if (selfMatches || matchedChildren.length > 0) {
        if (matchedChildren.length > 0) expanded.push(item.id);
        out.push({
          ...item,
          children: item.children
            ? selfMatches && matchedChildren.length === 0
              ? item.children
              : matchedChildren
            : undefined,
        });
      }
    }
    return out;
  };

  return { nodes: filterList(nodes), autoExpandIds: expanded };
}

/** Immutably move a Kanban card to a target column and optional index */
export function moveKanbanCard<
  TCard extends KanbanMovableCard,
  TCol extends KanbanMovableColumn<TCard>,
>(
  columns: readonly TCol[],
  cardId: string,
  targetColumnId: string,
  targetIndex?: number
): TCol[] {
  const hasTarget = columns.some((c) => c.id === targetColumnId);
  if (!hasTarget) return columns.map((c) => ({ ...c, cards: [...c.cards] }));

  let movingCard: TCard | null = null;

  const stripped = columns.map((col) => {
    const found = col.cards.find((c) => c.id === cardId);
    if (found) {
      movingCard = found;
      return { ...col, cards: col.cards.filter((c) => c.id !== cardId) };
    }
    return { ...col, cards: [...col.cards] };
  });

  if (!movingCard) return columns.map((c) => ({ ...c, cards: [...c.cards] }));

  return stripped.map((col) => {
    if (col.id !== targetColumnId) return col;
    const nextCards = [...col.cards];
    const insertAt =
      targetIndex === undefined
        ? nextCards.length
        : Math.max(0, Math.min(nextCards.length, targetIndex));
    nextCards.splice(insertAt, 0, movingCard!);
    return { ...col, cards: nextCards };
  });
}
