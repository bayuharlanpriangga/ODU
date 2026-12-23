import { useMemo, useState, type ReactNode } from 'react';
import { OriasBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';
import { collectTreeBranchIds, filterTreeNodes } from '../../lib/utils/Cards/interactive';

export interface OriasTreeNode {
  id: string;
  label: string;
  /** Optional secondary monospace metadata (e.g. file size or count) */
  meta?: string;
  /** Optional sculpted crystal badge tag */
  badge?: string;
  /** Optional custom icon element */
  icon?: ReactNode;
  /** Optional OriasAnimatedIcon ID */
  iconId?: string;
  disabled?: boolean;
  children?: readonly OriasTreeNode[];
}

export interface OriasTreeViewProps {
  nodes: readonly OriasTreeNode[];
  /** Controlled selected node ID */
  selectedId?: string | null;
  defaultSelectedId?: string | null;
  onSelect?: (node: OriasTreeNode) => void;
  /** Initial expanded folder IDs */
  defaultExpandedIds?: readonly string[];
  /** Show live filter search bar above the tree (default `false`) */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Show Expand All / Collapse All mini controls (default `false`) */
  showControls?: boolean;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  className?: string;
  testId?: string;
}

function GrimoireFolderSvg({ open }: { open: boolean }) {
  return (
    <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
      {open ? (
        <g>
          <path
            d="M 2.2 6.2 C 2.2 5, 3.1 4.2, 4.3 4.2 L 7.8 4.2 L 9.5 6 L 15.7 6 C 16.9 6, 17.8 6.8, 17.8 8 L 17.8 9 L 3.8 9 L 2.2 15.5 Z"
            fill="#C4B5FD"
            stroke="#5227CC"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M 2.3 15.8 L 4.4 8.8 L 18.2 8.8 L 16.1 15.8 C 15.9 16.5, 15.2 17, 14.4 17 L 3.8 17 C 2.8 17, 2.1 16.4, 2.3 15.8 Z"
            fill="#EDE9FE"
            stroke="#5227CC"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M 11.4 10.6 L 12 12.2 L 13.6 12.8 L 12 13.4 L 11.4 15 L 10.8 13.4 L 9.2 12.8 L 10.8 12.2 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="0.7"
          />
        </g>
      ) : (
        <g>
          <path
            d="M 2.4 5.8 C 2.4 4.7, 3.3 3.9, 4.4 3.9 L 8.1 3.9 L 9.8 5.7 L 15.6 5.7 C 16.7 5.7, 17.6 6.6, 17.6 7.7 L 17.6 15 C 17.6 16.1, 16.7 17, 15.6 17 L 4.4 17 C 3.3 17, 2.4 16.1, 2.4 15 Z"
            fill="#EDE9FE"
            stroke="#5227CC"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M 6.5 11.4 L 13.5 11.4" stroke="#93D2FF" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

function CrystalScrollSvg({ active }: { active: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M 5 2.8 L 12.2 2.8 L 15.8 6.4 L 15.8 16.2 C 15.8 17, 15.1 17.6, 14.3 17.6 L 5.7 17.6 C 4.9 17.6, 4.2 17, 4.2 16.2 L 4.2 3.6 C 4.2 3.1, 4.6 2.8, 5 2.8 Z"
        fill={active ? '#EFEAFE' : '#FFFFFF'}
        stroke={active ? '#5227CC' : '#7C89A6'}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M 12 2.9 L 12 6.6 L 15.7 6.6"
        stroke={active ? '#5227CC' : '#7C89A6'}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M 7 10.6 L 13 10.6 M 7 13.6 L 11 13.6"
        stroke={active ? '#49A6F2' : '#B4C0D8'}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * OriasTreeView — Enchanted Grimoire Archive & Hierarchical Explorer
 * Recursive collapsible navigation tree with animated spellbook folders, glowing
 * constellation connector rails, live search auto-expansion, and crystal badges.
 */
export function OriasTreeView({
  nodes,
  selectedId,
  defaultSelectedId = null,
  onSelect,
  defaultExpandedIds = [],
  searchable = false,
  searchPlaceholder = 'Cari berkas atau mantra...',
  showControls = false,
  size: rawSize,
  className = '',
  testId = 'orias-tree-view',
}: OriasTreeViewProps) {
  const size = useOriasSize(rawSize);
  const isControlled = selectedId !== undefined;
  const [internalSelected, setInternalSelected] = useState<string | null>(defaultSelectedId);
  const [expandedSet, setExpandedSet] = useState<Set<string>>(() => new Set(defaultExpandedIds));
  const [query, setQuery] = useState('');

  const activeSelectedId = isControlled ? selectedId : internalSelected;

  const { nodes: visibleNodes, autoExpandIds } = useMemo(
    () => filterTreeNodes(nodes, query),
    [nodes, query]
  );

  const effectiveExpanded = useMemo(() => {
    if (!query.trim()) return expandedSet;
    const merged = new Set(expandedSet);
    for (const id of autoExpandIds) merged.add(id);
    return merged;
  }, [expandedSet, autoExpandIds, query]);

  const toggleExpand = (id: string) => {
    setExpandedSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpandedSet(new Set(collectTreeBranchIds(nodes)));
  const collapseAll = () => setExpandedSet(new Set());

  const rowPad =
    size === 'lg'
      ? 'py-2 px-3 text-sm'
      : size === 'md'
        ? 'py-1.5 px-2.5 text-[13px]'
        : 'py-1.5 px-2 text-xs';

  const renderBranch = (list: readonly OriasTreeNode[], depth: number) => (
    <ul role={depth === 0 ? 'tree' : 'group'} className="space-y-0.5">
      {list.map((node) => {
        const hasChildren = Boolean(node.children && node.children.length > 0);
        const isExpanded = effectiveExpanded.has(node.id);
        const isSelected = activeSelectedId === node.id;

        return (
          <li
            key={node.id}
            role="treeitem"
            aria-expanded={hasChildren ? isExpanded : undefined}
            aria-selected={isSelected}
            className="relative"
          >
            <button
              type="button"
              disabled={node.disabled}
              onClick={() => {
                if (hasChildren) toggleExpand(node.id);
                if (!isControlled) setInternalSelected(node.id);
                onSelect?.(node);
              }}
              className={`group w-full flex items-center gap-2 rounded-[11px] text-left transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${rowPad} ${
                isSelected
                  ? 'bg-gradient-to-r from-[#F3EEFF] via-[#EFF7FF] to-[#FFFDF0] text-[#431BA8] font-bold shadow-[inset_0_0_0_1.25px_rgba(82,39,204,0.28)]'
                  : 'text-[#282E42] hover:bg-[#F5F7FF] hover:text-[#431BA8]'
              }`}
            >
              {/* Animated Caret / Leaf Star Dot */}
              <span className="w-4 h-4 shrink-0 inline-flex items-center justify-center">
                {hasChildren ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                    className={`text-[#6D4AFF] transition-transform duration-200 ${
                      isExpanded ? 'rotate-90' : 'rotate-0'
                    }`}
                  >
                    <path
                      d="M5 3L9.5 7L5 11"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#FFD426] ring-2 ring-[#5227CC]/30' : 'bg-[#CBD5E1] group-hover:bg-[#93D2FF]'
                    }`}
                  />
                )}
              </span>

              {/* Node Icon */}
              {node.icon ? (
                <span className="shrink-0 inline-flex items-center justify-center">{node.icon}</span>
              ) : node.iconId ? (
                <OriasAnimatedIcon
                  iconId={node.iconId}
                  size={15}
                  variant={isSelected ? 'duotone-ice' : 'duotone-purple'}
                  compact
                />
              ) : hasChildren ? (
                <GrimoireFolderSvg open={isExpanded} />
              ) : (
                <CrystalScrollSvg active={isSelected} />
              )}

              {/* Node Label */}
              <span className="flex-1 truncate">{node.label}</span>

              {/* Optional Meta & Crystal Badge */}
              {node.meta && (
                <span className="font-mono text-[10px] font-semibold text-[#7C86A2] shrink-0">
                  {node.meta}
                </span>
              )}
              {node.badge && (
                <OriasBadge shape="seal" tone={isSelected ? 'citrine' : 'prism'} size="sm">
                  {node.badge}
                </OriasBadge>
              )}
            </button>

            {/* Nested Children with Glowing Constellation Connector Rail */}
            {hasChildren && isExpanded && (
              <div className="relative ml-[15px] pl-3 mt-0.5 border-l-[1.5px] border-dashed border-[#D3C7FC]">
                {renderBranch(node.children!, depth + 1)}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div
      data-testid={testId}
      className={`rounded-[18px] p-[1.5px] bg-gradient-to-br from-[#C4B5FD]/60 via-[#93D2FF]/55 to-[#FFD426]/45 shadow-[0_4px_0_rgba(82,39,204,0.08)] ${className}`}
    >
      <div className="rounded-[16.5px] bg-white p-3 space-y-2.5">
        {(searchable || showControls) && (
          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#EDF1FA]">
            {searchable && (
              <div className="relative flex-1 min-w-[160px]">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#6D4AFF]">
                  <OriasAnimatedIcon iconId="search" size={13} variant="duotone-purple" compact />
                </span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label="Cari di pohon navigasi"
                  className="w-full h-8 pl-8 pr-7 rounded-[10px] border border-[#DCE5F5] bg-[#FAFBFD] text-xs text-[#1A1429] placeholder:text-[#8E98B3] focus:outline-none focus:border-[#5227CC] focus:bg-white transition"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-bold text-[#7C86A2] hover:text-[#5227CC] cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            )}

            {showControls && (
              <div className="flex items-center gap-1 ml-auto">
                <button
                  type="button"
                  onClick={expandAll}
                  className="h-7 px-2.5 rounded-[9px] border border-[#E2E8F5] bg-[#FAFBFD] hover:border-[#5227CC] hover:text-[#5227CC] font-mono text-[10px] font-bold text-[#545A6E] transition cursor-pointer"
                >
                  Buka Semua
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="h-7 px-2.5 rounded-[9px] border border-[#E2E8F5] bg-[#FAFBFD] hover:border-[#5227CC] hover:text-[#5227CC] font-mono text-[10px] font-bold text-[#545A6E] transition cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            )}
          </div>
        )}

        {visibleNodes.length > 0 ? (
          renderBranch(visibleNodes, 0)
        ) : (
          <div className="py-6 text-center text-xs text-[#7C86A2] font-medium">
            ✦ Tidak ada berkas yang cocok dengan “{query}”
          </div>
        )}
      </div>
    </div>
  );
}
