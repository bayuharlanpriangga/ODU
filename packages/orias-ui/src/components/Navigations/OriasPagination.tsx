import { OriasButton } from '../Buttons/OriasButton';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';
import {
  buildPaginationItems,
  clampPaginationPage,
} from '../../lib/utils/Navigations/pagination';

export interface OriasPaginationProps {
  /** Active 1-based page number */
  page: number;
  /** Total number of available pages */
  totalPages: number;
  /** Fired whenever the user selects another page */
  onPageChange: (nextPage: number) => void;
  /** Number of sibling pages displayed on each side of the active page */
  siblingCount?: number;
  /** Number of boundary pages pinned at the start and end */
  boundaryCount?: number;
  /** Compact ('sm', default) or standard ('md') crystal key size */
  size?: 'sm' | 'md' | 'auto';
  /** Optional inline "Hal X / Y" tabular status readout */
  showStatus?: boolean;
  /** Accessible navigation landmark label */
  ariaLabel?: string;
  /** Optional extra classes for the outer <nav> container */
  className?: string;
  /** Test identifier prefix */
  testId?: string;
}

export function OriasPagination({
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  boundaryCount = 1,
  size: rawSize,
  showStatus = false,
  ariaLabel = 'Navigasi paginasi',
  className = '',
  testId = 'orias-pagination',
}: OriasPaginationProps) {
  const globalSize = useOriasSize(rawSize as OriasGlobalSize | undefined);
  const size = globalSize === 'sm' ? 'sm' : 'md';
  const safeTotal = Math.max(1, Math.floor(totalPages));
  const current = clampPaginationPage(page, safeTotal);
  const items = buildPaginationItems(current, safeTotal, siblingCount, boundaryCount);

  const keySizeClass = size === 'sm' ? '!w-8 !h-8 text-[11px]' : '!w-9 !h-9 text-xs';

  const handleSelect = (next: number) => {
    const clamped = clampPaginationPage(next, safeTotal);
    if (clamped !== current) {
      onPageChange(clamped);
    }
  };

  return (
    <nav
      aria-label={ariaLabel}
      data-testid={testId}
      data-page={current}
      data-total-pages={safeTotal}
      className={`inline-flex flex-wrap items-center justify-center gap-2 ${className}`}
    >
      <div className="inline-flex flex-wrap items-center justify-center gap-1.5">
        <OriasButton
          variant="outline"
          size="icon"
          iconId="chevron-left"
          iconVariant="mono"
          disabled={current <= 1}
          onClick={() => handleSelect(current - 1)}
          aria-label="Halaman sebelumnya"
          data-testid={`${testId}-prev`}
          className={keySizeClass}
        />

        {items.map((item) => {
          if (item.type === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${item.id}`}
                aria-hidden="true"
                data-testid={`${testId}-ellipsis-${item.id}`}
                className={`${
                  size === 'sm' ? 'w-7 h-8' : 'w-8 h-9'
                } inline-flex items-center justify-center font-mono text-xs font-semibold text-[#646B82] select-none`}
              >
                …
              </span>
            );
          }

          const isActive = item.page === current;
          return (
            <OriasButton
              key={item.page}
              variant={isActive ? 'primary' : 'outline'}
              size="icon"
              onClick={() => handleSelect(item.page)}
              aria-label={`Halaman ${item.page}`}
              aria-current={isActive ? 'page' : undefined}
              data-testid={`${testId}-page-${item.page}`}
              className={`${keySizeClass} font-mono tabular-nums`}
            >
              {item.page}
            </OriasButton>
          );
        })}

        <OriasButton
          variant="outline"
          size="icon"
          iconId="chevron-right"
          iconVariant="mono"
          disabled={current >= safeTotal}
          onClick={() => handleSelect(current + 1)}
          aria-label="Halaman berikutnya"
          data-testid={`${testId}-next`}
          className={keySizeClass}
        />
      </div>

      {showStatus && (
        <span
          data-testid={`${testId}-status`}
          className="px-2.5 py-1 rounded-[9px] bg-white/90 border border-[#D4DBE6] font-mono text-[11px] font-semibold text-[#545A6E] tabular-nums"
        >
          Hal {current} / {safeTotal}
        </span>
      )}
    </nav>
  );
}
