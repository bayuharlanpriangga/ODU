import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasDashboardLayout,
  OriasTabs,
  type OriasDashboardGoal,
  type OriasDashboardPulseEvent,
  type OriasDashboardRange,
  type OriasDashboardRangeDataset,
  type OriasDashboardRecord,
} from '@orias/ui';

type DomainPreset = 'saas' | 'akuntansi' | 'habit';

const AKUNTANSI_DATASETS: Record<OriasDashboardRange, OriasDashboardRangeDataset> = {
  '7H': {
    northStarValue: 'Rp 24,8 Jt',
    northStarDelta: '+11,4%',
    ringPercent: 92,
    ringTitle: 'Kesehatan Kas',
    ringSubValue: 'Surplus aman',
    vitals: [
      { label: 'Rasio Tabungan', value: '34%' },
      { label: 'Disiplin Catat', value: '100%' },
    ],
    chartLabels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    chartSeries: [
      { id: 'in', label: 'Pemasukan', data: [4.8, 3.6, 5.2, 4.1, 6.5, 2.9, 3.4], tone: 'amethyst' },
      { id: 'out', label: 'Pengeluaran', data: [1.4, 1.1, 1.8, 1.2, 1.9, 1.3, 1.0], tone: 'citrine' },
    ],
    satellites: [
      { id: 'a1', label: 'Pemasukan', value: 'Rp 30,5 Jt', delta: '+12%', positive: true, tone: 'amethyst', sparkline: [22, 24, 26, 28, 29, 30.5] },
      { id: 'a2', label: 'Pengeluaran', value: 'Rp 5,7 Jt', delta: '-6,4%', positive: true, tone: 'ice', sparkline: [7.2, 6.8, 6.4, 6.1, 5.9, 5.7] },
      { id: 'a3', label: 'Dana Darurat', value: 'Rp 82,0 Jt', delta: '+4,1%', positive: true, tone: 'citrine', sparkline: [74, 76, 78, 79, 81, 82] },
    ],
    distribution: [
      { id: 'ad1', label: 'Operasional', value: 42, tone: 'amethyst' },
      { id: 'ad2', label: 'Investasi', value: 31, tone: 'ice' },
      { id: 'ad3', label: 'Tabungan', value: 19, tone: 'citrine' },
      { id: 'ad4', label: 'Cadangan', value: 8, tone: 'deepIce' },
    ],
  },
  '30H': {
    northStarValue: 'Rp 94,2 Jt',
    northStarDelta: '+19,6%',
    ringPercent: 95,
    ringTitle: 'Kesehatan Kas',
    ringSubValue: 'Surplus 38%',
    vitals: [
      { label: 'Rasio Tabungan', value: '38%' },
      { label: 'Disiplin Catat', value: '96%' },
    ],
    chartLabels: ['M1', 'M2', 'M3', 'M4'],
    chartSeries: [
      { id: 'in', label: 'Pemasukan', data: [28, 34, 31, 39], tone: 'amethyst' },
      { id: 'out', label: 'Pengeluaran', data: [9, 10, 8.8, 10], tone: 'citrine' },
    ],
    satellites: [
      { id: 'a1', label: 'Pemasukan', value: 'Rp 132,0 Jt', delta: '+18%', positive: true, tone: 'amethyst', sparkline: [96, 108, 119, 132] },
      { id: 'a2', label: 'Pengeluaran', value: 'Rp 37,8 Jt', delta: '-4,2%', positive: true, tone: 'ice', sparkline: [42, 41, 39, 37.8] },
      { id: 'a3', label: 'Dana Darurat', value: 'Rp 82,0 Jt', delta: '+8,0%', positive: true, tone: 'citrine', sparkline: [70, 74, 78, 82] },
    ],
    distribution: [
      { id: 'ad1', label: 'Operasional', value: 38, tone: 'amethyst' },
      { id: 'ad2', label: 'Investasi', value: 34, tone: 'ice' },
      { id: 'ad3', label: 'Tabungan', value: 20, tone: 'citrine' },
      { id: 'ad4', label: 'Cadangan', value: 8, tone: 'deepIce' },
    ],
  },
  '90H': {
    northStarValue: 'Rp 276,4 Jt',
    northStarDelta: '+24,1%',
    ringPercent: 96,
    ringTitle: 'Kesehatan Kas',
    ringSubValue: 'Kuartal optimal',
    vitals: [
      { label: 'Rasio Tabungan', value: '41%' },
      { label: 'Disiplin Catat', value: '97%' },
    ],
    chartLabels: ['Okt', 'Nov', 'Des'],
    chartSeries: [
      { id: 'in', label: 'Pemasukan', data: [115, 126, 132], tone: 'amethyst' },
      { id: 'out', label: 'Pengeluaran', data: [31, 33, 32.6], tone: 'citrine' },
    ],
    satellites: [
      { id: 'a1', label: 'Pemasukan', value: 'Rp 373,0 Jt', delta: '+22%', positive: true, tone: 'amethyst', sparkline: [115, 126, 132] },
      { id: 'a2', label: 'Pengeluaran', value: 'Rp 96,6 Jt', delta: '-3,1%', positive: true, tone: 'ice', sparkline: [34, 33, 32.6] },
      { id: 'a3', label: 'Dana Darurat', value: 'Rp 82,0 Jt', delta: '+14%', positive: true, tone: 'citrine', sparkline: [68, 75, 82] },
    ],
    distribution: [
      { id: 'ad1', label: 'Operasional', value: 36, tone: 'amethyst' },
      { id: 'ad2', label: 'Investasi', value: 36, tone: 'ice' },
      { id: 'ad3', label: 'Tabungan', value: 21, tone: 'citrine' },
      { id: 'ad4', label: 'Cadangan', value: 7, tone: 'deepIce' },
    ],
  },
  '1T': {
    northStarValue: 'Rp 1,08 M',
    northStarDelta: '+36,5%',
    ringPercent: 98,
    ringTitle: 'Kesehatan Kas',
    ringSubValue: 'Target tahunan tercapai',
    vitals: [
      { label: 'Rasio Tabungan', value: '43%' },
      { label: 'Disiplin Catat', value: '98%' },
    ],
    chartLabels: ['Q1', 'Q2', 'Q3', 'Q4'],
    chartSeries: [
      { id: 'in', label: 'Pemasukan', data: [290, 340, 385, 420], tone: 'amethyst' },
      { id: 'out', label: 'Pengeluaran', data: [84, 88, 92, 91], tone: 'citrine' },
    ],
    satellites: [
      { id: 'a1', label: 'Pemasukan', value: 'Rp 1,43 M', delta: '+34%', positive: true, tone: 'amethyst', sparkline: [290, 340, 385, 420] },
      { id: 'a2', label: 'Pengeluaran', value: 'Rp 355 Jt', delta: '-2,5%', positive: true, tone: 'ice', sparkline: [94, 92, 91, 88] },
      { id: 'a3', label: 'Dana Darurat', value: 'Rp 82,0 Jt', delta: '+40%', positive: true, tone: 'citrine', sparkline: [52, 64, 73, 82] },
    ],
    distribution: [
      { id: 'ad1', label: 'Operasional', value: 34, tone: 'amethyst' },
      { id: 'ad2', label: 'Investasi', value: 39, tone: 'ice' },
      { id: 'ad3', label: 'Tabungan', value: 20, tone: 'citrine' },
      { id: 'ad4', label: 'Cadangan', value: 7, tone: 'deepIce' },
    ],
  },
};

