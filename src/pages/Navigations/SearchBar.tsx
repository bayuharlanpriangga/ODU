import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAstrologyIcon,
  OriasPlaygroundCard,
  OriasSearchBar,
  OriasTableBadge,
  type OriasAstrologyIconId,
  type OriasTableBadgeTone,
} from '@orias/ui';

interface DemoSearchItem {
  id: string;
  title: string;
  category: string;
  tone: OriasTableBadgeTone;
  iconId: OriasAstrologyIconId;
}

const DEMO_SEARCH_ITEMS: readonly DemoSearchItem[] = [
  { id: '1', title: 'Birth Chart Natal', category: 'Astrologi', tone: 'ice', iconId: 'sun' },
  { id: '2', title: 'Dek 78 Kartu Tarot', category: 'Metafisika', tone: 'amethyst', iconId: 'moon' },
  { id: '3', title: 'Matriks Tzolkin Nawal', category: 'Tzolk’in', tone: 'emerald', iconId: 'north-node' },
  { id: '4', title: 'Jam Celestial Chrono-Dial', category: 'Waktu', tone: 'citrine', iconId: 'saturn' },
  { id: '5', title: 'Buku Grimoire 3D', category: 'Modal', tone: 'amethyst', iconId: 'mercury' },
  { id: '6', title: 'Tabel Buku Kristal', category: 'Data', tone: 'ice', iconId: 'fortune' },
];

const SEARCH_BAR_CODE_TABS = [
  {
    id: 'basic',
    label: 'Search Bar Standar',
    title: 'ToolbarSearchExample.tsx — Pemakaian OriasSearchBar Expanding',
    code: `import { useState } from 'react';
import { OriasSearchBar } from '@bayuharlanpriangga/orias-ui';

export function HeaderSearchBar() {
  const [query, setQuery] = useState('');

  return (
    <OriasSearchBar
      value={query}
      onChange={setQuery}
      placeholder="Cari komponen atau data..."
      expandDirection="left"
    />
  );
}`,
  },
  {
    id: 'variants',
    label: 'Arah & Ukuran',
    title: 'SearchBarVariants.tsx — Expand Kanan, Ukuran Kecil & Disabled',
    code: `import { OriasSearchBar } from '@bayuharlanpriangga/orias-ui';

export function SearchBarVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* Membuka ke kanan (cocok di sisi kiri toolbar/tabel) */}
      <OriasSearchBar
        expandDirection="right"
        size="sm"
        placeholder="Filter cepat..."
      />

      {/* Ukuran standar 40px membuka ke kiri (sisi kanan navbar) */}
      <OriasSearchBar
        expandDirection="left"
        size="md"
        placeholder="Cari katalog..."
      />
    </div>
  );
}`,
  },
] as const;

