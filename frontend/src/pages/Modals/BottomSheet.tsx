import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBottomSheet,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasBottomSheetHeight,
} from '@orias/ui';

const SHEET_CODE_TABS = [
  {
    id: 'sheet',
    label: 'OriasBottomSheet',
    title: 'OriasBottomSheet.tsx — Bottom Sheet Mobile Drag-to-Dismiss',
    code: `import { useState } from 'react';
import { OriasBottomSheet, OriasButton } from '@bayuharlanpriangga/orias-ui';

export function MobileFilterSheet() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OriasButton variant="primary" onClick={() => setOpen(true)}>
        <span>Buka Filter</span>
      </OriasButton>

      <OriasBottomSheet
        open={open}
        onClose={() => setOpen(false)}
        iconId="spark-prism"
        title="Saring Koleksi Artefak"
        height="auto"
        snapDetents
        footer={
          <div className="flex justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              <span>Reset</span>
            </OriasButton>
            <OriasButton variant="primary" size="sm" onClick={() => setOpen(false)}>
              <span>Terapkan</span>
            </OriasButton>
          </div>
        }
      >
        {/* Konten filter / keranjang / menu berbagi */}
      </OriasBottomSheet>
    </>
  );
}`,
  },
] as const;

export function BottomSheet() {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState<OriasBottomSheetHeight>('auto');
  const [selectedSort, setSelectedSort] = useState('populer');

  return (
    <div className="space-y-10" data-testid="modals-subpage-bottom-sheet">
      <OriasPlaygroundCard
        title="01. Bottom Sheet"
        padding="lg"
        testId="modals-bottom-sheet-playground"
        headerAction={
          <OriasTabs<OriasBottomSheetHeight>
            ariaLabel="Tinggi Bottom Sheet"
            value={height}
            onChange={setHeight}
            size="xs"
            tabs={[
              { id: 'auto', label: 'Auto' },
              { id: 'half', label: '56vh' },
              { id: 'tall', label: '80vh' },
              { id: 'full', label: '92vh' },
            ]}
          />
        }
      >
        <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-4 py-4 text-center">
          <OriasButton
            variant="primary"
            size="md"
            iconId="spark-prism"
            onClick={() => setOpen(true)}
          >
            <span>Buka Bottom Sheet</span>
          </OriasButton>
        </div>
      </OriasPlaygroundCard>

      <OriasBottomSheet
        open={open}
        onClose={() => setOpen(false)}
        height={height}
        iconId="spark-prism"
        title="Saring & Urutkan Katalog"
        subtitle="Pilih urutan koleksi untuk langsung diterapkan."
        footer={
          <div className="flex items-center justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              <span>Batal</span>
            </OriasButton>
            <OriasButton variant="primary" size="sm" onClick={() => setOpen(false)}>
              <span>Terapkan</span>
            </OriasButton>
          </div>
        }
      >
        <div className="space-y-2.5">
          {[
            { id: 'populer', title: 'Paling Populer', desc: 'Diurutkan dari koleksi favorit komunitas' },
            { id: 'terbaru', title: 'Rilis Terbaru', desc: 'Tampilkan komponen & aset yang baru tiba' },
            { id: 'hemat', title: 'Harga Terendah', desc: 'Urutkan dari koin paling terjangkau' },
          ].map((opt) => {
            const active = selectedSort === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedSort(opt.id)}
                className={`w-full rounded-[16px] p-3.5 text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  active
                    ? 'orias-dropdown-item-selected'
                    : 'border border-[#E5E0F8] bg-white/85 hover:border-[#C5B8F6] hover:bg-[#FAF8FF]'
                }`}
              >
                <div>
                  <p className="font-display text-sm font-bold text-[#1A1429]">
                    {opt.title}
                  </p>
                  <p className="text-xs text-[#585F76] mt-0.5">{opt.desc}</p>
                </div>
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-full inline-flex items-center justify-center transition-all shrink-0 ${
                    active
                      ? 'bg-gradient-to-br from-[#6A3EE6] via-[#49A6F2] to-[#FFD426] text-white shadow-[0_2px_6px_rgba(82,39,204,0.3)]'
                      : 'border border-[#D5CEF0] bg-white'
                  }`}
                >
                  {active && (
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.3L6.6 11.4L12.7 4.8"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </OriasBottomSheet>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Bottom Sheet
        </h2>
        <CodeBlock tabs={[...SHEET_CODE_TABS]} />
      </section>
    </div>
  );
}
