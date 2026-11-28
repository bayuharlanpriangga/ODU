import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  OriasAreaChart,
  OriasBarChart,
  OriasDonutChart,
  OriasSparkline,
  OriasTabs,
  OriasToggle,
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

const BAR_LABELS = ['Q1', 'Q2', 'Q3', 'Q4', 'Proyeksi'];
const BAR_SERIES = [
  { id: 'web', label: 'Aplikasi Web', tone: 'amethyst' as const, data: [64, 78, 92, 118, 134] },
  { id: 'mobile', label: 'Mobile App', tone: 'ice' as const, data: [42, 54, 68, 84, 98] },
  { id: 'partner', label: 'API Mitra', tone: 'citrine' as const, data: [18, 24, 31, 42, 52] },
];

const DONUT_SLICES = [
  { id: 'web', label: 'Web Dashboard', value: 4820, tone: 'amethyst' as const },
  { id: 'mobile', label: 'Aplikasi Mobile', value: 3140, tone: 'ice' as const },
  { id: 'automation', label: 'Automasi API', value: 1680, tone: 'citrine' as const },
  { id: 'export', label: 'Ekspor Laporan', value: 960, tone: 'deepIce' as const },
];

const KPI_SPARKLINES: {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  tone: OriasChartTone;
  data: number[];
}[] = [
  {
    id: 'mrr',
    label: 'Pendapatan Bulanan',
    value: 'Rp 246jt',
    delta: '+18,4%',
    positive: true,
    tone: 'amethyst',
    data: [120, 135, 148, 142, 176, 194, 218, 246],
  },
  {
    id: 'active-users',
    label: 'Pengguna Aktif Harian',
    value: '14.820',
    delta: '+12,1%',
    positive: true,
    tone: 'ice',
    data: [9800, 10400, 11200, 11900, 12600, 13400, 14100, 14820],
  },
  {
    id: 'conversion',
    label: 'Rasio Konversi',
    value: '4,82%',
    delta: '+0,64%',
    positive: true,
    tone: 'citrine',
    data: [3.6, 3.8, 3.9, 4.1, 4.3, 4.2, 4.6, 4.82],
  },
  {
    id: 'latency',
    label: 'Latensi Rata-rata API',
    value: '42 ms',
    delta: '-9,5%',
    positive: true,
    tone: 'deepIce',
    data: [58, 54, 52, 49, 48, 46, 44, 42],
  },
];

