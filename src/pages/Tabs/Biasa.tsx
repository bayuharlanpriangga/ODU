import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasTabPanel,
  OriasTabs,
  type SlingshotBridge,
} from '@orias/ui';

type DemoTabId = 'ringkasan' | 'analitik' | 'tim' | 'tagihan';

const DEMO_TABS: { id: DemoTabId; label: string; summary: string; metric: string }[] = [
  {
    id: 'ringkasan',
    label: 'Ringkasan',
    summary: 'Status layanan inti dan kesiapan ruang kerja.',
    metric: '99,98% aktif',
  },
  {
    id: 'analitik',
    label: 'Analitik',
    summary: 'Performa latensi API dan distribusi trafik harian.',
    metric: 'p95 42ms · 148rb req',
  },
  {
    id: 'tim',
    label: 'Tim',
    summary: 'Kolaborator aktif, peran akses, dan undangan tertunda.',
    metric: '14 anggota · 3 peran',
  },
  {
    id: 'tagihan',
    label: 'Tagihan',
    summary: 'Paket Studio Orias dengan perpanjangan otomatis.',
    metric: 'Aktif · 12 hari lagi',
  },
];

const BIASA_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Tab Biasa',
    title: 'OriasTabs.css — Desain Kapsul & Pil Prisma Aktif',
    code: `/* Trek Kapsul Pembungkus Tab */
.orias-tab-track {
  padding: 6px;
  border-radius: 14px;
  background: rgba(234, 239, 247, 0.9);
  border: 1px solid #D4DBE6;
  box-shadow: inset 0 1px 2px rgba(82, 39, 204, 0.06);
}

/* Sorotan Tab Aktif Gradien 4 Warna Orias */
.orias-tab-active {
  border-radius: 11px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(125deg, #F6F2FF 0%, #EDF7FF 52%, #FFFBE3 100%) padding-box,
    linear-gradient(100deg, #5227CC 0%, #49A6F2 48%, #93D2FF 72%, #FFD426 100%) border-box;
  box-shadow:
    0 2.5px 0 0 rgba(147, 210, 255, 0.65),
    0 8px 18px -8px rgba(82, 39, 204, 0.25);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Slingshot',
    title: 'OriasTabs.ts — Chromatic Prism Slingshot 3-Kanal',
    code: `/* Chromatic Prism Slingshot (Merentang 3 Kanal -> Kunci Target) */
const bridge = calculateSlingshotBridge(prevBox, nextBox, speedMultiplier);
// Fase 1: Merentang jembatan optik (Ungu 0ms · Ice +24ms · Kuning +48ms)
// Fase 2: Snap cepat ke tab tujuan + kilau diagonal + bintang sudut`,
  },
  {
    id: 'komponen',
    label: 'Komponen Tab Biasa',
    title: 'OriasTabs.tsx — Pemakaian React + Tailwind',
    code: `import { useState } from 'react';
import { OriasTabs, OriasTabPanel } from '@bayuharlanpriangga/orias-ui';

export function ExampleTabs() {
  const [active, setActive] = useState<'ringkasan' | 'analitik' | 'tim'>('ringkasan');
  const [dir, setDir] = useState<1 | -1>(1);

  return (
    <div className="space-y-4">
      <OriasTabs
        ariaLabel="Navigasi ruang kerja"
        value={active}
        onChange={(next, direction) => {
          setDir(direction);
          setActive(next);
        }}
        tabs={[
          { id: 'ringkasan', label: 'Ringkasan' },
          { id: 'analitik', label: 'Analitik' },
          { id: 'tim', label: 'Tim' },
        ]}
      />
      <OriasTabPanel panelKey={active} direction={dir} className="orias-card-prism p-5">
        Konten tab aktif: {active}
      </OriasTabPanel>
    </div>
  );
}`,
  },
] as const;

