import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasPagination, OriasPlaygroundCard, OriasTabs } from '@orias/ui';

const PAGINASI_CODE_TABS = [
  {
    id: 'paginasi',
    label: 'Komponen Paginasi',
    title: 'OriasPagination.tsx — Komponen Paginasi Kristal Mandiri',
    code: `import { useState } from 'react';
import { OriasPagination } from '@bayuharlanpriangga/orias-ui';

export function TablePagination() {
  const [page, setPage] = useState(2);

  return (
    <OriasPagination
      page={page}
      totalPages={12}
      onPageChange={setPage}
      showStatus
    />
  );
}`,
  },
  {
    id: 'style',
    label: 'Style Paginasi',
    title: 'OriasPagination.css — Tombol Halaman Aktif & Ellipsis',
    code: `/* Tombol Halaman Aktif Bergaya Kristal Prisma */
.orias-pagination-active {
  border-radius: 11px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(125deg, #F6F2FF 0%, #EDF7FF 52%, #FFFBE3 100%) padding-box,
    linear-gradient(100deg, #5227CC 0%, #49A6F2 48%, #93D2FF 72%, #FFD426 100%) border-box;
  box-shadow:
    0 2.5px 0 0 rgba(147, 210, 255, 0.7),
    0 8px 16px -8px rgba(82, 39, 204, 0.28);
}`,
  },
] as const;

export function Paginasi() {
  const [pageNumber, setPageNumber] = useState(2);
  const [totalPageMode, setTotalPageMode] = useState<'5' | '12'>('5');
  const totalPages = totalPageMode === '5' ? 5 : 12;

  return (
    <div className="space-y-10" data-testid="navigations-subpage-paginasi">
      <OriasPlaygroundCard
        title="01. Paginasi Kristal"
        description="Klik nomor halaman atau tombol panah untuk menguji transisi halaman aktif dan ellipsis otomatis pada jumlah halaman besar."
        testId="nav-pagination-playground"
        padding="lg"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<'5' | '12'>
              ariaLabel="Jumlah halaman demo paginasi"
              value={totalPageMode}
              onChange={(next) => {
                setTotalPageMode(next);
                setPageNumber((p) => Math.min(p, next === '5' ? 5 : 12));
              }}
              size="xs"
              tabs={[
                { id: '5', label: '5 Hal' },
                { id: '12', label: '12 Hal' },
              ]}
            />
            <span
              data-testid="demo-pagination-readout"
              className="font-mono text-xs text-[#545A6E] tabular-nums"
            >
              Hal {pageNumber} / {totalPages}
            </span>
          </div>
        }
        bodyClassName="flex items-center justify-center min-h-[160px]"
      >
        <OriasPagination
          page={pageNumber}
          totalPages={totalPages}
          onPageChange={setPageNumber}
          ariaLabel="Demo paginasi kristal Orias"
          testId="demo-pagination"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Paginasi
        </h2>
        <CodeBlock tabs={PAGINASI_CODE_TABS} />
      </section>
    </div>
  );
}
