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
    title: 'OriasMagicTabsFx.tsx — 60fps Canvas Spell Wave & Starlight Vortex Recall',
    code: `/* 1. Summon: 60fps Double-Helix Prism Comet Wave + Materialisasi Kabut Kristal */
@keyframes orias-magic-tab-summon {
  0%   { opacity: 0; transform: translateX(-14px) translateY(3px) scale(0.76); filter: blur(5px); }
  64%  { opacity: 1; transform: translateX(1.5px) translateY(-1.5px) scale(1.04); filter: blur(0); }
  100% { opacity: 1; transform: translateX(0) translateY(0) scale(1); }
}

/* 2. Vanish: Kontraksi + Partikel Bintang Canvas Tersedot Balik ke Tombol Tongkat Sihir */
@keyframes orias-magic-tab-vanish {
  0%   { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
  100% { opacity: 0; transform: translateX(-24px) translateY(-4px) scale(0.56); filter: blur(5px); }
}

/* 3. Tombol Tongkat Sihir 3D Arcane Relic + Prism Shockwave Ring saat diklik */
.orias-wand-shockwave {
  animation: orias-wand-shockwave 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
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
        title="01. Tab Sihir"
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