const AKUNTANSI_GOALS: readonly OriasDashboardGoal[] = [
  { id: 'ag1', title: 'Dana Darurat 12 Bulan', meta: 'Rp 82 / 85 Jt', progress: 96 },
  { id: 'ag2', title: 'Alokasi Investasi Kuartal', meta: 'Rp 34 / 40 Jt', progress: 85 },
  { id: 'ag3', title: 'Audit Kas Mingguan', meta: '14 / 14 Minggu', progress: 100 },
];

const AKUNTANSI_PULSE: readonly OriasDashboardPulseEvent[] = [
  { id: 'ap1', title: 'Invoice klien #INV-409 lunas', time: '5m lalu', tone: 'emerald' },
  { id: 'ap2', title: 'Auto-transfer tabungan Rp 3,5 Jt', time: '1j lalu', tone: 'ice' },
  { id: 'ap3', title: 'Rekonsiliasi rekening BCA cocok', time: '3j lalu', tone: 'amethyst' },
];

const AKUNTANSI_RECORDS: readonly OriasDashboardRecord[] = [
  { id: 'ar1', code: 'INV-409', title: 'Pembayaran Retainer Desain UI', category: 'Pemasukan', owner: 'Bayu Harlan', amount: '+Rp 18.500.000', numericAmount: 18500000, date: '03 Des 2026', status: 'Selesai' },
  { id: 'ar2', code: 'EXP-218', title: 'Server Cloud & Domain Ekosistem', category: 'Operasional', owner: 'Bayu Harlan', amount: '-Rp 1.240.000', numericAmount: 1240000, date: '03 Des 2026', status: 'Selesai' },
  { id: 'ar3', code: 'SAV-089', title: 'Setoran Portofolio Reksadana', category: 'Investasi', owner: 'Bayu Harlan', amount: 'Rp 5.000.000', numericAmount: 5000000, date: '02 Des 2026', status: 'Proses' },
  { id: 'ar4', code: 'INV-408', title: 'Lisensi Komersial Orias UI', category: 'Pemasukan', owner: 'Nadia Kusuma', amount: '+Rp 6.400.000', numericAmount: 6400000, date: '01 Des 2026', status: 'Tertunda' },
];

