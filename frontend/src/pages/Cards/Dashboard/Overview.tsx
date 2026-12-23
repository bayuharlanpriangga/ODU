import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasBadge,
  OriasButton,
  OriasOverviewCard,
  OriasPlaygroundCard,
  type OriasOverviewPeriod,
} from '@orias/ui';

const SAAS_PERIODS: readonly OriasOverviewPeriod[] = [
  {
    id: '7h',
    label: '7 Hari',
    progress: 64,
    progressLabel: 'Pencapaian Target Mingguan',
    metrics: [
      { id: 'mrr', label: 'Pendapatan', value: 'Rp 48,2 jt', delta: '+12,4%', deltaDirection: 'up' },
      { id: 'growth', label: 'Pertumbuhan', value: '+12,4%', tone: 'prism', caption: 'vs pekan lalu' },
      { id: 'users', label: 'Pengguna Aktif', value: '1.842', tone: 'ice', delta: '+8,1%', deltaDirection: 'up' },
    ],
  },
  {
    id: '30h',
    label: '30 Hari',
    progress: 82,
    progressLabel: 'Pencapaian Target Kuartal',
    metrics: [
      { id: 'mrr', label: 'Pendapatan', value: 'Rp 194,6 jt', delta: '+26,8%', deltaDirection: 'up' },
      { id: 'growth', label: 'Pertumbuhan', value: '+26,8%', tone: 'prism', caption: 'pertumbuhan bersih' },
      { id: 'users', label: 'Pengguna Aktif', value: '6.410', tone: 'ice', delta: '+14,2%', deltaDirection: 'up' },
    ],
  },
  {
    id: '1t',
    label: '1 Tahun',
    progress: 94,
    progressLabel: 'Pencapaian Target Tahunan',
    metrics: [
      { id: 'mrr', label: 'Pendapatan', value: 'Rp 2,14 M', delta: '+74,5%', deltaDirection: 'up' },
      { id: 'growth', label: 'Pertumbuhan', value: '+74,5%', tone: 'prism', caption: 'YoY terakumulasi' },
      { id: 'users', label: 'Pengguna Aktif', value: '42.900', tone: 'ice', delta: '+61,0%', deltaDirection: 'up' },
    ],
  },
];

const OVERVIEW_CODE_TABS = [
  {
    id: 'usage',
    label: 'Multi-Periode',
    title: 'OriasOverviewCard.tsx — Ringkasan Multi-Metrik + Tab Periode',
    code: `import { OriasOverviewCard } from '@bayuharlanpriangga/orias-ui';

<OriasOverviewCard
  eyebrow="Kartu Metrik Operasional"
  title="Ringkasan Operasional"
  iconId="chart-bar"
  defaultPeriodId="30h"
  periods={[
    {
      id: '30h',
      label: '30 Hari',
      progress: 82,
      progressLabel: 'Pencapaian Target Kuartal',
      metrics: [
        { id: 'mrr', label: 'Pendapatan', value: 'Rp 194,6 jt', delta: '+26,8%', deltaDirection: 'up' },
        { id: 'growth', label: 'Pertumbuhan', value: '+26,8%', tone: 'prism' },
        { id: 'users', label: 'Pengguna Aktif', value: '6.410', tone: 'ice' },
      ],
    },
  ]}
/>`,
  },
  {
    id: 'static',
    label: 'Mode Statis',
    title: 'OriasOverviewCard — Tanpa Switcher Periode + Footer Aksi',
    code: `<OriasOverviewCard
  eyebrow="Ringkasan Kas"
  title="Arus Kas Bulan Ini"
  iconId="wallet"
  metrics={[
    { id: 'in', label: 'Pemasukan', value: 'Rp 132,0 jt', tone: 'emerald' },
    { id: 'out', label: 'Pengeluaran', value: 'Rp 37,8 jt', tone: 'rose' },
    { id: 'net', label: 'Surplus Bersih', value: 'Rp 94,2 jt', tone: 'prism' },
  ]}
  progress={78}
  progressLabel="Disiplin Anggaran"
/>`,
  },
] as const;

export function Overview() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-10" data-testid="cards-dashboard-overview">
      <OriasPlaygroundCard
        title="01. Overview"
        padding="lg"
        testId="cards-overview-playground"
        headerAction={
          <OriasButton
            variant={loading ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setLoading((v) => !v)}
          >
            {loading ? 'Tampilkan Data' : 'Uji Loading'}
          </OriasButton>
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="xl:col-span-7">
            <OriasOverviewCard
              title="Ringkasan Operasional"
              iconId="chart-bar"
              defaultPeriodId="30h"
              periods={SAAS_PERIODS}
              loading={loading}
              className="h-full"
              footer={
                <>
                  <span>Sinkronisasi setiap 5 menit</span>
                  <OriasBadge shape="radar" tone="emerald" size="sm" live>
                    Data Live
                  </OriasBadge>
                </>
              }
            />
          </div>

          <div className="xl:col-span-5">
            <OriasOverviewCard
              title="Kesehatan Finansial"
              subtitle="Desember 2026"
              iconId="wallet"
              loading={loading}
              className="h-full"
              headerAction={
                <OriasBadge shape="sprout" tone="prism" size="sm">
                  Surplus
                </OriasBadge>
              }
              metrics={[
                { id: 'in', label: 'Pemasukan', value: 'Rp 132 jt', tone: 'emerald', caption: '+18% MoM' },
                { id: 'out', label: 'Pengeluaran', value: 'Rp 37,8 jt', tone: 'rose', caption: '-4,2% MoM' },
              ]}
              progress={88}
              progressLabel="Rasio Cadangan Kas"
              progressValueText="88% Optimal"
            />
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Overview
        </h2>
        <CodeBlock tabs={OVERVIEW_CODE_TABS} />
      </section>
    </div>
  );
}
