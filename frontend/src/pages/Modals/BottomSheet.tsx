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
        eyebrow="Filter Cepat"
        title="Saring Koleksi Artefak"
        subtitle="Tarik pegangan tongkat di atas ke bawah untuk menutup."
        height="auto"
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
          <p className="text-xs sm:text-sm text-[#545A6E]">
            Dirancang khusus untuk kenyamanan ibu jari di mobile maupun desktop — tarik pegangan
            <span className="font-bold text-[#5227CC]"> ✦ ━━━ ✦ </span>
            ke bawah untuk menutup dengan fisika elastis.
          </p>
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
        eyebrow="Mantra Cepat Mobile"
        title="Saring & Urutkan Katalog"
        subtitle="Tarik pegangan atas ke bawah atau klik backdrop untuk menutup."
        footer={
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] font-bold text-[#5227CC]">
              ✦ Urutan: {selectedSort}
            </span>
            <div className="flex items-center gap-2">
              <OriasButton variant="outline" size="sm" onClick={() => setOpen(false)}>
                <span>Batal</span>
              </OriasButton>
              <OriasButton variant="primary" size="sm" onClick={() => setOpen(false)}>
                <span>Terapkan</span>
              </OriasButton>
            </div>
          </div>
        }
      >
        <div className="space-y-3">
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
                className={`w-full rounded-[16px] p-3.5 text-left border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  active
                    ? 'border-[#5227CC] bg-gradient-to-r from-[#F5F0FF] via-[#EFF7FF] to-[#FFFDF2] shadow-[0_3px_0_rgba(82,39,204,0.2)]'
                    : 'border-[#E2E8F5] bg-white hover:border-[#93D2FF]'
                }`}
              >
                <div>
                  <p className="font-display text-sm font-extrabold text-[#1A1429]">
                    {opt.title}
                  </p>
                  <p className="text-xs text-[#6F7894] mt-0.5">{opt.desc}</p>
                </div>
                <span
                  className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-xs font-bold ${
                    active
                      ? 'bg-[#5227CC] text-[#FFD426]'
                      : 'border border-[#CBD5E1] text-transparent'
                  }`}
                >
                  ✦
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