export function SearchBar() {
  const [liveQuery, setLiveQuery] = useState('');
  const [rightQuery, setRightQuery] = useState('');
  const [smQuery, setSmQuery] = useState('');

  const filtered = DEMO_SEARCH_ITEMS.filter((item) => {
    const q = liveQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-10 pb-12" data-testid="navigations-subpage-search-bar">
      {/* 01. Interactive Expanding Search Bar in Live Toolbar */}
      <OriasPlaygroundCard
        eyebrow="SIGNATURE SEARCH BAR · COLLAPSED ICON → EXPANDING PRISM INPUT"
        title="01. Search Bar Mengembang Orias (OriasSearchBar)"
        description="Secara default tampil ringkas sebagai tombol ikon kaca pembesar kristal. Saat diklik, tombol mengembang halus menjadi kolom input berbingkai prisma 4 warna dan langsung fokus — tekan Escape, klik ×, atau keluar saat kosong untuk melipat kembali."
        testId="navigation-searchbar-playground"
        padding="lg"
        footer="Pola ini dipakai seragam di seluruh ekosistem Orias UI (termasuk halaman Ikonografi dan toolbar OriasTable)."
      >
        <div className="rounded-[18px] bg-white border border-[#D4DBE6] shadow-[0_12px_28px_-18px_rgba(82,39,204,0.22)] overflow-hidden">
          {/* Simulated Header Toolbar */}
          <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#FAF8FF] via-[#F4F9FF] to-[#FFFDF5] border-b border-[#E5ECF6] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[#1A1429] truncate">
                Pustaka Ekosistem Orias
              </p>
              <p className="font-mono text-[10.5px] text-[#545A6E]">
                Klik ikon kaca pembesar di kanan untuk mulai mencari
              </p>
            </div>

            <OriasSearchBar
              value={liveQuery}
              onChange={setLiveQuery}
              expandDirection="left"
              placeholder="Cari tarot, chart, waktu..."
              testId="demo-toolbar-search-bar"
              className="shrink-0"
            />
          </div>

          {/* Live Filtered Results */}
          <div className="p-4 sm:p-5">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[13px] bg-[#FAFBFD] border border-[#E2E8F4] px-3.5 py-3 flex items-center justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-[10px] bg-white border border-[#DCE4F2] inline-flex items-center justify-center shrink-0">
                        <OriasAstrologyIcon id={item.iconId} size={17} active showSpark={false} />
                      </span>
                      <p className="text-xs font-bold text-[#1A1429] truncate">{item.title}</p>
                    </div>
                    <OriasTableBadge tone={item.tone}>{item.category}</OriasTableBadge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center space-y-1">
                <p className="text-sm font-bold text-[#1A1429]">
                  Tidak ada hasil untuk &quot;{liveQuery}&quot;
                </p>
                <p className="text-xs text-[#545A6E]">
                  Coba kata kunci seperti <code>Tarot</code>, <code>Chart</code>, atau <code>Waktu</code>.
                </p>
              </div>
            )}
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Direction, Size & Disabled Variations */}
      <OriasPlaygroundCard
        eyebrow="ARAH EXPAND & UKURAN"
        title="02. Variasi Arah Mengembang & Skala"
        description="Mendukung arah mengembang ke kiri (sisi kanan navbar) maupun ke kanan (sisi kiri toolbar/tabel), ukuran standar 40px (md) dan ringkas 36px (sm), serta state nonaktif."
        testId="navigation-searchbar-variants"
        padding="lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-[15px] bg-white border border-[#D4DBE6] p-4 space-y-3">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase text-[#5227CC]">
                expandDirection=&quot;right&quot; · md
              </p>
              <p className="text-xs text-[#545A6E] mt-0.5">
                Mengembang ke kanan dari sisi kiri panel.
              </p>
            </div>
            <OriasSearchBar
              value={rightQuery}
              onChange={setRightQuery}
              expandDirection="right"
              size="md"
              expandedWidthClass="w-full"
              placeholder="Cari ke kanan..."
              testId="demo-search-right"
              className="w-full"
            />
          </div>

          <div className="rounded-[15px] bg-white border border-[#D4DBE6] p-4 space-y-3">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase text-[#0A549E]">
                size=&quot;sm&quot; (36px) · Toolbar
              </p>
              <p className="text-xs text-[#545A6E] mt-0.5">
                Ukuran ringkas untuk header tabel &amp; sub-bar.
              </p>
            </div>
            <OriasSearchBar
              value={smQuery}
              onChange={setSmQuery}
              expandDirection="right"
              size="sm"
              expandedWidthClass="w-full"
              placeholder="Filter ringkas..."
              testId="demo-search-sm"
              className="w-full"
            />
          </div>

          <div className="rounded-[15px] bg-white border border-[#D4DBE6] p-4 space-y-3">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase text-[#64748B]">
                disabled
              </p>
              <p className="text-xs text-[#545A6E] mt-0.5">
                Keadaan nonaktif tetap rapi dalam bentuk ikon.
              </p>
            </div>
            <OriasSearchBar
              disabled
              expandDirection="right"
              size="md"
              testId="demo-search-disabled"
            />
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 03. Code Specifications */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          03. Spesifikasi Kode OriasSearchBar
        </h2>
        <CodeBlock tabs={SEARCH_BAR_CODE_TABS} />
      </section>
    </div>
  );
}