const HABIT_DATASETS: Record<OriasDashboardRange, OriasDashboardRangeDataset> = {
  '7H': {
    northStarValue: '94,2%',
    northStarDelta: '+6,8%',
    ringPercent: 89,
    ringTitle: 'Quest Minggu Ini',
    ringSubValue: '8 / 9 selesai',
    vitals: [
      { label: 'Streak Daily', value: '21 Hari' },
      { label: 'Total EXP', value: '+1.420' },
    ],
    chartLabels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    chartSeries: [
      { id: 'daily', label: 'Daily', data: [8, 9, 8, 9, 9, 7, 8], tone: 'amethyst' },
      { id: 'focus', label: 'Jam Fokus', data: [3.5, 4.2, 3.8, 5.0, 4.6, 2.5, 3.2], tone: 'ice' },
    ],
    satellites: [
      { id: 'h1', label: 'Daily Selesai', value: '58', delta: '+12%', positive: true, tone: 'amethyst', sparkline: [7, 8, 8, 9, 8, 9, 9] },
      { id: 'h2', label: 'Jam Deep Work', value: '26,8j', delta: '+15%', positive: true, tone: 'ice', sparkline: [3, 3.5, 4, 3.8, 4.5, 4, 4] },
      { id: 'h3', label: 'Quest Tuntas', value: '14', delta: '+4', positive: true, tone: 'citrine', sparkline: [1, 2, 2, 3, 2, 2, 2] },
    ],
    distribution: [
      { id: 'hd1', label: 'Deep Work', value: 44, tone: 'amethyst' },
      { id: 'hd2', label: 'Olahraga', value: 24, tone: 'ice' },
      { id: 'hd3', label: 'Membaca', value: 20, tone: 'citrine' },
      { id: 'hd4', label: 'Jurnal', value: 12, tone: 'deepIce' },
    ],
  },
  '30H': {
    northStarValue: '91,8%',
    northStarDelta: '+9,2%',
    ringPercent: 92,
    ringTitle: 'Target Bulanan',
    ringSubValue: '214 habit selesai',
    vitals: [
      { label: 'Rekor Streak', value: '68 Hari' },
      { label: 'Total EXP', value: '+6.420' },
    ],
    chartLabels: ['M1', 'M2', 'M3', 'M4'],
    chartSeries: [
      { id: 'daily', label: 'Habit Tuntas', data: [49, 54, 53, 58], tone: 'amethyst' },
      { id: 'focus', label: 'Jam Fokus', data: [22, 25, 24, 27], tone: 'ice' },
    ],
    satellites: [
      { id: 'h1', label: 'Daily Selesai', value: '214', delta: '+14%', positive: true, tone: 'amethyst', sparkline: [49, 54, 53, 58] },
      { id: 'h2', label: 'Jam Deep Work', value: '98,0j', delta: '+18%', positive: true, tone: 'ice', sparkline: [22, 25, 24, 27] },
      { id: 'h3', label: 'Quest Tuntas', value: '48', delta: '+9', positive: true, tone: 'citrine', sparkline: [10, 12, 12, 14] },
    ],
    distribution: [
      { id: 'hd1', label: 'Deep Work', value: 46, tone: 'amethyst' },
      { id: 'hd2', label: 'Olahraga', value: 23, tone: 'ice' },
      { id: 'hd3', label: 'Membaca', value: 19, tone: 'citrine' },
      { id: 'hd4', label: 'Jurnal', value: 12, tone: 'deepIce' },
    ],
  },
  '90H': {
    northStarValue: '89,5%',
    northStarDelta: '+14,0%',
    ringPercent: 90,
    ringTitle: 'Target Kuartal',
    ringSubValue: '618 habit selesai',
    vitals: [
      { label: 'Rekor Streak', value: '68 Hari' },
      { label: 'Total EXP', value: '+18,2K' },
    ],
    chartLabels: ['Okt', 'Nov', 'Des'],
    chartSeries: [
      { id: 'daily', label: 'Habit Tuntas', data: [194, 210, 214], tone: 'amethyst' },
      { id: 'focus', label: 'Jam Fokus', data: [84, 92, 98], tone: 'ice' },
    ],
    satellites: [
      { id: 'h1', label: 'Daily Selesai', value: '618', delta: '+19%', positive: true, tone: 'amethyst', sparkline: [194, 210, 214] },
      { id: 'h2', label: 'Jam Deep Work', value: '274j', delta: '+21%', positive: true, tone: 'ice', sparkline: [84, 92, 98] },
      { id: 'h3', label: 'Quest Tuntas', value: '148', delta: '+26', positive: true, tone: 'citrine', sparkline: [42, 50, 56] },
    ],
    distribution: [
      { id: 'hd1', label: 'Deep Work', value: 45, tone: 'amethyst' },
      { id: 'hd2', label: 'Olahraga', value: 25, tone: 'ice' },
      { id: 'hd3', label: 'Membaca', value: 18, tone: 'citrine' },
      { id: 'hd4', label: 'Jurnal', value: 12, tone: 'deepIce' },
    ],
  },
  '1T': {
    northStarValue: '92,4%',
    northStarDelta: '+22,5%',
    ringPercent: 94,
    ringTitle: 'Target Tahunan',
    ringSubValue: '2.410 habit selesai',
    vitals: [
      { label: 'Rekor Streak', value: '68 Hari' },
      { label: 'Total EXP', value: '+64,8K' },
    ],
    chartLabels: ['Q1', 'Q2', 'Q3', 'Q4'],
    chartSeries: [
      { id: 'daily', label: 'Habit Tuntas', data: [540, 595, 625, 650], tone: 'amethyst' },
      { id: 'focus', label: 'Jam Fokus', data: [240, 268, 282, 304], tone: 'ice' },
    ],
    satellites: [
      { id: 'h1', label: 'Daily Selesai', value: '2.410', delta: '+28%', positive: true, tone: 'amethyst', sparkline: [540, 595, 625, 650] },
      { id: 'h2', label: 'Jam Deep Work', value: '1.094j', delta: '+31%', positive: true, tone: 'ice', sparkline: [240, 268, 282, 304] },
      { id: 'h3', label: 'Quest Tuntas', value: '512', delta: '+84', positive: true, tone: 'citrine', sparkline: [110, 125, 134, 143] },
    ],
    distribution: [
      { id: 'hd1', label: 'Deep Work', value: 47, tone: 'amethyst' },
      { id: 'hd2', label: 'Olahraga', value: 24, tone: 'ice' },
      { id: 'hd3', label: 'Membaca', value: 18, tone: 'citrine' },
      { id: 'hd4', label: 'Jurnal', value: 11, tone: 'deepIce' },
    ],
  },
};

