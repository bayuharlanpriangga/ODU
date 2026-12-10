import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasCard,
  OriasPlaygroundCard,
  OriasStatCard,
  OriasTabPanel,
  OriasTabs,
  useIconBursts,
} from '@orias/ui';

const KPI_TIMEFRAMES = {
  '7h': { mrr: 'Rp 48,2 jt', growth: '+12,4%', activeUsers: '1.842', progress: '64%' },
  '30h': { mrr: 'Rp 194,6 jt', growth: '+26,8%', activeUsers: '6.410', progress: '82%' },
  '1t': { mrr: 'Rp 2,14 M', growth: '+74,5%', activeUsers: '42.900', progress: '94%' },
} as const;

const PLANS = [
  {
    id: 'starter',
    audience: 'Untuk tim tahap awal',
    name: 'Perak Dasar',
    price: 'Rp 290 rb',
    period: '/bulan',
    limits: ['5 anggota ruang kerja', '50.000 permintaan API / bulan', 'Retensi log 30 hari'],
  },
  {
    id: 'scale',
    audience: 'Untuk operasional bertumbuh',
    name: 'Ametis Skala',
    price: 'Rp 890 rb',
    period: '/bulan',
    featured: true,
    limits: ['25 anggota ruang kerja', '500.000 permintaan API / bulan', 'Retensi log 1 tahun & SSO'],
  },
];

