import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasMagicTabs, OriasPlaygroundCard, OriasTabs } from '@orias/ui';

const MAGIC_DEMO_TABS = [
  { id: 'semua', label: 'Semua' },
  { id: 'navigasi', label: 'Navigasi' },
  { id: 'aksi', label: 'Aksi' },
  { id: 'data', label: 'Data' },
  { id: 'status', label: 'Status' },
  { id: 'keamanan', label: 'Keamanan' },
  { id: 'integrasi', label: 'Integrasi' },
  { id: 'analitik', label: 'Analitik' },
  { id: 'automasi', label: 'Automasi' },
  { id: 'notifikasi', label: 'Notifikasi' },
  { id: 'laporan', label: 'Laporan' },
  { id: 'pengaturan', label: 'Pengaturan' },
  { id: 'dokumentasi', label: 'Dokumentasi' },
  { id: 'sistem', label: 'Sistem' },
] as const;

const SIHIR_CODE_TABS = [
  {
    id: 'animasi',
    label: 'Animasi Tab Sihir',
    title: 'OriasMagicTabs.css — Summon Aliran Energi & Partikel Bintang',
    code: `/* 1. Tab Tongkat Sihir — Muncul Mengikuti Aliran Energi */
@keyframes orias-magic-tab-summon {
  0%   { opacity: 0; transform: translateX(-16px) translateY(6px) scale(0.68); filter: blur(4px); }
  62%  { opacity: 1; transform: translateX(2px) translateY(-2.5px) scale(1.06); filter: blur(0); }
  100% { opacity: 1; transform: translateX(0) translateY(0) scale(1); }
}

/* 2. Menghilang Jadi 16 Partikel Bintang */
@keyframes orias-magic-stardust-poof {
  0%   { opacity: 0; transform: translate(0, 0) scale(0.25) rotate(0deg); }
  26%  { opacity: 1; transform: translate(calc(var(--dx) * 0.42), calc(var(--dy) * 0.42)) scale(1.22); }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.15) rotate(var(--rot)); }
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Tab Sihir',
    title: 'OriasMagicTabs.tsx — Pemakaian React + TypeScript',
    code: `import { useState } from 'react';
import { OriasMagicTabs } from '@bayuharlanpriangga/orias-ui';

const CATEGORIES = [
  { id: 'semua', label: 'Semua' },
  { id: 'navigasi', label: 'Navigasi' },
  { id: 'aksi', label: 'Aksi' },
  { id: 'data', label: 'Data' },
] as const;

export function ExampleMagicTabs() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]['id']>('semua');

  return (
    <OriasMagicTabs
      tabs={CATEGORIES}
      value={active}
      defaultTabId="semua"
      onChange={(next) => setActive(next)}
      ariaLabel="Filter kategori sihir"
    />
  );
}`,
  },
] as const;

export function Sihir() {
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [magicActive, setMagicActive] =
    useState<(typeof MAGIC_DEMO_TABS)[number]['id']>('semua');

  return (
    <div className="space-y-10" data-testid="tabs-subpage-sihir">
      <OriasPlaygroundCard
        title="01. Tab Tongkat Sihir (Tanpa Jalur Pembungkus + Slingshot)"
        description="Tab melayang bebas tanpa jalur pembungkus luar dengan animasi Slingshot 3-kanal. Saat kategori melebihi lebar ke kanan, tab dapat digeser secara horizontal, dan saat ditutup label kategori aktif selain Semua berpindah ke tombol tongkat sihir."
        testId="tabs-magic-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#545A6E]">Kecepatan:</span>
            <OriasTabs<'1x' | '0.5x'>
              ariaLabel="Kecepatan animasi tab sihir"
              value={speedMultiplier === 1 ? '1x' : '0.5x'}
              onChange={(next) => setSpeedMultiplier(next === '1x' ? 1 : 2)}
              size="xs"
              tabs={[
                { id: '1x', label: '1x Normal' },
                { id: '0.5x', label: '0.5x Lambat' },
              ]}
            />
          </div>
        }
        bodyClassName="min-h-[120px] flex items-center min-w-0"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>Klik tombol tongkat sihir untuk menyembunyikan/memunculkan tab dengan partikel bintang.</span>
            <span className="font-mono font-semibold text-[#5227CC]">
              Aktif: {magicActive}
            </span>
          </div>
        }
      >
        <OriasMagicTabs
          tabs={MAGIC_DEMO_TABS}
          value={magicActive}
          onChange={(next) => setMagicActive(next)}
          defaultTabId="semua"
          defaultOpen
          speedMultiplier={speedMultiplier}
          ariaLabel="Demo Tab Tongkat Sihir"
          wandAriaLabelOpen="Sembunyikan tab sihir"
          wandAriaLabelClosed="Munculkan tab sihir"
          collapsedHint="Tab tersembunyi — klik tongkat sihir untuk memunculkannya kembali."
          wandTestId="tabs-page-wand-btn"
          tabsTestId="tabs-page-magic-tabs"
          className="w-full"
        />
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tab Sihir
        </h2>
        <CodeBlock tabs={SIHIR_CODE_TABS} />
      </section>
    </div>
  );
}