const HABIT_GOALS: readonly OriasDashboardGoal[] = [
  { id: 'hg1', title: 'Streak Daily 30 Hari', meta: '21 / 30 Hari', progress: 70 },
  { id: 'hg2', title: 'Target Weekly 5x Seminggu', meta: '5 / 5', progress: 100 },
  { id: 'hg3', title: 'Membaca 12 Buku Tahun Ini', meta: '10 / 12 Buku', progress: 83 },
];

const HABIT_PULSE: readonly OriasDashboardPulseEvent[] = [
  { id: 'hp1', title: 'Quest Deep Work 2 Jam selesai (+90 EXP)', time: '10m lalu', tone: 'citrine' },
  { id: 'hp2', title: 'Streak Olahraga Pagi menyentuh 18 hari', time: '2j lalu', tone: 'emerald' },
  { id: 'hp3', title: 'Target Weekly minggu ini 100% tercapai', time: '5j lalu', tone: 'amethyst' },
];

const HABIT_RECORDS: readonly OriasDashboardRecord[] = [
  { id: 'hr1', code: 'QST-148', title: 'Deep Work 2 Jam Tanpa Distraksi', category: 'Daily Quest', owner: 'Bayu Harlan', amount: '+90 EXP', numericAmount: 90, date: 'Hari ini', status: 'Selesai' },
  { id: 'hr2', code: 'QST-147', title: 'Selesaikan 5 Habit Daily Sebelum 18.00', category: 'Daily Quest', owner: 'Bayu Harlan', amount: '+120 EXP', numericAmount: 120, date: 'Hari ini', status: 'Proses' },
  { id: 'hr3', code: 'QST-146', title: 'Tutup 2 Target Weekly Minggu Ini', category: 'Weekly Quest', owner: 'Bayu Harlan', amount: '+150 EXP', numericAmount: 150, date: '02 Des 2026', status: 'Proses' },
  { id: 'hr4', code: 'QST-145', title: 'Evaluasi Bulanan & Jurnal Refleksi', category: 'Monthly Quest', owner: 'Bayu Harlan', amount: '+240 EXP', numericAmount: 240, date: '01 Des 2026', status: 'Selesai' },
];

