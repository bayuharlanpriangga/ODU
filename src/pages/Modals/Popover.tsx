import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasPopover,
  type OriasPopoverPlacement,
} from '@orias/ui';

const PLACEMENT_OPTIONS: readonly { id: OriasPopoverPlacement; label: string }[] = [
  { id: 'top', label: 'Atas' },
  { id: 'bottom', label: 'Bawah' },
  { id: 'left', label: 'Kiri' },
  { id: 'right', label: 'Kanan' },
];

const POPOVER_CODE_TABS = [
  {
    id: 'basic',
    label: 'Popover Interaktif',
    title: 'OriasPopover.tsx — Kartu Melayang Interaktif',
    code: `import { OriasButton, OriasPopover } from '@bayuharlanpriangga/orias-ui';

<OriasPopover
  tone="prism"
  placement="bottom"
  title="Fungsi Kognitif"
  trigger={<OriasButton variant="ice">Buka Detail Istilah</OriasButton>}
  content={
    <p>
      Delapan pola pemrosesan mental Jungian yang memetakan cara individu
      menyerap informasi dan mengambil keputusan.
    </p>
  }
  footer={
    <OriasButton size="sm" variant="primary">
      Pelajari Bab Lengkap
    </OriasButton>
  }
/>`,
  },
  {
    id: 'inline',
    label: 'Inline di Teks',
    title: 'OriasPopover.tsx — Inline di Dalam Paragraf Artikel',
    code: `<p>
  Konsep{' '}
  <OriasPopover
    inline
    placement="top"
    tone="prism"
    title="Tipologi"
    trigger={<span className="orias-article-term font-semibold text-[#5227CC]">Tipologi</span>}
    content="Pengelompokan struktur pola mental yang berulang."
  />{' '}
  dipakai sebagai peta refleksi tim.
</p>`,
  },
] as const;

export function Popover() {
  const [placement, setPlacement] = useState<OriasPopoverPlacement>('bottom');
  const [sparkles, setSparkles] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  return (
    <div className="space-y-10" data-testid="modals-subpage-popover">
      {/* 01. Interactive Placement Playground */}
      <OriasPlaygroundCard
        title="01. Popover"
        padding="lg"
        overflowVisible
        testId="modals-popover-playground"
        headerAction={
          <button
            type="button"
            onClick={() => setSparkles((s) => !s)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              sparkles
                ? 'bg-[#FFD426] text-[#1A1429] shadow-xs'
                : 'bg-[#F4F6FB] text-[#545A6E]'
            }`}
          >
            Kilau Bintang: {sparkles ? 'Aktif' : 'Off'}
          </button>
        }
        toolbar={
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E] mr-1">
              Posisi:
            </span>
            {PLACEMENT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPlacement(opt.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  placement === opt.id
                    ? 'bg-[#5227CC] text-white shadow-xs'
                    : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="min-h-[270px] flex items-center justify-center py-10">
          <OriasPopover
            placement={placement}
            showSparkles={sparkles}
            title="Resonansi Kristal Orias"
            defaultOpen
            trigger={
              <OriasButton variant="primary" iconId="spark-prism">
                Klik Pemicu Popover
              </OriasButton>
            }
            content={
              <div className="space-y-2">
                <p>
                  Kartu melayang interaktif dibuka lewat klik — mendukung teks panjang, tombol aksi
                  di footer, tombol tutup, serta penutupan otomatis lewat Esc atau klik luar.
                </p>
                {savedNotice && (
                  <p className="text-xs font-bold text-[#5227CC]">
                    Istilah tersimpan ke catatan belajar.
                  </p>
                )}
              </div>
            }
            footer={
              <>
                <span className="font-mono text-[10px] opacity-75">Bab 01 · Orias</span>
                <OriasButton
                  size="sm"
                  variant={savedNotice ? 'citrine' : 'ice'}
                  onClick={() => setSavedNotice((v) => !v)}
                >
                  {savedNotice ? 'Tersimpan' : 'Simpan Catatan'}
                </OriasButton>
              </>
            }
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Popover
        </h2>
        <CodeBlock tabs={POPOVER_CODE_TABS} />
      </section>
    </div>
  );
}