const CHARTS_CODE_TABS = [
  {
    id: 'area',
    label: 'Area & Garis',
    title: 'OriasAreaChart.tsx — Diagram Area & Garis Multi-Seri',
    code: `import { OriasAreaChart } from '@bayuharlanpriangga/orias-ui';

export function RevenueTrendCard() {
  return (
    <OriasAreaChart
      labels={['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']}
      valuePrefix="Rp "
      valueSuffix="jt"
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
    id: 'bar',
    label: 'Diagram Batang',
    title: 'OriasBarChart.tsx — Diagram Batang Grup & Tumpuk',
    code: `import { OriasBarChart } from '@bayuharlanpriangga/orias-ui';

export function ChannelBarCard() {
  return (
    <OriasBarChart
      mode="grouped" // atau "stacked"
      labels={['Q1', 'Q2', 'Q3', 'Q4']}
      valueSuffix="rb"
      series={[
        { id: 'web', label: 'Aplikasi Web', tone: 'amethyst', data: [64, 78, 92, 118] },
        { id: 'mobile', label: 'Mobile App', tone: 'ice', data: [42, 54, 68, 84] },
        { id: 'partner', label: 'API Mitra', tone: 'citrine', data: [18, 24, 31, 42] },
      ]}
    />
  );
}`,
  },
  {
    id: 'donut',
    label: 'Donat & Sparkline',
    title: 'OriasDonutChart & OriasSparkline — Distribusi & KPI Ringkas',
    code: `import { OriasDonutChart, OriasSparkline } from '@bayuharlanpriangga/orias-ui';

export function DistributionPanel() {
  return (
    <div className="space-y-6">
      <OriasDonutChart
        centerLabel="Total Sesi"
        slices={[
          { id: 'web', label: 'Web Dashboard', value: 4820, tone: 'amethyst' },
          { id: 'mobile', label: 'Aplikasi Mobile', value: 3140, tone: 'ice' },
          { id: 'automation', label: 'Automasi', value: 1680, tone: 'citrine' },
          { id: 'export', label: 'Laporan', value: 960, tone: 'deepIce' },
        ]}
      />
      <OriasSparkline data={[120, 148, 142, 176, 218, 246]} tone="amethyst" />
    </div>
  );
}`,
  },
] as const;

export function ChartsPage() {
  const [range, setRange] = useState<TimeRangeId>('7d');
  const [areaState, setAreaState] = useState<ChartViewState>('populated');
  const [showAreaFill, setShowAreaFill] = useState(true);
  const [barMode, setBarMode] = useState<'grouped' | 'stacked'>('grouped');

  const currentArea = AREA_DATASETS[range];

  return (
    <div className="space-y-10">
      {/* 01. Crystal Area & Line Chart */}
      <section className="orias-card-prism overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E9ECF2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              01. Diagram Area &amp; Garis Prisma
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Kurva Bezier monoton 4 warna Orias dengan gradien tembus cahaya, garis bidik interaktif, dan tooltip prisma mengambang. Klik legenda untuk menyaring seri data.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <OriasTabs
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
            <OriasTabs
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
          </div>
        </div>

        <div className="p-6 bg-[#F4F5F8] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#545A6E] tabular-nums">
              {currentArea.summary}
            </p>
            <div className="inline-flex items-center gap-2.5">
              <span className="text-xs font-medium text-[#545A6E]">Isian Gradien Area</span>
              <OriasToggle
                checked={showAreaFill}
                onChange={setShowAreaFill}
                ariaLabel="Aktifkan isian gradien area"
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
        </div>
      </section>

      {/* 02. Crystal Bar Chart (Grouped & Stacked) */}
      <section className="orias-card-prism overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E9ECF2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              02. Diagram Batang Kristal (Grup &amp; Tumpuk)
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Batang berkepala kristal dengan kilau tepi atas, animasi naik bertahap, serta sorotan kolom saat diarahkan kursor.
            </p>
          </div>
          <OriasTabs
            ariaLabel="Mode tampilan diagram batang"
            value={barMode}
            onChange={(next) => setBarMode(next)}
            size="xs"
            tabs={[
              { id: 'grouped', label: 'Grup' },
              { id: 'stacked', label: 'Tumpuk' },
            ]}
          />
        </div>

        <div className="p-6 bg-[#F4F5F8]">
          <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5">
            <OriasBarChart
              key={barMode}
              mode={barMode}
              labels={BAR_LABELS}
              series={BAR_SERIES}
              valueSuffix="rb"
              ariaLabel="Perbandingan trafik kanal per kuartal"
              testId="demo-bar-chart"
            />
          </div>
        </div>
      </section>

      {/* 03. Crystal Donut Distribution & Inline KPI Sparklines */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white border border-[#D4DBE6] rounded-[16px] overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#E9ECF2]">
            <h2 className="font-display text-base font-bold text-[#1A1429]">
              03. Diagram Donat Distribusi
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Arahkan atau klik segmen cincin maupun baris legenda untuk membaca porsi persentase di pusat cincin.
            </p>
          </div>
          <div className="p-6 flex-1 flex items-center">
            <OriasDonutChart
              slices={DONUT_SLICES}
              centerLabel="Total Sesi"
              className="w-full"
              ariaLabel="Distribusi sesi per kanal produk"
              testId="demo-donut-chart"
            />
          </div>
        </div>

        <div className="bg-white border border-[#D4DBE6] rounded-[16px] overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#E9ECF2]">
            <h2 className="font-display text-base font-bold text-[#1A1429]">
              04. Sparkline Metrik Dashboard
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Kurva tren mini bebas gangguan untuk baris ringkasan KPI dan tabel analitik berkepadatan tinggi.
            </p>
          </div>
          <div className="px-6 py-3 flex-1 divide-y divide-[#E9ECF2] flex flex-col justify-center">
            {KPI_SPARKLINES.map((item) => (
              <div
                key={item.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#545A6E] truncate">
                    {item.label}
                  </p>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="font-mono text-lg font-bold text-[#1A1429] tabular-nums">
                      {item.value}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#5227CC] tabular-nums">
                      {item.delta}
                    </span>
                  </div>
                </div>
                <OriasSparkline
                  data={item.data}
                  tone={item.tone}
                  ariaLabel={`Tren ${item.label}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Cuplikan Kode Chart &amp; Diagram
        </h2>
        <CodeBlock tabs={CHARTS_CODE_TABS} />
      </section>
    </div>
  );
}
