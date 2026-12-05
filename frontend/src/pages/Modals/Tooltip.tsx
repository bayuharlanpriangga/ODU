import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasTooltip,
  type OriasTooltipPlacement,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'tooltip-basic',
    label: 'OriasTooltip (Dasar & Arah)',
    title: 'OriasTooltip — Tooltip Dasar & Pintasan Keyboard',
    code: `import { OriasButton, OriasTooltip } from '@bayuharlanpriangga/orias-ui';

export function TooltipDemo() {
  return (
    <OriasTooltip
      title="Simpan Pengaturan"
      content="Menyimpan konfigurasi warna & tipografi aktif ke clipboard."
      shortcut="⌘S"
      placement="top" // 'top' | 'bottom' | 'left' | 'right'
    >
      <OriasButton variant="primary" iconId="spark-prism">
        Simpan Token
      </OriasButton>
    </OriasTooltip>
  );
}`,
  },
  {
    id: 'tooltip-click',
    label: 'Mode Klik',
    title: 'OriasTooltip — Mode Klik untuk Perangkat Sentuh',
    code: `import { OriasButton, OriasTooltip } from '@bayuharlanpriangga/orias-ui';

export function ClickTooltipDemo() {
  return (
    <OriasTooltip
      trigger="click"
      placement="right"
      title="Info Enkripsi"
      content="Semua token diverifikasi secara lokal di peramban Anda."
    >
      <OriasButton variant="ice" size="sm" iconId="shield">
        Klik Info
      </OriasButton>
    </OriasTooltip>
  );
}`,
  },
] as const;

export function Tooltip() {
  const [sparkles, setSparkles] = useState(true);

  const placements: readonly { id: OriasTooltipPlacement; label: string; hint: string }[] = [
    { id: 'top', label: 'Atas (Top)', hint: 'Muncul lembut dari atas tombol.' },
    { id: 'bottom', label: 'Bawah (Bottom)', hint: 'Muncul dari bawah tombol secara terarah.' },
    { id: 'left', label: 'Kiri (Left)', hint: 'Hadir dari sisi kiri tanpa menggeser tata letak.' },
    { id: 'right', label: 'Kanan (Right)', hint: 'Cocok untuk tombol aksi di navigasi samping.' },
  ];

  return (
    <div className="space-y-10" data-testid="modals-subpage-tooltip">
      {/* 01. Interactive Placement Playground */}
      <OriasPlaygroundCard
        title="01. Tooltip"
        padding="lg"
        overflowVisible
        testId="modals-tooltip-playground"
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
            Kilau Bintang: {sparkles ? 'Aktif ✦' : 'Off'}
          </button>
        }
      >
        {/* 4-Direction Interactive Showcase Stage */}
        <div className="py-12 flex flex-wrap items-center justify-center gap-6">
          {placements.map((item) => (
            <OriasTooltip
              key={item.id}
              placement={item.id}
              showSparkles={sparkles}
              title={`Posisi ${item.label}`}
              content={item.hint}
              testId={`demo-tooltip-${item.id}`}
            >
              <OriasButton variant="outline" size="md" iconId="spark-prism">
                <span>{item.label}</span>
              </OriasButton>
            </OriasTooltip>
          ))}
        </div>
      </OriasPlaygroundCard>

      {/* 02. Shortcut + Compact + Click Mode */}
      <OriasPlaygroundCard
        title="02. Pintasan Keyboard & Mode Klik"
        padding="lg"
        overflowVisible
        testId="modals-tooltip-variants-playground"
      >
        <div className="py-10 flex flex-wrap items-center justify-center gap-5">
          <OriasTooltip
            title="Cari Cepat"
            shortcut="⌘K"
            content="Buka palet perintah untuk melompat ke komponen apa pun."
            testId="demo-tooltip-tone-prism"
          >
            <OriasButton variant="primary" size="md" iconId="search">
              Hover + Shortcut
            </OriasButton>
          </OriasTooltip>

          <OriasTooltip
            content="Tooltip ringkas tanpa judul."
            testId="demo-tooltip-compact"
          >
            <OriasButton variant="ice" size="md" iconId="spark-magic">
              Tooltip Ringkas
            </OriasButton>
          </OriasTooltip>

          <OriasTooltip
            trigger="click"
            placement="bottom"
            title="Trigger Klik Aktif"
            content="Tooltip ini dibuka dengan klik dan bisa ditutup dengan klik luar atau tombol Esc."
            testId="demo-tooltip-click"
          >
            <OriasButton variant="outline" size="md" iconId="shield">
              Mode Klik
            </OriasButton>
          </OriasTooltip>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tooltip
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
