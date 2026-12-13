export interface OriasHierarchicalOption {
  value: string;
  label: string;
  children?: readonly OriasHierarchicalOption[];
}

/**
 * Checks whether any option in the provided list defines non-empty nested `children`.
 */
export function hasDropDownChildren<T extends OriasHierarchicalOption>(
  options: readonly T[]
): boolean {
  return options.some((opt) => Array.isArray(opt.children) && opt.children.length > 0);
}

/**
 * Recursively finds the full ancestor-to-leaf path for `targetValue`.
 * Returns `null` if `targetValue` does not exist anywhere in the tree.
 */
export function findDropDownOptionPath<T extends OriasHierarchicalOption>(
  options: readonly T[],
  targetValue: string
): T[] | null {
  for (const opt of options) {
    if (opt.value === targetValue) {
      return [opt];
    }
    if (opt.children && opt.children.length > 0) {
      const subPath = findDropDownOptionPath(opt.children as readonly T[], targetValue);
      if (subPath) {
        return [opt, ...subPath];
      }
    }
  }
  return null;
}

/**
 * Returns `true` if `option` itself or any descendant inside `option.children` matches `targetValue`.
 */
export function doesDropDownBranchContainValue<T extends OriasHierarchicalOption>(
  option: T,
  targetValue: string
): boolean {
  if (option.value === targetValue) return true;
  if (!option.children || option.children.length === 0) return false;
  return findDropDownOptionPath(option.children as readonly T[], targetValue) !== null;
}

/**
 * Resolves the active drill-down breadcrumb trail and visible option list for a given `drillPath`.
 * Safely stops at the deepest valid branch if options change dynamically.
 */
export function resolveDropDownLevel<T extends OriasHierarchicalOption>(
  options: readonly T[],
  drillPath: readonly string[]
): {
  trail: T[];
  items: readonly T[];
} {
  const trail: T[] = [];
  let currentItems: readonly T[] = options;

  for (const segment of drillPath) {
    const match = currentItems.find(
      (opt) => opt.value === segment && Array.isArray(opt.children) && opt.children.length > 0
    );
    if (!match || !match.children) break;
    trail.push(match);
    currentItems = match.children as readonly T[];
  }

  return { trail, items: currentItems };
}
