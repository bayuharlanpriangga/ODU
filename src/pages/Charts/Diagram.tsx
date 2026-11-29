import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAreaChart,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasChartTone,
} from '@orias/ui';

type TimeRangeId = '7d' | '30d' | '12m';
type ChartViewState = 'populated' | 'loading' | 'empty';

const AREA_DATASETS: Record<
  TimeRangeId,
  {
    labels: string[];
    series: { id: string; label: string; tone: OriasChartTone; data: number[] }[];
    summary: string;
  }
> = {
  '7d': {
    labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    series: [
      { id: 'revenue', label: 'Pendapatan', tone: 'amethyst', data: [42, 56, 51, 74, 88, 79, 96] },
      { id: 'active', label: 'Pengguna Aktif', tone: 'ice', data: [28, 36, 41, 49, 62, 58, 69] },
      { id: 'orders', label: 'Transaksi', tone: 'citrine', data: [14, 19, 17, 25, 31, 27, 35] },
    ],
    summary: 'Total 7 hari terakhir: Rp 486jt · +18,4% dibanding pekan lalu',
  },
  '30d': {
    labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'],
    series: [
      { id: 'revenue', label: 'Pendapatan', tone: 'amethyst', data: [120, 148, 142, 176, 194, 218, 205, 246] },
      { id: 'active', label: 'Pengguna Aktif', tone: 'ice', data: [84, 96, 108, 124, 138, 152, 149, 178] },
      { id: 'orders', label: 'Transaksi', tone: 'citrine', data: [38, 46, 44, 59, 68, 74, 71, 86] },
    ],
    summary: 'Total 30 hari terakhir: Rp 1.449jt · +24,1% dibanding bulan lalu',
  },
  '12m': {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    series: [
      { id: 'revenue', label: 'Pendapatan', tone: 'amethyst', data: [210, 240, 265, 290, 320, 355, 342, 390, 418, 456, 492, 540] },
      { id: 'active', label: 'Pengguna Aktif', tone: 'ice', data: [145, 162, 178, 194, 212, 236, 228, 264, 282, 310, 336, 372] },
      { id: 'orders', label: 'Transaksi', tone: 'citrine', data: [72, 84, 91, 98, 114, 128, 122, 142, 156, 168, 184, 204] },
    ],
    summary: 'Akumulasi tahunan: Rp 4.318jt · Pertumbuhan konsisten 4 kuartal',
  },
};

const DIAGRAM_CODE_TABS = [
  {
    id: 'area',
    label: 'Komponen Diagram',
    title: 'OriasAreaChart.tsx — Diagram Area & Garis Multi-Seri',
    code: `import { OriasAreaChart } from '@bayuharlanpriangga/orias-ui';

export function RevenueTrendCard() {
  return (
    <OriasAreaChart
      labels={['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']}
      valuePrefix="Rp "
      valueSuffix="jt"
      showAreaFill
      series={[
        { id: 'revenue', label: 'Pendapatan', tone: 'amethyst', data: [42, 56, 51, 74, 88, 79, 96] },
        { id: 'active', label: 'Pengguna Aktif', tone: 'ice', data: [28, 36, 41, 49, 62, 58, 69] },
        { id: 'orders', label: 'Transaksi', tone: 'citrine', data: [14, 19, 17, 25, 31, 27, 35] },
      ]}
    />
  );
}`,
  },
  {
    id: 'animasi',
    label: 'Animasi Garis',
    title: 'OriasAreaChart.css — Animasi Garis Bergerak & Sapuan Area',
    code: `/* Animasi Garis Kurva Menggambar dari Kiri ke Kanan (pathLength=100) */
@keyframes orias-chart-line-draw {
  0%   { stroke-dashoffset: 102; opacity: 0; }
  6%   { opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 1; }
}

.orias-chart-line-draw {
  stroke-dasharray: 102;
  stroke-dashoffset: 102;
  animation: orias-chart-line-draw 900ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* Sapuan Gradien Area Tersinkronisasi Mengikuti Garis */
@keyframes orias-chart-area-sweep {
  0%   { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}`,
  },
  {
    id: 'states',
    label: 'Mode Memuat & Kosong',
    title: 'OriasAreaChart.tsx — Status Loading & Empty State',
    code: `import { OriasAreaChart } from '@bayuharlanpriangga/orias-ui';

<OriasAreaChart
  labels={isEmpty ? [] : labels}
  series={isEmpty ? [] : series}
  showAreaFill={false}
  loading={isLoading}
  ariaLabel="Tren pendapatan dan transaksi"
/>`,
  },
] as const;

export function Diagram() {
  const [range, setRange] = useState<TimeRangeId>('7d');
  const [areaState, setAreaState] = useState<ChartViewState>('populated');
  const [showAreaFill, setShowAreaFill] = useState(true);

  const currentArea = AREA_DATASETS[range];

  return (
    <div className="space-y-10" data-testid="charts-subpage-diagram">
      <OriasPlaygroundCard
        title="01. Diagram Area & Garis Prisma"
        description="Kurva Bezier monoton 4 warna Orias dengan gradien tembus cahaya, garis bidik interaktif, dan tooltip prisma mengambang. Klik legenda untuk menyaring seri data."
        testId="charts-area-playground"
        headerAction={
          <>
            <OriasTabs<TimeRangeId>
              ariaLabel="Rentang waktu grafik area"
              value={range}
              onChange={(next) => setRange(next)}
              size="xs"
              tabs={[
                { id: '7d', label: '7 Hari' },
                { id: '30d', label: '30 Hari' },
                { id: '12m', label: '12 Bulan' },
              ]}
            />
            <OriasTabs<ChartViewState>
              ariaLabel="Status tampilan grafik area"
              value={areaState}
              onChange={(next) => setAreaState(next)}
              size="xs"
              tabs={[
                { id: 'populated', label: 'Normal' },
                { id: 'loading', label: 'Memuat' },
                { id: 'empty', label: 'Kosong' },
              ]}
            />
          </>
        }
        bodyClassName="space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#545A6E] tabular-nums">
            {currentArea.summary}
          </p>
          <div className="inline-flex items-center gap-2.5">
            <span className="text-xs font-medium text-[#545A6E]">Gaya Kurva</span>
            <OriasTabs<'area' | 'line'>
              ariaLabel="Mode isian gradien grafik area"
              value={showAreaFill ? 'area' : 'line'}
              onChange={(next) => setShowAreaFill(next === 'area')}
              size="xs"
              tabs={[
                { id: 'area', label: 'Area' },
                { id: 'line', label: 'Garis' },
              ]}
            />
          </div>
        </div>

        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5">
          <OriasAreaChart
            key={`${range}-${areaState}`}
            labels={areaState === 'empty' ? [] : currentArea.labels}
            series={areaState === 'empty' ? [] : currentArea.series}
            valuePrefix="Rp "
            valueSuffix="jt"
            showAreaFill={showAreaFill}
            loading={areaState === 'loading'}
            ariaLabel="Tren pendapatan, pengguna aktif, dan transaksi"
            testId="demo-area-chart"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Diagram Area &amp; Garis
        </h2>
        <CodeBlock tabs={DIAGRAM_CODE_TABS} />
      </section>
    </div>
  );
}
