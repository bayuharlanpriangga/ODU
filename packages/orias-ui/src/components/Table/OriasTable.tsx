import { useMemo, useState, type ReactNode } from 'react';
import { OriasCheckbox } from '../Buttons/OriasCheckbox';
import { OriasPagination } from '../Navigations/OriasPagination';
import { OriasSearchBar } from '../Navigations/OriasSearchBar';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import {
  filterTableRows,
  paginateTableRows,
  sortTableRows,
  toggleAllVisibleSelection,
  toggleRowSelection,
  toggleTableSort,
  type OriasTableDensity,
  type OriasTableSortState,
} from '../../lib/utils/Table/table';

export type OriasTableBadgeTone =
  | 'amethyst'
  | 'ice'
  | 'citrine'
  | 'emerald'
  | 'rose'
  | 'neutral';

export interface OriasTableBadgeProps {
  tone?: OriasTableBadgeTone;
  sparkle?: boolean;
  children: ReactNode;
  className?: string;
}

const BADGE_STYLES: Record<
  OriasTableBadgeTone,
  { bg: string; border: string; text: string; dot: string }
> = {
  amethyst: { bg: '#F4EEFF', border: '#CDBAF9', text: '#5227CC', dot: '#7C5AF0' },
  ice: { bg: '#EAF6FF', border: '#93D2FF', text: '#0A549E', dot: '#49A6F2' },
  citrine: { bg: '#FFFBE0', border: '#F2CA38', text: '#7A5900', dot: '#E5B800' },
  emerald: { bg: '#EAFBF3', border: '#7CE6BE', text: '#065F46', dot: '#10B981' },
  rose: { bg: '#FFF1F2', border: '#FDA4AF', text: '#9F1239', dot: '#F43F5E' },
  neutral: { bg: '#F4F6FA', border: '#D4DBE6', text: '#475569', dot: '#94A3B8' },
};

/**
 * OriasTableBadge — Enchanted Crystal Pill Badge for Table Status, Elements & Roles
 */
