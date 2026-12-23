import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasStatCard,
  OriasTabs,
} from '@orias/ui';

type StatTimeframe = '7h' | '30h' | '1t';

const STAT_DATASETS: Record<
  StatTimeframe,
  {
    mrr: string;
    mrrDelta: string;
    users: string;
    usersDelta: string;
    conversion: string;
    churn: string;
    mrrSpark: number[];
    userSpark: number[];
  }
> = {
  '7h': {
    mrr: 'Rp 48,2 jt',
    mrrDelta: '+12,4%',
    users: '1.842',
    usersDelta: '+8,6%',
    conversion: '4,32%',
    churn: '1,48%',
    mrrSpark: [36, 40, 39, 43, 45, 46, 48.2],
    userSpark: [14, 15, 16, 15.8, 17.2, 18, 18.4],
  },
  '30h': {
    mrr: 'Rp 194,6 jt',
    mrrDelta: '+26,8%',
    users: '6.410',
    usersDelta: '+14,2%',
    conversion: '4,86%',
    churn: '1,24%',
    mrrSpark: [42, 48, 45, 58, 66, 74, 86],
    userSpark: [18, 22, 24, 21, 29, 34, 39],
  },
  '1t': {
    mrr: 'Rp 2,14 M',
    mrrDelta: '+74,5%',
    users: '42.900',
    usersDelta: '+61,0%',
    conversion: '5,42%',
    churn: '0,92%',
    mrrSpark: [110, 128, 145, 168, 184, 202, 214],
    userSpark: [19, 24, 28, 32, 36, 40, 42.9],
  },
};

const STAT_CODE_TABS = [
  {
    id: 'usage',
    label: 'Pemakaian React',
    title: 'OriasStatCard.tsx — Kartu Metrik KPI + Sparkline & Progres',
    code: `import { OriasStatCard } from '@bayuharlanpriangga/orias-ui';

<OriasStatCard
  label="Pendapatan Berulang"
  value="Rp 194,6 jt"
  tone="prism"
  iconId="spark-prism"
  trend={{ value: '+26,8%', direction: 'up', label: 'vs periode lalu' }}
  sparkline={[42, 48, 45, 58, 66, 74, 86]}
  progress={82}
/>`,
  },
  {
    id: 'loading',
    label: 'Mode Skeleton',
    title: 'OriasStatCard — State Loading Asinkron Bawaan',
    code: `<OriasStatCard
  label="Pendapatan Berulang"
  value="Rp 194,6 jt"
  tone="prism"
  loading={isFetching}
/>`,
  },
] as const;

export function Stat() {
  const [timeframe, setTimeframe] = useState<StatTimeframe>('30h');
  const [loading, setLoading] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const data = STAT_DATASETS[timeframe];

  return (
    <div className="space-y-10" data-testid="cards-dashboard-stat">
      <OriasPlaygroundCard
        title="01. Stat"
        padding="lg"
        testId="cards-stat-card-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<StatTimeframe>
              ariaLabel="Rentang waktu kartu stat"
              size="xs"
              value={timeframe}
              onChange={(next) => setTimeframe(next)}
              tabs={[
                { id: '7h', label: '7 Hari' },
                { id: '30h', label: '30 Hari' },
                { id: '1t', label: '1 Tahun' },
              ]}
            />
            <OriasButton
              variant={loading ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setLoading((v) => !v)}
            >
              {loading ? 'Tampilkan Data' : 'Uji Loading'}
            </OriasButton>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <OriasStatCard
            label="Pendapatan"
            value={data.mrr}
            tone="prism"
            iconId="spark-prism"
            loading={loading}
            trend={{ value: data.mrrDelta, direction: 'up', label: 'vs periode lalu' }}
            sparkline={data.mrrSpark}
            progress={82}
            onClick={() => setSelectedMetric('Pendapatan')}
          />
          <OriasStatCard
            label="Pengguna Aktif"
            value={data.users}
            tone="ice"
            iconId="globe"
            loading={loading}
            trend={{ value: data.usersDelta, direction: 'up', label: 'retensi harian' }}
            sparkline={data.userSpark}
            progress={74}
            onClick={() => setSelectedMetric('Pengguna Aktif')}
          />
          <OriasStatCard
            label="Tingkat Konversi"
            value={data.conversion}
            tone="citrine"
            iconId="wand"
            loading={loading}
            trend={{ value: '+0,6%', direction: 'up', label: 'konversi naik' }}
            sparkline={[3.8, 4.1, 4.0, 4.3, 4.6, 4.7, 4.86]}
            progress={68}
            onClick={() => setSelectedMetric('Tingkat Konversi')}
          />
          <OriasStatCard
            label="Rasio Pembatalan"
            value={data.churn}
            tone="rose"
            iconId="shield"
            loading={loading}
            trend={{ value: '-0,4%', direction: 'down', label: 'lebih rendah' }}
            sparkline={[2.1, 1.9, 1.8, 1.6, 1.5, 1.35, 1.24]}
            progress={24}
            onClick={() => setSelectedMetric('Rasio Pembatalan')}
          />
        </div>

        {selectedMetric && !loading && (
          <p className="mt-4 text-xs font-medium text-[#5227CC]">
            ✦ Metrik terakhir dipilih untuk drill-down: <strong>{selectedMetric}</strong>
          </p>
        )}
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Stat
        </h2>
        <CodeBlock tabs={STAT_CODE_TABS} />
      </section>
    </div>
  );
}
