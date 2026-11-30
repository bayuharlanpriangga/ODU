import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasTooltip,
  type OriasTooltipPlacement,
  type OriasTooltipTone,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'tooltip-basic',
    label: 'OriasTooltip (Dasar & Arah)',
    title: 'OriasTooltip — Petunjuk Kristal Melayang dengan Animasi Pegas & Kilau Bintang',
    code: `import { OriasButton, OriasTooltip } from '@bayuharlanpriangga/orias-ui';

export function TooltipDemo() {
  return (
    <OriasTooltip
      title="Simpan Mantra Cepat"
      content="Menyimpan konfigurasi warna & tipografi aktif ke clipboard."
      shortcut="⌘S"
      placement="top" // 'top' | 'bottom' | 'left' | 'right'
      tone="prism"    // 'prism' | 'astral' | 'citrine' | 'ice'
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
    label: 'Mode Klik & Variasi Warna',
    title: 'OriasTooltip — Mode Klik untuk Perangkat Sentuh & 4 Permukaan Kristal',
    code: `import { OriasButton, OriasTooltip } from '@bayuharlanpriangga/orias-ui';

export function ClickTooltipDemo() {
  return (
    <OriasTooltip
      trigger="click"
      tone="astral"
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
  const [tone, setTone] = useState<OriasTooltipTone>('prism');
  const [sparkles, setSparkles] = useState(true);

  const placements: readonly { id: OriasTooltipPlacement; label: string; hint: string }[] = [
    { id: 'top', label: 'Atas (Top)', hint: 'Muncul memegas lembut dari atas tombol!' },
    { id: 'bottom', label: 'Bawah (Bottom)', hint: 'Meluncur jatuh dengan paruh kristal terarah.' },
    { id: 'left', label: 'Kiri (Left)', hint: 'Hadir dari sisi kiri tanpa menggeser tata letak.' },
    { id: 'right', label: 'Kanan (Right)', hint: 'Cocok untuk tombol aksi di bilah navigasi kiri.' },
  ];

  return (
    <div className="space-y-10" data-testid="modals-subpage-tooltip">
      {/* 01. Interactive Placement & Tone Playground */}
      <OriasPlaygroundCard
        title="01. OriasTooltip (Gelembung Kristal Bintang Melayang)"
        description="Arahkan kursor atau fokuskan keyboard ke tombol di bawah. Tooltip Orias muncul dengan pegas elastis sesuai arah, tepi gradien prisma 4 warna, kilau bintang sudut animatif, serta dukungan lencana pintasan keyboard."
        testId="modals-tooltip-playground"
      >
        <div className="space-y-6">
          {/* Tone & Sparkles Controls */}
          <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-[#E9ECF2]">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                Permukaan:
              </span>
              {(['prism', 'astral', 'citrine', 'ice'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                    tone === t
                      ? 'bg-[#5227CC] text-white shadow-xs'
                      : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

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
          </div>

          {/* 4-Direction Interactive Showcase Stage */}
          <div className="rounded-[22px] border border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FBFBFF] to-[#F3F8FF] px-6 py-14 flex flex-wrap items-center justify-center gap-6">
            {placements.map((item) => (
              <OriasTooltip
                key={item.id}
                placement={item.id}
                tone={tone}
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
        </div>
      </OriasPlaygroundCard>

      {/* 02. All 4 Iconic Tones + Rich Shortcut + Click Mode */}
      <OriasPlaygroundCard
        title="02. Variasi 4 Permukaan, Pintasan Keyboard & Mode Klik"
        description="Empat gaya visual siap pakai (Prism, Astral Night, Citrine Gold, dan Frost Ice) lengkap dengan badge shortcut keyboard dan mode trigger klik yang ramah layar sentuh."
        testId="modals-tooltip-variants-playground"
      >
        <div className="rounded-[22px] border border-[#DCE6F7] bg-white/95 px-6 py-12 flex flex-wrap items-center justify-center gap-5">
          <OriasTooltip
            tone="prism"
            title="Cari Cepat"
            shortcut="⌘K"
            content="Buka palet perintah untuk melompat ke komponen apa pun."
            testId="demo-tooltip-tone-prism"
          >
            <OriasButton variant="primary" size="md" iconId="search">
              Prism + Shortcut
            </OriasButton>
          </OriasTooltip>

          <OriasTooltip
            tone="astral"
            title="Mode Astral"
            shortcut="Alt+D"
            content="Kontras tinggi bernuansa langit malam dengan bintang emas Citrine."
            testId="demo-tooltip-tone-astral"
          >
            <OriasButton variant="ice" size="md" iconId="spark-magic">
              Astral Night
            </OriasButton>
          </OriasTooltip>

          <OriasTooltip
            tone="citrine"
            title="Tips Playful"
            content="Tekan & tahan untuk efek energi ekstra pada tombol kristal!"
            testId="demo-tooltip-tone-citrine"
          >
            <OriasButton variant="citrine" size="md" iconId="wand">
              Citrine Gold
            </OriasButton>
          </OriasTooltip>

          <OriasTooltip
            tone="ice"
            trigger="click"
            placement="bottom"
            title="Trigger Klik Aktif"
            content="Tooltip ini dibuka dengan klik dan bisa ditutup dengan klik luar atau tombol Esc."
            testId="demo-tooltip-click"
          >
            <OriasButton variant="outline" size="md" iconId="shield">
              Klik Saya (Ice)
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