export function Biasa() {
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [activeTab, setActiveTab] = useState<DemoTabId>('ringkasan');
  const [tabDir, setTabDir] = useState<1 | -1>(1);
  const [lastBridge, setLastBridge] = useState<SlingshotBridge | null>(null);

  const [sizeXsTab, setSizeXsTab] = useState<'harian' | 'mingguan' | 'bulanan'>('harian');
  const [sizeMdTab, setSizeMdTab] = useState<'profil' | 'keamanan' | 'integrasi'>('profil');

  const activeMeta = DEMO_TABS.find((t) => t.id === activeTab) ?? DEMO_TABS[0];

  return (
    <div className="space-y-10" data-testid="tabs-subpage-biasa">
      {/* 1. Chromatic Prism Slingshot Tabs + Animation Playground */}
      <OriasPlaygroundCard
        title="01. Chromatic Prism Slingshot & Transisi Panel Searah"
        description="Indikator kapsul prisma 4 warna meluncur elastis dengan bias 3 kanal (Ungu · Biru Ice · Kuning) dan bintang sitrin di sudut kanan atas."
        testId="tabs-slingshot-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#545A6E]">Kecepatan:</span>
            <OriasTabs<'1x' | '0.5x'>
              ariaLabel="Kecepatan animasi tab"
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
        bodyClassName="space-y-4"
      >
        <div className="flex flex-col items-start gap-4">
          <OriasTabs<DemoTabId>
            ariaLabel="Demo Chromatic Prism Slingshot"
            value={activeTab}
            onChange={(next, dir) => {
              setTabDir(dir);
              setActiveTab(next);
            }}
            onTelemetry={(bridge) => setLastBridge(bridge)}
            speedMultiplier={speedMultiplier}
            fullWidth
            className="max-w-xl"
            tabs={DEMO_TABS.map(({ id, label }) => ({ id, label }))}
          />

          <OriasTabPanel
            panelKey={activeTab}
            direction={tabDir}
            speedMultiplier={speedMultiplier}
            className="w-full max-w-xl rounded-[14px] bg-white border border-[#D4DBE6] p-5 flex flex-wrap items-center justify-between gap-3 shadow-[0_6px_18px_-12px_rgba(82,39,204,0.18)]"
          >
            <div>
              <p className="text-sm font-bold text-[#1A1429]">{activeMeta.label}</p>
              <p className="mt-0.5 text-xs text-[#545A6E]">{activeMeta.summary}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-[9px] bg-[#E5F4FF] border border-[#93D2FF] font-mono text-[11px] font-semibold text-[#0A549E]">
                {activeMeta.metric}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#5227CC]">
                {tabDir > 0 ? '→ Maju' : '← Mundur'}
              </span>
            </div>
          </OriasTabPanel>

          <p
            data-testid="tab-slingshot-telemetry"
            className="font-mono text-[11px] text-[#545A6E] tabular-nums"
          >
            {lastBridge
              ? `Jembatan ${lastBridge.bridgeWidth}px · Stretch ${lastBridge.stretchDurationMs}ms → Snap ${lastBridge.settleDurationMs}ms`
              : 'Klik lompat dari Ringkasan ke Tagihan untuk melihat rentangan prisma 3-kanal.'}
          </p>
        </div>
      </OriasPlaygroundCard>

      {/* 2. Size Variants & Layout Modes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OriasPlaygroundCard
          title="02. Varian Ringkas (xs) untuk Filter Cepat"
          description="Cocok untuk pengalih rentang waktu di atas grafik atau bilah alat."
          bodyClassName="flex flex-col items-start justify-center gap-3"
          testId="tabs-xs-playground"
        >
          <OriasTabs<'harian' | 'mingguan' | 'bulanan'>
            ariaLabel="Rentang waktu analitik"
            value={sizeXsTab}
            onChange={(next) => setSizeXsTab(next)}
            size="xs"
            speedMultiplier={speedMultiplier}
            tabs={[
              { id: 'harian', label: 'Harian' },
              { id: 'mingguan', label: 'Mingguan' },
              { id: 'bulanan', label: 'Bulanan' },
            ]}
          />
          <span className="font-mono text-[11px] text-[#545A6E]">
            Rentang terpilih: <strong className="text-[#5227CC]">{sizeXsTab}</strong>
          </span>
        </OriasPlaygroundCard>

        <OriasPlaygroundCard
          title="03. Varian Lebar Penuh (md · fullWidth)"
          description="Membagi kolom sama rata di dalam kartu pengaturan atau dialog modal."
          bodyClassName="flex flex-col justify-center gap-3"
          testId="tabs-full-playground"
        >
          <OriasTabs<'profil' | 'keamanan' | 'integrasi'>
            ariaLabel="Tab pengaturan penuh"
            value={sizeMdTab}
            onChange={(next) => setSizeMdTab(next)}
            size="md"
            fullWidth
            speedMultiplier={speedMultiplier}
            tabs={[
              { id: 'profil', label: 'Profil' },
              { id: 'keamanan', label: 'Keamanan' },
              { id: 'integrasi', label: 'Integrasi' },
            ]}
          />
          <span className="font-mono text-[11px] text-[#545A6E]">
            Panel aktif: <strong className="text-[#5227CC]">{sizeMdTab}</strong>
          </span>
        </OriasPlaygroundCard>
      </div>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tab Biasa
        </h2>
        <CodeBlock tabs={BIASA_CODE_TABS} />
      </section>
    </div>
  );
}