export function OriasTableBadge({
  tone = 'amethyst',
  sparkle = false,
  children,
  className = '',
}: OriasTableBadgeProps) {
  const s = BADGE_STYLES[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        color: s.text,
      }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10.5px] font-bold leading-5 whitespace-nowrap ${className}`}
    >
      {sparkle ? (
        <svg width="9" height="9" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
            fill={s.dot}
          />
        </svg>
      ) : (
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: s.dot }}
        />
      )}
      <span>{children}</span>
    </span>
  );
}

export interface OriasTableColumn<T> {
  key: string;
  header: ReactNode;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  /** Value extractor used for sorting when `sortable` is true */
  sortValue?: (row: T) => string | number | Date | null | undefined;
  /** Custom cell renderer; falls back to `row[key]` */
  render?: (row: T, index: number) => ReactNode;
  /** Apply `tabular-nums` alignment for numeric metrics */
  numeric?: boolean;
  width?: string;
  hideOnMobile?: boolean;
}

export interface OriasTableProps<T> {
  columns: readonly OriasTableColumn<T>[];
  data: readonly T[];
  rowKey: (row: T, index: number) => string;
  caption?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Show live crystal search input in the table toolbar */
  searchable?: boolean;
  searchPlaceholder?: string;
  searchFields?: (row: T) => readonly (string | number | null | undefined)[];
  /** Enable playful crystal checkboxes for row selection */
  selectable?: boolean;
  selectedKeys?: readonly string[];
  onSelectionChange?: (keys: string[]) => void;
  /** Row vertical padding density */
  density?: OriasTableDensity;
  /** Show interactive density switcher (`Padat | Nyaman | Lega`) */
  showDensityToggle?: boolean;
  /** Optional built-in pagination page size (omit or 0 to show all rows) */
  pageSize?: number;
  stickyHeader?: boolean;
  striped?: boolean;
  loading?: boolean;
  loadingRows?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  onRowClick?: (row: T) => void;
  headerAction?: ReactNode;
  footerNote?: ReactNode;
  className?: string;
  testId?: string;
}

const DENSITY_CELL_PADDING: Record<OriasTableDensity, string> = {
  compact: 'px-3.5 py-2',
  comfortable: 'px-4 py-3',
  spacious: 'px-5 py-4',
};

const DENSITY_LABELS: readonly { id: OriasTableDensity; label: string }[] = [
  { id: 'compact', label: 'Padat' },
  { id: 'comfortable', label: 'Nyaman' },
  { id: 'spacious', label: 'Lega' },
];

function TinyStar({ color = '#FFD426', size = 10 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * OriasTable — Magical-Playful Fantasy Data Table Component
 * Semantic HTML table with 4-color prismatic ledger framing, frosted sticky header,
 * live sorting, crystal checkboxes, search, density control, loading shimmer & pagination.
 */
export function OriasTable<T>({
  columns,
  data,
  rowKey,
  caption,
  eyebrow,
  title,
  subtitle,
  searchable = false,
  searchPlaceholder = 'Cari data dalam tabel...',
  searchFields,
  selectable = false,
  selectedKeys,
  onSelectionChange,
  density: controlledDensity,
  showDensityToggle = false,
  pageSize = 0,
  stickyHeader = true,
  striped = true,
  loading = false,
  loadingRows = 5,
  emptyTitle = 'Belum ada catatan di buku kristal',
  emptyDescription = 'Coba ubah kata kunci pencarian atau tambahkan data baru untuk melihat isi tabel.',
  onRowClick,
  headerAction,
  footerNote,
  className = '',
  testId = 'orias-table',
}: OriasTableProps<T>) {
  const [sortState, setSortState] = useState<OriasTableSortState>({
    columnKey: null,
    direction: null,
  });
  const [query, setQuery] = useState('');
  const [internalDensity, setInternalDensity] = useState<OriasTableDensity>(
    controlledDensity ?? 'comfortable'
  );
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const activeDensity = controlledDensity ?? internalDensity;
  const activeSelected = selectedKeys ?? internalSelected;

  const updateSelection = (next: string[]) => {
    if (selectedKeys === undefined) {
      setInternalSelected(next);
    }
    onSelectionChange?.(next);
  };

  // 1. Filter
  const filteredRows = useMemo(() => {
    if (!searchable || !query.trim()) return [...data];
    return filterTableRows(data, query, (row) => {
      if (searchFields) return searchFields(row);
      return columns.map((col) => {
        if (col.sortValue) {
          const v = col.sortValue(row);
          return v instanceof Date ? v.toISOString() : v;
        }
        const raw = (row as Record<string, unknown>)[col.key];
        return typeof raw === 'string' || typeof raw === 'number' ? raw : '';
      });
    });
  }, [data, searchable, query, searchFields, columns]);

  // 2. Sort
  const sortedRows = useMemo(() => {
    if (!sortState.columnKey || !sortState.direction) return filteredRows;
    const colMap = new Map(columns.map((c) => [c.key, c]));
    return sortTableRows(filteredRows, sortState, (row, key) => {
      const col = colMap.get(key);
      if (col?.sortValue) return col.sortValue(row);
      const raw = (row as Record<string, unknown>)[key];
      if (typeof raw === 'string' || typeof raw === 'number' || raw instanceof Date) {
        return raw;
      }
      return raw === null || raw === undefined ? null : String(raw);
    });
  }, [filteredRows, sortState, columns]);

  // 3. Paginate
  const paginated = useMemo(() => {
    if (!pageSize || pageSize <= 0) {
      return {
        items: sortedRows,
        safePage: 1,
        totalPages: 1,
        totalItems: sortedRows.length,
        startIndex: sortedRows.length === 0 ? 0 : 1,
        endIndex: sortedRows.length,
      };
    }
    return paginateTableRows(sortedRows, page, pageSize);
  }, [sortedRows, page, pageSize]);

  const visibleRowKeys = useMemo(
    () => paginated.items.map((row, idx) => rowKey(row, idx)),
    [paginated.items, rowKey]
  );

  const allVisibleSelected =
    visibleRowKeys.length > 0 && visibleRowKeys.every((k) => activeSelected.includes(k));
  const someVisibleSelected =
    !allVisibleSelected && visibleRowKeys.some((k) => activeSelected.includes(k));

  const cellPad = DENSITY_CELL_PADDING[activeDensity];
  const hasToolbar = Boolean(
    eyebrow || title || subtitle || searchable || showDensityToggle || headerAction
  );

  const alignClass = (align?: 'left' | 'center' | 'right') =>
    align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left';

  return (
    <div data-testid={testId} className={`orias-table-shell ${className}`}>
      {/* Signature 4-Color Orias Prismatic Top Crown */}
      <div aria-hidden="true" className="orias-table-prism-crown" />

      {/* Enchanted Toolbar (only rendered when heading or controls exist) */}
      {hasToolbar && (
        <div className="orias-table-toolbar px-4 sm:px-5 py-3.5 border-b border-[#E5ECF7] flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {(eyebrow || title || subtitle) && (
            <div className="min-w-0">
              {eyebrow && (
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC] mb-0.5">
                  <TinyStar size={9} />
                  <span>{eyebrow}</span>
                </p>
              )}
              {title && (
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A1429] leading-snug">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-xs text-[#545A6E] mt-0.5">{subtitle}</p>
              )}
            </div>
          )}

          <div
            className={`flex flex-wrap items-center gap-2.5 ${
              !(eyebrow || title || subtitle) ? 'w-full justify-between' : ''
            }`}
          >
            {searchable && (
              <OriasSearchBar
                value={query}
                onChange={(next) => {
                  setQuery(next);
                  setPage(1);
                }}
                size="sm"
                expandDirection={!(eyebrow || title || subtitle) ? 'right' : 'left'}
                expandedWidthClass="w-[210px] sm:w-[248px]"
                placeholder={searchPlaceholder}
                ariaLabel={searchPlaceholder}
                openAriaLabel={searchPlaceholder}
                testId={`${testId}-search`}
              />
            )}

            {showDensityToggle && (
              <div
                role="group"
                aria-label="Kepadatan baris tabel"
                className="inline-flex items-center p-0.5 rounded-[11px] bg-[#F1F4FA] border border-[#DCE4F2]"
              >
                {DENSITY_LABELS.map((d) => {
                  const isAct = activeDensity === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setInternalDensity(d.id)}
                      className={`px-2.5 py-1 rounded-[9px] font-mono text-[10.5px] font-semibold transition-all cursor-pointer ${
                        isAct
                          ? 'bg-white text-[#5227CC] shadow-[0_1px_4px_rgba(82,39,204,0.16)]'
                          : 'text-[#545A6E] hover:text-[#1A1429]'
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            )}

            {headerAction}
          </div>
        </div>
      )}

      {/* Selection Banner when Rows Are Selected */}
      {selectable && activeSelected.length > 0 && (
        <div
          data-testid={`${testId}-selection-bar`}
          className="px-4 sm:px-5 py-2.5 bg-gradient-to-r from-[#F3EEFF] via-[#EAF6FF] to-[#FFFBE3] border-b border-[#D8CEFA] flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <span className="inline-flex items-center gap-2 font-semibold text-[#3B1899]">
            <TinyStar color="#FFD426" size={11} />
            <span className="tabular-nums">{activeSelected.length} baris terpilih</span>
          </span>
          <button
            type="button"
            onClick={() => updateSelection([])}
            className="font-mono text-[11px] font-bold text-[#5227CC] hover:underline cursor-pointer"
          >
            Batalkan pilihan
          </button>
        </div>
      )}

      {/* Accessible Horizontally & Vertically Scrollable Table Region */}
      <OriasScrollArea
        orientation="both"
        surface="inset"
        edgeInset={8}
        depKey={`${paginated.items.length}-${columns.length}`}
        role="region"
        ariaLabel={caption ?? title ?? 'Tabel data Orias'}
        tabIndex={0}
        className="w-full"
        viewportClassName="max-h-[540px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#49A6F2]"
      >
        <table className="w-full border-collapse text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}

          <thead
            className={`orias-table-thead border-b border-[#DCE5F4] ${
              stickyHeader ? 'sticky top-0 z-10' : ''
            }`}
          >
            <tr>
              {selectable && (
                <th scope="col" className="w-11 px-4 py-3 text-center">
                  <OriasCheckbox
                    checked={allVisibleSelected}
                    indeterminate={someVisibleSelected}
                    ariaLabel="Pilih semua baris yang tampil"
                    onChange={() =>
                      updateSelection(
                        toggleAllVisibleSelection(activeSelected, visibleRowKeys)
                      )
                    }
                    testId={`${testId}-select-all`}
                  />
                </th>
              )}

              {columns.map((col) => {
                const isSorted = sortState.columnKey === col.key && sortState.direction !== null;
                const ariaSort = !col.sortable
                  ? undefined
                  : sortState.columnKey === col.key && sortState.direction === 'asc'
                  ? 'ascending'
                  : sortState.columnKey === col.key && sortState.direction === 'desc'
                  ? 'descending'
                  : 'none';

                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={ariaSort}
                    style={col.width ? { width: col.width } : undefined}
                    className={`px-4 py-3 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#434A63] whitespace-nowrap ${alignClass(
                      col.align
                    )} ${col.hideOnMobile ? 'hidden md:table-cell' : ''}`}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSortState((prev) => toggleTableSort(prev, col.key));
                          setPage(1);
                        }}
                        className={`inline-flex items-center gap-1.5 hover:text-[#5227CC] transition-colors cursor-pointer ${
                          isSorted ? 'text-[#5227CC]' : ''
                        } ${col.align === 'right' ? 'flex-row-reverse' : ''}`}
                      >
                        <span>{col.header}</span>
                        <span className="inline-flex items-center gap-0.5">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path
                              d="M6 2L8.6 4.8H3.4L6 2Z"
                              fill={
                                isSorted && sortState.direction === 'asc'
                                  ? '#5227CC'
                                  : '#B0BCD2'
                              }
                            />
                            <path
                              d="M6 10L3.4 7.2H8.6L6 10Z"
                              fill={
                                isSorted && sortState.direction === 'desc'
                                  ? '#5227CC'
                                  : '#B0BCD2'
                              }
                            />
                          </svg>
                          {isSorted && <TinyStar size={8} color="#FFD426" />}
                        </span>
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EAEFF8] bg-white">
            {loading ? (
              Array.from({ length: loadingRows }).map((_, rIdx) => (
                <tr key={`sk-${rIdx}`} data-testid={`${testId}-skeleton-row`}>
                  {selectable && (
                    <td className="px-4 py-3.5 text-center">
                      <span className="orias-table-skeleton-bar inline-block w-4 h-4 rounded-[5px]" />
                    </td>
                  )}
                  {columns.map((col, cIdx) => (
                    <td
                      key={col.key}
                      className={`${cellPad} ${col.hideOnMobile ? 'hidden md:table-cell' : ''}`}
                    >
                      <span
                        className="orias-table-skeleton-bar block h-3.5"
                        style={{ width: `${52 + ((rIdx * 17 + cIdx * 23) % 38)}%` }}
                      />
                    </td>
                  ))}
                </tr>
              ))
            ) : paginated.items.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-6 py-12 text-center"
                >
                  <div className="max-w-sm mx-auto space-y-2.5">
                    <div className="w-12 h-12 mx-auto rounded-[15px] bg-gradient-to-br from-[#F3EEFF] via-[#EAF6FF] to-[#FFF9DB] border border-[#D6E2F6] flex items-center justify-center shadow-[0_4px_14px_-6px_rgba(82,39,204,0.28)]">
                      <TinyStar size={20} color="#5227CC" />
                    </div>
                    <p className="font-display text-sm font-bold text-[#1A1429]">
                      {emptyTitle}
                    </p>
                    <p className="text-xs text-[#545A6E] leading-relaxed">
                      {emptyDescription}
                    </p>
                    {query.trim() && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        className="mt-1 px-3 py-1.5 rounded-[10px] bg-[#EFEAFE] text-[#5227CC] font-mono text-[11px] font-bold hover:bg-[#E4DAFC] transition-colors cursor-pointer"
                      >
                        Reset Pencarian
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paginated.items.map((row, idx) => {
                const key = rowKey(row, idx);
                const isSelected = activeSelected.includes(key);

                return (
                  <tr
                    key={key}
                    data-testid={`${testId}-row-${key}`}
                    data-selected={isSelected ? 'true' : 'false'}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={`orias-table-row ${striped ? 'orias-table-row-striped' : ''} ${
                      isSelected ? 'orias-table-row-selected' : ''
                    } ${onRowClick ? 'cursor-pointer' : ''}`}
                  >
                    {selectable && (
                      <td
                        className="w-11 px-4 py-2 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <OriasCheckbox
                          checked={isSelected}
                          ariaLabel={`Pilih baris ${key}`}
                          onChange={() =>
                            updateSelection(toggleRowSelection(activeSelected, key))
                          }
                          testId={`${testId}-select-${key}`}
                        />
                      </td>
                    )}

                    {columns.map((col) => {
                      const raw = (row as Record<string, unknown>)[col.key];
                      const content = col.render
                        ? col.render(row, idx)
                        : raw !== null && raw !== undefined
                        ? String(raw)
                        : '—';

                      return (
                        <td
                          key={col.key}
                          className={`${cellPad} text-xs sm:text-[13px] text-[#1A1429] ${alignClass(
                            col.align
                          )} ${col.numeric ? 'font-mono tabular-nums' : ''} ${
                            col.hideOnMobile ? 'hidden md:table-cell' : ''
                          }`}
                        >
                          {content}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </OriasScrollArea>

      {/* Footer Rail: Count Readout + Optional Pagination */}
      {(paginated.totalPages > 1 || footerNote || paginated.totalItems > 0) && (
        <div className="px-4 sm:px-5 py-3 bg-[#FAFBFD] border-t border-[#E6ECF6] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-[#545A6E] tabular-nums">
            {footerNote ?? (
              <span>
                Menampilkan{' '}
                <strong className="text-[#1A1429]">
                  {paginated.startIndex}–{paginated.endIndex}
                </strong>{' '}
                dari <strong className="text-[#5227CC]">{paginated.totalItems}</strong> catatan
              </span>
            )}
          </div>

          {paginated.totalPages > 1 && (
            <OriasPagination
              page={paginated.safePage}
              totalPages={paginated.totalPages}
              onPageChange={setPage}
              size="sm"
            />
          )}
        </div>
      )}
    </div>
  );
}