const KPI_CARD_CODE_TABS = [
  {
    id: 'style',
    label: 'Style Kartu',
    title: 'OriasCard.css — Permukaan Kartu Prisma Melayang',
    code: `/* Permukaan Kristal Putih Perak dengan Tepi Gradien Orias */
.orias-card-prism {
  border-radius: 16px;
  border: 1.5px solid transparent;
  background:
    linear-gradient(160deg, #FFFFFF 0%, #FAFBFD 65%, #FFFDF5 100%) padding-box,
    linear-gradient(135deg, rgba(82,39,204,0.28), rgba(73,166,242,0.42), rgba(255,212,38,0.52)) border-box;
  box-shadow:
    0 3px 0 0 rgba(212, 219, 230, 0.72),
    0 14px 28px -18px rgba(82, 39, 204, 0.22);
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Kartu',
    title: 'OriasCard.css — Hover Melayang & Kilau Sudut',
    code: `/* Kartu Terangkat Halus saat Hover + Bintang Sudut Menyala */
.orias-card-prism-interactive {
  transition:
    transform 240ms cubic-bezier(0.34, 1.4, 0.64, 1),
    box-shadow 240ms ease;
}

.orias-card-prism-interactive:hover {
  transform: translateY(-4px);
  box-shadow:
    0 6px 0 0 rgba(147, 210, 255, 0.75),
    0 22px 36px -16px rgba(82, 39, 204, 0.3);
}`,
  },
  {
    id: 'komponen',
    label: 'Komponen Kartu',
    title: 'OriasCard.tsx — Pemakaian React + Tailwind',
    code: `import { OriasCard } from '@bayuharlanpriangga/orias-ui';

<OriasCard className="p-6">
  <p className="text-xs font-medium text-[#545A6E]">Pendapatan Berulang · 30 Hari</p>
  <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#1A1429]">
    Rp 194,6 jt
  </p>
  <div className="mt-4 h-2 w-full rounded-full bg-[#E5F4FF] overflow-hidden">
    <div
      className="h-full w-4/5 rounded-full"
      style={{ background: 'var(--orias-scrollbar-gradient-x)' }}
    />
  </div>
</OriasCard>`,
  },
  {
    id: 'stat-card',
    label: 'OriasStatCard',
    title: 'OriasStatCard.tsx — Kartu Metrik Siap Pakai + Sparkline & Tren',
    code: `import { OriasStatCard } from '@bayuharlanpriangga/orias-ui';

<OriasStatCard
  label="Pendapatan Berulang"
  value="Rp 194,6 jt"
  tone="prism"
  iconId="spark-prism"
  trend={{ value: '+26,8%', direction: 'up', label: 'vs bulan lalu' }}
  sparkline={[112, 128, 121, 146, 162, 178, 194]}
  progress={82}
/>`,
  },
  {
    id: 'ruang-uji',
    label: 'Kartu Ruang Uji',
    title: 'OriasPlaygroundCard.tsx — Wadah Ruang Uji Bergaris Grid Orias',
    code: `import { OriasPlaygroundCard } from '@bayuharlanpriangga/orias-ui';

<OriasPlaygroundCard
  title="Ruang Uji Komponen"
  description="Bingkai kristal stabil dengan panggung grid arsitektural khas Orias UI."
  stageTone="silver"
>
  {/* Komponen yang sedang diuji */}
</OriasPlaygroundCard>`,
  },
] as const;

export function Kpi() {
  const [timeframe, setTimeframe] = useState<'7h' | '30h' | '1t'>('30h');
  const [kpiDir, setKpiDir] = useState<1 | -1>(1);
  const [selectedPlan, setSelectedPlan] = useState<string>('scale');
  const [webhookCount, setWebhookCount] = useState<number>(12);
  const { bursts, triggerBurst } = useIconBursts();

  const kpi = KPI_TIMEFRAMES[timeframe];

  return (
    <div className="space-y-10" data-testid="cards-subpage-kpi">
      <OriasPlaygroundCard
        title="01. Kartu KPI"
        padding="lg"
        testId="cards-kpi-playground"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive KPI Metric Card */}
          <OriasCard
            data-testid="kpi-prism-card"
            className="lg:col-span-7 p-6 text-[#1A1429] flex flex-col justify-between"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 sm:pr-6 border-b border-[#E9ECF2]">
              <div>
                <p className="text-xs font-medium text-[#545A6E]">Kartu Metrik KPI</p>
                <h2 className="font-display text-lg font-bold text-[#1A1429]">
                  Ringkasan Operasional
                </h2>
              </div>

              <OriasTabs
                ariaLabel="Rentang waktu metrik KPI"
                value={timeframe}
                onChange={(next, dir) => {
                  setKpiDir(dir);
                  setTimeframe(next);
                }}
                size="xs"
                tabs={[
                  { id: '7h', label: '7 Hari' },
                  { id: '30h', label: '30 Hari' },
                  { id: '1t', label: '1 Tahun' },
                ]}
              />
            </div>

            <OriasTabPanel panelKey={timeframe} direction={kpiDir}>
              <div className="my-5 grid grid-cols-3 divide-x divide-[#E9ECF2]">
                <div className="pr-3">
                  <span className="text-xs text-[#545A6E]">Pendapatan</span>
                  <p className="mt-1 font-display text-xl sm:text-2xl font-bold tabular-nums text-[#1A1429]">
                    {kpi.mrr}
                  </p>
                </div>
                <div className="px-3">
                  <span className="text-xs text-[#545A6E]">Pertumbuhan</span>
                  <p className="mt-1 font-display text-xl sm:text-2xl font-bold tabular-nums text-[#5227CC]">
                    {kpi.growth}
                  </p>
                </div>
                <div className="pl-3">
                  <span className="text-xs text-[#545A6E]">Pengguna Aktif</span>
                  <p className="mt-1 font-display text-xl sm:text-2xl font-bold tabular-nums text-[#0A549E]">
                    {kpi.activeUsers}
                  </p>
                </div>
              </div>
            </OriasTabPanel>

            <div>
              <div className="flex justify-between text-xs text-[#545A6E] mb-1.5">
                <span>Pencapaian Target Kuartal</span>
                <span className="font-mono font-semibold tabular-nums text-[#5227CC]">
                  {kpi.progress}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#E5F4FF] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: kpi.progress,
                    background: 'var(--orias-scrollbar-gradient-x)',
                  }}
                />
              </div>
            </div>
          </OriasCard>

          {/* Compact Actionable Module Card */}
          <OriasCard className="lg:col-span-5 p-6 text-[#1A1429] flex flex-col justify-between">
            <div className="pr-5">
              <p className="text-xs font-medium text-[#545A6E]">
                Kartu Modul · Integrasi Webhook
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#1A1429]">
                Pemicu Peristiwa Real-Time
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#545A6E]">
                Kirim muatan JSON terenkripsi secara otomatis ke layanan eksternal setiap kali
                perubahan data terjadi di ruang kerja.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E9ECF2] flex items-center justify-between gap-3 text-xs">
              <span className="font-mono text-[#0A549E] font-semibold tabular-nums">
                {webhookCount} Titik Akhir Aktif
              </span>
              <OriasButton
                variant="ice"
                size="sm"
                iconId="arrow-chamfer"
                onClick={() => setWebhookCount((c) => (c >= 16 ? 12 : c + 1))}
              >
                <span>Kelola</span>
              </OriasButton>
            </div>
          </OriasCard>
        </div>

        {/* Selectable Plan Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLANS.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            return (
              <OriasCard
                key={plan.id}
                as="button"
                selected={isSelected}
                onClick={() => {
                  triggerBurst(`plan-${plan.id}`);
                  setSelectedPlan(plan.id);
                }}
                className="p-6"
              >
                <div className="flex items-start justify-between gap-4 pr-6">
                  <div>
                    <p className="text-xs font-medium text-[#545A6E]">{plan.audience}</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#1A1429]">
                      {plan.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-2xl font-bold tabular-nums text-[#5227CC]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#545A6E] block">{plan.period}</span>
                  </div>
                </div>

                <ul className="mt-5 pt-4 border-t border-[#E9ECF2] space-y-2">
                  {plan.limits.map((lim, idx) => (
                    <li key={lim} className="flex items-center gap-2 text-xs text-[#1A1429]">
                      <OriasAnimatedIcon
                        iconId="check-bezel"
                        size={14}
                        variant={isSelected ? 'duotone-purple' : 'duotone-ice'}
                        burstKey={idx === 0 ? bursts[`plan-${plan.id}`] ?? 0 : 0}
                        compact
                      />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs font-semibold text-[#5227CC]">
                  {isSelected ? '✦ Paket terpilih saat ini' : 'Klik untuk memilih paket ini'}
                </p>
              </OriasCard>
            );
          })}
        </div>
      </OriasPlaygroundCard>

      {/* 02. Ready-to-Use OriasStatCard Grid */}
      <OriasPlaygroundCard
        title="02. Stat Card"
        padding="lg"
        testId="cards-stat-card-playground"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <OriasStatCard
            label="Pendapatan"
            value={kpi.mrr}
            tone="prism"
            iconId="spark-prism"
            trend={{ value: kpi.growth, direction: 'up', label: 'vs periode lalu' }}
            sparkline={[42, 48, 45, 58, 66, 74, 86]}
            progress={82}
          />
          <OriasStatCard
            label="Pengguna Aktif"
            value={kpi.activeUsers}
            tone="ice"
            iconId="globe"
            trend={{ value: '+14,2%', direction: 'up', label: 'retensi harian' }}
            sparkline={[18, 22, 24, 21, 29, 34, 39]}
          />
          <OriasStatCard
            label="Tingkat Konversi"
            value="4,86%"
            tone="citrine"
            iconId="wand"
            trend={{ value: '+0,6%', direction: 'up', label: 'checkout lancar' }}
            sparkline={[3.8, 4.1, 4.0, 4.3, 4.6, 4.7, 4.86]}
            progress={68}
          />
          <OriasStatCard
            label="Rasio Pembatalan"
            value="1,24%"
            tone="rose"
            iconId="shield"
            trend={{ value: '-0,4%', direction: 'down', label: 'lebih rendah' }}
            sparkline={[2.1, 1.9, 1.8, 1.6, 1.5, 1.35, 1.24]}
          />
        </div>
      </OriasPlaygroundCard>

      {/* Code Reference for KPI & Prism Cards */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Kartu KPI
        </h2>
        <CodeBlock tabs={KPI_CARD_CODE_TABS} />
      </section>
    </div>
  );
}
