import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasTabPanel,
  OriasTabs,
  type OriasTabsTrackStyle,
  type SlingshotBridge,
} from '@orias/ui';

type DemoTabId = 'ringkasan' | 'analitik' | 'tim' | 'tagihan';

const DEMO_TABS: {
  id: DemoTabId;
  label: string;
  iconId: string;
  badge?: number;
  summary: string;
  metric: string;
}[] = [
  {
    id: 'ringkasan',
    label: 'Ringkasan',
    iconId: 'spark-prism',
    summary: 'Status layanan inti dan kesiapan ruang kerja.',
    metric: '99,98% aktif',
  },
  {
    id: 'analitik',
    label: 'Analitik',
    iconId: 'globe',
    summary: 'Performa latensi API dan distribusi trafik harian.',
    metric: 'p95 42ms · 148rb req',
  },
  {
    id: 'tim',
    label: 'Tim',
    iconId: 'shield',
    badge: 14,
    summary: 'Kolaborator aktif, peran akses, dan undangan tertunda.',
    metric: '14 anggota · 3 peran',
  },
  {
    id: 'tagihan',
    label: 'Tagihan',
    iconId: 'crown',
    summary: 'Paket Studio Orias dengan perpanjangan otomatis.',
    metric: 'Aktif · 12 hari lagi',
  },
];

const BIASA_CODE_TABS = [
  {
    id: 'style',
    label: 'Style & Hover',
    title: 'OriasTabs.css — Jalur Prisma Sihir & Hover Global',
    code: `/* Jalur Pembungkus Tab Bergaya Garis Luar Prisma Sihir (track="enchanted") */
.orias-tabs-track-enchanted {
  position: relative;
  border-radius: 15px;
  background: transparent;
}

.orias-tabs-track-enchanted::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5px;
  background: linear-gradient(105deg, rgba(82, 39, 204, 0.56) 0%, rgba(73, 166, 242, 0.72) 48%, rgba(147, 210, 255, 0.8) 74%, rgba(255, 212, 38, 0.86) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

/* Tanpa Jalur Pembungkus (track="none") */
.orias-tabs-track-none {
  background: transparent;
  border: 0;
  box-shadow: none;
}

/* Efek Hover Playful Global (bisa dipasang di kartu/tombol mana pun) */
.orias-hover-enchant:hover {
  transform: translateY(-2px);
  border-color: rgba(73, 166, 242, 0.62);
  box-shadow: 0 3px 0 0 rgba(147, 210, 255, 0.62), 0 12px 24px -10px rgba(82, 39, 204, 0.28);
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
    title: 'OriasTabs.tsx — Jalur Magis & Tanpa Jalur',
    code: `import { useState } from 'react';
import { OriasTabs, OriasTabPanel } from '@bayuharlanpriangga/orias-ui';

export function ExampleTabs() {
  const [active, setActive] = useState<'ringkasan' | 'analitik' | 'tim'>('ringkasan');
  const [dir, setDir] = useState<1 | -1>(1);

  return (
    <div className="space-y-4">
      {/* Default: track="enchanted" | Tanpa bungkus: track="none" */}
      <OriasTabs
        ariaLabel="Navigasi ruang kerja"
        track="enchanted"
        value={active}
        onChange={(next, direction) => {
          setDir(direction);
          setActive(next);
        }}
        tabs={[
          { id: 'ringkasan', label: 'Ringkasan', iconId: 'spark-prism' },
          { id: 'analitik', label: 'Analitik', iconId: 'globe' },
          { id: 'tim', label: 'Tim', iconId: 'shield', badge: 14 },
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
  const [trackStyle, setTrackStyle] = useState<OriasTabsTrackStyle>('enchanted');
  const [activeTab, setActiveTab] = useState<DemoTabId>('ringkasan');
  const [tabDir, setTabDir] = useState<1 | -1>(1);
  const [lastBridge, setLastBridge] = useState<SlingshotBridge | null>(null);

  const [sizeXsTab, setSizeXsTab] = useState<'harian' | 'mingguan' | 'bulanan'>('harian');
  const [sizeMdTab, setSizeMdTab] = useState<'profil' | 'keamanan' | 'integrasi'>('profil');
  const [tracklessTab, setTracklessTab] = useState<'mantra' | 'ramuan' | 'artefak' | 'grimoire'>('mantra');

  const activeMeta = DEMO_TABS.find((t) => t.id === activeTab) ?? DEMO_TABS[0];

  return (
    <div className="space-y-10" data-testid="tabs-subpage-biasa">
      {/* 1. Chromatic Prism Slingshot Tabs + Animation Playground */}
      <OriasPlaygroundCard
        title="01. Tab Biasa"
        testId="tabs-slingshot-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-[#545A6E]">Jalur:</span>
              <OriasTabs<OriasTabsTrackStyle>
                ariaLabel="Gaya jalur tab"
                value={trackStyle}
                onChange={(next) => setTrackStyle(next)}
                size="xs"
                tabs={[
                  { id: 'enchanted', label: 'Magis' },
                  { id: 'none', label: 'Tanpa Jalur' },
                ]}
              />
            </div>
            <div className="flex items-center gap-1.5">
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
          </div>
        }
        bodyClassName="space-y-4"
      >
        <div className="flex flex-col items-start gap-4">
          <OriasTabs<DemoTabId>
            ariaLabel="Demo Chromatic Prism Slingshot"
            value={activeTab}
            track={trackStyle}
            onChange={(next, dir) => {
              setTabDir(dir);
              setActiveTab(next);
            }}
            onTelemetry={(bridge) => setLastBridge(bridge)}
            speedMultiplier={speedMultiplier}
            fullWidth
            className="max-w-xl"
            tabs={DEMO_TABS.map(({ id, label, iconId, badge }) => ({ id, label, iconId, badge }))}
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
          title="02. Tab Ringkas"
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
          title="03. Tab Lebar Penuh"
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

      {/* 3. Trackless Floating Standard Tabs */}
      <OriasPlaygroundCard
        title="04. Tab Tanpa Jalur"
        bodyClassName="flex flex-col items-start justify-center gap-3"
        testId="tabs-trackless-playground"
      >
        <OriasTabs<'mantra' | 'ramuan' | 'artefak' | 'grimoire'>
          ariaLabel="Tab tanpa jalur pembungkus"
          value={tracklessTab}
          track="none"
          onChange={(next) => setTracklessTab(next)}
          speedMultiplier={speedMultiplier}
          tabs={[
            { id: 'mantra', label: 'Mantra' },
            { id: 'ramuan', label: 'Ramuan' },
            { id: 'artefak', label: 'Artefak' },
            { id: 'grimoire', label: 'Grimoire' },
          ]}
        />
        <span className="font-mono text-[11px] text-[#545A6E]">
          Melayang bebas tanpa garis pembungkus · Tab aktif:{' '}
          <strong className="text-[#5227CC]">{tracklessTab}</strong>
        </span>
      </OriasPlaygroundCard>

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