const DASHBOARD_CODE_TABS = [
  {
    id: 'basic',
    label: 'OriasDashboardLayout',
    title: 'OriasDashboardLayout.tsx — Astral Command Deck Siap Pakai',
    code: `import { OriasDashboardLayout } from '@bayuharlanpriangga/orias-ui';

export function AppDashboardPage() {
  return (
    <OriasDashboardLayout
      workspace="Orias Command"
      northStarLabel="Arus Pendapatan Bersih"
      primaryActionLabel="Catat Baru"
      onAddRecord={(rec) => console.log('Record baru:', rec)}
    />
  );
}`,
  },
] as const;

export function Dashboard() {
  const [preset, setPreset] = useState<DomainPreset>('saas');
  const [simLoading, setSimLoading] = useState(false);

  const presetProps =
    preset === 'akuntansi'
      ? {
          workspace: 'Orias Akuntansi',
          northStarLabel: 'Saldo Bersih Periode',
          valuePrefix: 'Rp ',
          valueSuffix: ' Jt',
          statusLabel: 'Kas Terpantau',
          primaryActionLabel: 'Catat Transaksi',
          datasets: AKUNTANSI_DATASETS,
          goals: AKUNTANSI_GOALS,
          pulseEvents: AKUNTANSI_PULSE,
          records: AKUNTANSI_RECORDS,
        }
      : preset === 'habit'
        ? {
            workspace: 'Habit Tracker',
            northStarLabel: 'Skor Konsistensi',
            valuePrefix: '',
            valueSuffix: '',
            statusLabel: 'Streak Aktif',
            primaryActionLabel: 'Tambah Quest',
            datasets: HABIT_DATASETS,
            goals: HABIT_GOALS,
            pulseEvents: HABIT_PULSE,
            records: HABIT_RECORDS,
          }
        : {
            workspace: 'Orias Command',
            northStarLabel: 'Arus Pendapatan Bersih',
            valuePrefix: 'Rp ',
            valueSuffix: ' Jt',
            statusLabel: 'Sinkron Live',
            primaryActionLabel: 'Catat Baru',
          };

  return (
    <div
      className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8"
      data-testid="template-subpage-dashboard"
    >
      {/* Compact Preset & Loading Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <OriasTabs<DomainPreset>
          ariaLabel="Pilih preset domain dashboard"
          value={preset}
          onChange={setPreset}
          size="xs"
          tabs={[
            { id: 'saas', label: 'Analitik SaaS' },
            { id: 'akuntansi', label: 'Akuntansi' },
            { id: 'habit', label: 'Habit & Fokus' },
          ]}
        />

        <OriasButton
          variant={simLoading ? 'ice' : 'outline'}
          size="sm"
          onClick={() => setSimLoading((l) => !l)}
          className="!h-8 !px-3"
        >
          <span>{simLoading ? 'Loading: Aktif' : 'Simulasi Skeleton'}</span>
        </OriasButton>
      </div>

      <OriasDashboardLayout
        key={preset}
        loading={simLoading}
        {...presetProps}
      />

      <section className="space-y-3 pt-2">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Dashboard
        </h2>
        <CodeBlock tabs={DASHBOARD_CODE_TABS} />
      </section>
    </div>
  );
}
