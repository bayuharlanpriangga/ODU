import { useEffect, useMemo, useState } from 'react';
import { OriasDiagramChart, type OriasDiagramChartSeries } from '../Charts/OriasDiagramChart';
import { OriasAvatar, OriasAvatarGroup, type OriasAvatarGroupItem } from '../AvatarTag/OriasAvatar';
import { OriasBadge } from '../AvatarTag/OriasBadge';
import { OriasBarChart } from '../Charts/OriasBarChart';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasDonutChart, type OriasDonutSlice } from '../Charts/OriasDonutChart';
import { OriasDrawer } from '../Modals/OriasDrawer';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasInput } from '../Forms/OriasInput';
import { OriasProgress, OriasProgressRing } from '../Loading/OriasProgress';
import { OriasSkeletonCard } from '../Loading/OriasSkeleton';
import { OriasSparkline } from '../Charts/OriasSparkline';
import {
  OriasTable,
  OriasTableBadge,
  type OriasTableBadgeTone,
  type OriasTableColumn,
} from '../Table/OriasTable';
import { OriasTabs } from '../Tabs/OriasTabs';
import { OriasTag } from '../AvatarTag/Tag/OriasTag';
import { OriasTooltip } from '../Modals/OriasTooltip';
import type { OriasChartTone } from '../../lib/utils/Charts/base';

export type OriasDashboardRange = '7H' | '30H' | '90H' | '1T';
export type OriasDashboardRecordStatus = 'Selesai' | 'Proses' | 'Tertunda';

export interface OriasDashboardSatelliteKpi {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
  tone: OriasChartTone;
  sparkline: readonly number[];
}

export interface OriasDashboardGoal {
  id: string;
  title: string;
  meta: string;
  progress: number;
}

export interface OriasDashboardPulseEvent {
  id: string;
  title: string;
  time: string;
  tone: 'amethyst' | 'ice' | 'citrine' | 'emerald';
}

export interface OriasDashboardRecord {
  id: string;
  code: string;
  title: string;
  category: string;
  owner: string;
  amount: string;
  numericAmount: number;
  date: string;
  status: OriasDashboardRecordStatus;
}

export interface OriasDashboardRangeDataset {
  northStarValue: string;
  northStarDelta: string;
  ringPercent: number;
  ringTitle: string;
  ringSubValue: string;
  vitals: readonly [
    { label: string; value: string },
    { label: string; value: string },
  ];
  chartLabels: readonly string[];
  chartSeries: readonly OriasDiagramChartSeries[];
  satellites: readonly OriasDashboardSatelliteKpi[];
  distribution: readonly OriasDonutSlice[];
}

export interface OriasDashboardLayoutProps {
  /** Workspace or domain name shown on the cockpit badge */
  workspace?: string;
  /** Primary north-star KPI title */
  northStarLabel?: string;
  /** Value prefix/suffix for main charts & donut */
  valuePrefix?: string;
  valueSuffix?: string;
  /** Live status label in dark observatory cockpit */
  statusLabel?: string;
  /** Primary quick-add button label */
  primaryActionLabel?: string;
  /** Dataset keyed by time range ('7H' | '30H' | '90H' | '1T') */
  datasets?: Record<OriasDashboardRange, OriasDashboardRangeDataset>;
  /** Milestone / Target progress rows */
  goals?: readonly OriasDashboardGoal[];
  /** Live compact pulse events */
  pulseEvents?: readonly OriasDashboardPulseEvent[];
  /** Ledger table rows */
  records?: readonly OriasDashboardRecord[];
  /** Active team avatars in the cockpit */
  team?: readonly OriasAvatarGroupItem[];
  /** Show skeleton shimmer placeholders */
  loading?: boolean;
  /** Optional callback when a new record is added via the built-in Quick Add drawer */
  onAddRecord?: (record: OriasDashboardRecord) => void;
  className?: string;
  testId?: string;
}

const STATUS_BADGE_TONE: Record<OriasDashboardRecordStatus, OriasTableBadgeTone> = {
  Selesai: 'emerald',
  Proses: 'ice',
  Tertunda: 'citrine',
};

const PULSE_DOT_CLASS: Record<OriasDashboardPulseEvent['tone'], string> = {
  amethyst: 'bg-[#7C5CFF]',
  ice: 'bg-[#38BDF8]',
  citrine: 'bg-[#FFD426]',
  emerald: 'bg-[#10B981]',
};

const DEFAULT_DATASETS: Record<OriasDashboardRange, OriasDashboardRangeDataset> = {
  '7H': {
    northStarValue: 'Rp 38,4 Jt',
    northStarDelta: '+14,2%',
    ringPercent: 84,
    ringTitle: 'Target Mingguan',
    ringSubValue: 'Rp 6,6 Jt lagi',
    vitals: [
      { label: 'Konversi', value: '6,8%' },
      { label: 'Retensi', value: '94,2%' },
    ],
    chartLabels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    chartSeries: [
      { id: 'inflow', label: 'Masuk', data: [4.2, 5.1, 4.8, 6.4, 7.1, 5.6, 5.2], tone: 'amethyst' },
      { id: 'net', label: 'Bersih', data: [3.1, 3.8, 3.5, 4.9, 5.5, 4.3, 4.0], tone: 'ice' },
    ],
    satellites: [
      { id: 's1', label: 'Pengguna Aktif', value: '12.480', delta: '+9,4%', positive: true, tone: 'amethyst', sparkline: [84, 88, 91, 95, 102, 108, 114] },
      { id: 's2', label: 'Transaksi', value: '1.284', delta: '+18,1%', positive: true, tone: 'ice', sparkline: [120, 145, 138, 172, 195, 188, 210] },
      { id: 's3', label: 'Rata-rata Order', value: 'Rp 298rb', delta: '+4,6%', positive: true, tone: 'citrine', sparkline: [260, 272, 268, 285, 290, 294, 298] },
    ],
    distribution: [
      { id: 'd1', label: 'Langganan Pro', value: 48, tone: 'amethyst' },
      { id: 'd2', label: 'Paket Skin', value: 29, tone: 'ice' },
      { id: 'd3', label: 'Addon Tim', value: 15, tone: 'citrine' },
      { id: 'd4', label: 'Lainnya', value: 8, tone: 'deepIce' },
    ],
  },
  '30H': {
    northStarValue: 'Rp 148,6 Jt',
    northStarDelta: '+22,8%',
    ringPercent: 88,
    ringTitle: 'Target Bulanan',
    ringSubValue: 'Rp 21,4 Jt lagi',
    vitals: [
      { label: 'Konversi', value: '7,4%' },
      { label: 'Retensi', value: '96,1%' },
    ],
    chartLabels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
    chartSeries: [
      { id: 'inflow', label: 'Masuk', data: [18.5, 22.4, 24.8, 27.1, 26.2, 29.6], tone: 'amethyst' },
      { id: 'net', label: 'Bersih', data: [13.2, 16.8, 18.4, 20.9, 19.8, 23.1], tone: 'ice' },
    ],
    satellites: [
      { id: 's1', label: 'Pengguna Aktif', value: '48.290', delta: '+16,5%', positive: true, tone: 'amethyst', sparkline: [32, 36, 39, 43, 45, 48] },
      { id: 's2', label: 'Transaksi', value: '4.912', delta: '+24,0%', positive: true, tone: 'ice', sparkline: [610, 720, 790, 860, 910, 1022] },
      { id: 's3', label: 'Rata-rata Order', value: 'Rp 302rb', delta: '+6,2%', positive: true, tone: 'citrine', sparkline: [275, 281, 288, 295, 299, 302] },
    ],
    distribution: [
      { id: 'd1', label: 'Langganan Pro', value: 52, tone: 'amethyst' },
      { id: 'd2', label: 'Paket Skin', value: 26, tone: 'ice' },
      { id: 'd3', label: 'Addon Tim', value: 14, tone: 'citrine' },
      { id: 'd4', label: 'Lainnya', value: 8, tone: 'deepIce' },
    ],
  },
  '90H': {
    northStarValue: 'Rp 412,0 Jt',
    northStarDelta: '+31,4%',
    ringPercent: 92,
    ringTitle: 'Target Kuartal',
    ringSubValue: 'Rp 38,0 Jt lagi',
    vitals: [
      { label: 'Konversi', value: '8,1%' },
      { label: 'Retensi', value: '95,4%' },
    ],
    chartLabels: ['Okt', 'Nov', 'Des'],
    chartSeries: [
      { id: 'inflow', label: 'Masuk', data: [118, 145, 149], tone: 'amethyst' },
      { id: 'net', label: 'Bersih', data: [88, 110, 116], tone: 'ice' },
    ],
    satellites: [
      { id: 's1', label: 'Pengguna Aktif', value: '124,6K', delta: '+28,2%', positive: true, tone: 'amethyst', sparkline: [88, 102, 114, 124] },
      { id: 's2', label: 'Transaksi', value: '13.840', delta: '+33,6%', positive: true, tone: 'ice', sparkline: [3800, 4600, 5440] },
      { id: 's3', label: 'Rata-rata Order', value: 'Rp 310rb', delta: '+8,4%', positive: true, tone: 'citrine', sparkline: [282, 295, 310] },
    ],
    distribution: [
      { id: 'd1', label: 'Langganan Pro', value: 55, tone: 'amethyst' },
      { id: 'd2', label: 'Paket Skin', value: 24, tone: 'ice' },
      { id: 'd3', label: 'Addon Tim', value: 15, tone: 'citrine' },
      { id: 'd4', label: 'Lainnya', value: 6, tone: 'deepIce' },
    ],
  },
  '1T': {
    northStarValue: 'Rp 1,64 M',
    northStarDelta: '+48,9%',
    ringPercent: 96,
    ringTitle: 'Target Tahunan',
    ringSubValue: 'Hampir penuh',
    vitals: [
      { label: 'Konversi', value: '8,6%' },
      { label: 'Retensi', value: '96,8%' },
    ],
    chartLabels: ['Q1', 'Q2', 'Q3', 'Q4'],
    chartSeries: [
      { id: 'inflow', label: 'Masuk', data: [310, 395, 452, 483], tone: 'amethyst' },
      { id: 'net', label: 'Bersih', data: [232, 304, 348, 382], tone: 'ice' },
    ],
    satellites: [
      { id: 's1', label: 'Pengguna Aktif', value: '410,2K', delta: '+52,0%', positive: true, tone: 'amethyst', sparkline: [190, 260, 340, 410] },
      { id: 's2', label: 'Transaksi', value: '52.910', delta: '+46,3%', positive: true, tone: 'ice', sparkline: [9800, 12400, 14800, 15910] },
      { id: 's3', label: 'Rata-rata Order', value: 'Rp 315rb', delta: '+11,2%', positive: true, tone: 'citrine', sparkline: [270, 286, 301, 315] },
    ],
    distribution: [
      { id: 'd1', label: 'Langganan Pro', value: 58, tone: 'amethyst' },
      { id: 'd2', label: 'Paket Skin', value: 22, tone: 'ice' },
      { id: 'd3', label: 'Addon Tim', value: 14, tone: 'citrine' },
      { id: 'd4', label: 'Lainnya', value: 6, tone: 'deepIce' },
    ],
  },
};

const DEFAULT_GOALS: readonly OriasDashboardGoal[] = [
  { id: 'g1', title: 'Target Pendapatan Kuartal', meta: 'Rp 148,6 / 170 Jt', progress: 88 },
  { id: 'g2', title: 'Aktivasi Ekosistem Pro', meta: '4.120 / 5.000 Akun', progress: 82 },
  { id: 'g3', title: 'Kecepatan Respon Support', meta: '< 12 Menit', progress: 95 },
];

const DEFAULT_PULSE: readonly OriasDashboardPulseEvent[] = [
  { id: 'p1', title: 'Penukaran Skin Astrolabe · @nadia', time: '2m lalu', tone: 'amethyst' },
  { id: 'p2', title: 'Sinkronisasi Ledger Akuntansi selesai', time: '14m lalu', tone: 'emerald' },
  { id: 'p3', title: 'Lonjakan +18% aktivasi Habit Tracker', time: '38m lalu', tone: 'citrine' },
];

const DEFAULT_RECORDS: readonly OriasDashboardRecord[] = [
  { id: 'r1', code: 'OR-9041', title: 'Langganan Orias Pro Tahunan', category: 'Langganan Pro', owner: 'Nadia Kusuma', amount: 'Rp 1.490.000', numericAmount: 1490000, date: '03 Des 2026', status: 'Selesai' },
  { id: 'r2', code: 'OR-9040', title: 'Tukar Bundel Skin Sakura + Orbit', category: 'Paket Skin', owner: 'Raka Pratama', amount: 'Rp 249.000', numericAmount: 249000, date: '03 Des 2026', status: 'Selesai' },
  { id: 'r3', code: 'OR-9039', title: 'Upgrade Workspace Tim (15 Kursi)', category: 'Addon Tim', owner: 'Sinta Kirana', amount: 'Rp 3.250.000', numericAmount: 3250000, date: '02 Des 2026', status: 'Proses' },
  { id: 'r4', code: 'OR-9038', title: 'Perpanjangan Lisensi Analitik', category: 'Langganan Pro', owner: 'Bima Mahendra', amount: 'Rp 890.000', numericAmount: 890000, date: '02 Des 2026', status: 'Tertunda' },
  { id: 'r5', code: 'OR-9037', title: 'Redeem Border Monarch Eksklusif', category: 'Paket Skin', owner: 'Citra Dewi', amount: 'Rp 149.000', numericAmount: 149000, date: '01 Des 2026', status: 'Selesai' },
  { id: 'r6', code: 'OR-9036', title: 'Integrasi API Ekosistem Belajar', category: 'Addon Tim', owner: 'Dimas Saputra', amount: 'Rp 1.750.000', numericAmount: 1750000, date: '01 Des 2026', status: 'Proses' },
];

const DEFAULT_TEAM: readonly OriasAvatarGroupItem[] = [
  { id: 't1', name: 'Bayu Harlan', status: 'online', frame: 'prism-orbit' },
  { id: 't2', name: 'Nadia Kusuma', status: 'online' },
  { id: 't3', name: 'Raka Pratama', status: 'away' },
  { id: 't4', name: 'Sinta Kirana', status: 'online' },
  { id: 't5', name: 'Bima Mahendra' },
];

/**
 * OriasDashboardLayout — Asymmetric "Astral Command Deck" Dashboard Architecture
 * Breaks away from generic 4-box admin grids with a 7/5 Observatory Hero Core
 * (Light Unified Pulse Stage + Dark Astral Cockpit), flipped 5/7 Momentum Ribbon,
 * and interactive Command Ledger with built-in Row Inspector & Quick-Add Drawers.
 */
export function OriasDashboardLayout({
  workspace = 'Orias Command',
  northStarLabel = 'Arus Pendapatan Bersih',
  valuePrefix = 'Rp ',
  valueSuffix = ' Jt',
  statusLabel = 'Sinkron Live',
  primaryActionLabel = 'Catat Baru',
  datasets = DEFAULT_DATASETS,
  goals = DEFAULT_GOALS,
  pulseEvents = DEFAULT_PULSE,
  records: initialRecords = DEFAULT_RECORDS,
  team = DEFAULT_TEAM,
  loading = false,
  onAddRecord,
  className = '',
  testId = 'orias-dashboard-layout',
}: OriasDashboardLayoutProps) {
  const [range, setRange] = useState<OriasDashboardRange>('30H');
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');
  const [statusFilter, setStatusFilter] = useState<'Semua' | OriasDashboardRecordStatus>('Semua');
  const [records, setRecords] = useState<readonly OriasDashboardRecord[]>(initialRecords);
  const [selectedRecord, setSelectedRecord] = useState<OriasDashboardRecord | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  // Quick Add form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newOwner, setNewOwner] = useState('Bayu Harlan');
  const [newAmount, setNewAmount] = useState('');

  useEffect(() => {
    setRecords(initialRecords);
  }, [initialRecords]);

  const activeData = datasets[range];

  const filteredRecords = useMemo(() => {
    if (statusFilter === 'Semua') return records;
    return records.filter((r) => r.status === statusFilter);
  }, [records, statusFilter]);

  const columns: readonly OriasTableColumn<OriasDashboardRecord>[] = useMemo(
    () => [
      {
        key: 'code',
        header: 'ID',
        sortable: true,
        sortValue: (row) => row.code,
        render: (row) => (
          <span className="font-mono text-xs font-bold text-[#5227CC]">{row.code}</span>
        ),
      },
      {
        key: 'title',
        header: 'Aktivitas',
        sortable: true,
        sortValue: (row) => row.title,
        render: (row) => (
          <div className="min-w-[160px]">
            <p className="font-display text-xs font-extrabold text-[#1A1429]">{row.title}</p>
            <p className="font-mono text-[10px] text-[#64748B]">{row.category}</p>
          </div>
        ),
      },
      {
        key: 'owner',
        header: 'Akun',
        sortable: true,
        sortValue: (row) => row.owner,
        hideOnMobile: true,
        render: (row) => (
          <div className="inline-flex items-center gap-2">
            <OriasAvatar name={row.owner} size="xs" />
            <span className="text-xs font-semibold text-[#1A1429]">{row.owner}</span>
          </div>
        ),
      },
      {
        key: 'amount',
        header: 'Nilai',
        align: 'right',
        numeric: true,
        sortable: true,
        sortValue: (row) => row.numericAmount,
        render: (row) => (
          <span className="font-mono text-xs font-extrabold text-[#1A1429]">{row.amount}</span>
        ),
      },
      {
        key: 'status',
        header: 'Status',
        sortable: true,
        sortValue: (row) => row.status,
        render: (row) => (
          <OriasTableBadge tone={STATUS_BADGE_TONE[row.status]} sparkle={row.status === 'Selesai'}>
            {row.status}
          </OriasTableBadge>
        ),
      },
    ],
    []
  );

  const handleQuickAdd = () => {
    const cleanTitle = newTitle.trim();
    if (!cleanTitle) return;
    const numeric = Number(newAmount.replace(/[^\d]/g, '')) || 250000;
    const created: OriasDashboardRecord = {
      id: `r-${Date.now()}`,
      code: `OR-${Math.floor(9050 + Math.random() * 890)}`,
      title: cleanTitle,
      category: newCategory.trim() || activeData.distribution[0]?.label || 'Umum',
      owner: newOwner.trim() || 'Bayu Harlan',
      amount: newAmount.trim() || `Rp ${numeric.toLocaleString('id-ID')}`,
      numericAmount: numeric,
      date: 'Hari ini',
      status: 'Proses',
    };
    setRecords((prev) => [created, ...prev]);
    onAddRecord?.(created);
    setNewTitle('');
    setNewCategory('');
    setNewAmount('');
    setAddOpen(false);
  };

  const handleMarkDone = (id: string) => {
    setRecords((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: 'Selesai' } : row))
    );
    setSelectedRecord((prev) => (prev && prev.id === id ? { ...prev, status: 'Selesai' } : prev));
  };

  if (loading) {
    return (
      <div className={`space-y-6 ${className}`} data-testid={`${testId}-loading`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7">
            <OriasSkeletonCard preset="article" />
          </div>
          <div className="lg:col-span-5">
            <OriasSkeletonCard preset="metric" />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5">
            <OriasSkeletonCard preset="metric" />
          </div>
          <div className="lg:col-span-7">
            <OriasSkeletonCard preset="table-row" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className={`w-full space-y-6 ${className}`} data-testid={testId}>
      {/* =====================================================================
          ZONE 1: ASYMMETRIC 7 / 5 OBSERVATORY HERO CORE
          Left: Fused North-Star Metric + Live Chart + 3 Satellite Sparkline Pods
          Right: High-Contrast Dark Astral Command Cockpit + Orbital Ring
          ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Wing (7 cols): Unified Hero Pulse Stage */}
        <div className="lg:col-span-7 rounded-[28px] bg-white border border-[#DCE5F5] shadow-[0_22px_54px_-32px_rgba(82,39,204,0.24)] overflow-hidden flex flex-col justify-between">
          {/* Iconic 4-Color Orias Prism Top Bar */}
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-r from-[#5227CC] via-[#49A6F2] to-[#FFD426]"
          />

          <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
            {/* Hero Controls & North-Star Readout */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5227CC]">
                    {workspace}
                  </span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className="font-mono text-[10.5px] font-bold uppercase text-[#64748B]">
                    {northStarLabel}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h2 className="font-display text-3xl sm:text-[34px] font-extrabold text-[#1A1429] tabular-nums tracking-[-0.03em] leading-none">
                    {activeData.northStarValue}
                  </h2>
                  <OriasTag size="sm" status="success" dot>
                    {activeData.northStarDelta}
                  </OriasTag>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <OriasTabs<OriasDashboardRange>
                  ariaLabel="Pilih rentang waktu dashboard"
                  value={range}
                  onChange={setRange}
                  size="xs"
                  tabs={[
                    { id: '7H', label: '7H' },
                    { id: '30H', label: '30H' },
                    { id: '90H', label: '90H' },
                    { id: '1T', label: '1T' },
                  ]}
                />
                <OriasTabs<'area' | 'bar'>
                  ariaLabel="Pilih jenis grafik"
                  value={chartType}
                  onChange={setChartType}
                  size="xs"
                  tabs={[
                    { id: 'area', label: 'Area' },
                    { id: 'bar', label: 'Batang' },
                  ]}
                />
              </div>
            </div>

            {/* Seamless Embedded Chart Canvas */}
            <div className="pt-1">
              {chartType === 'area' ? (
                <OriasDiagramChart
                  labels={activeData.chartLabels}
                  series={activeData.chartSeries}
                  height={208}
                  valuePrefix={valuePrefix}
                  valueSuffix={valueSuffix}
                  showLegend
                />
              ) : (
                <OriasBarChart
                  labels={activeData.chartLabels}
                  series={activeData.chartSeries}
                  height={208}
                  valuePrefix={valuePrefix}
                  valueSuffix={valueSuffix}
                  showLegend
                />
              )}
            </div>

            {/* 3 Integrated Satellite Metric Pods Anchored at Hero Base */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#EDF2FA]">
              {activeData.satellites.map((sat) => (
                <div
                  key={sat.id}
                  className="rounded-[16px] bg-[#FAFBFD] border border-[#E4ECF8] px-3.5 py-3 flex items-center justify-between gap-2 hover:border-[#93D2FF] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[9.5px] font-bold uppercase text-[#64748B] truncate">
                      {sat.label}
                    </p>
                    <p className="font-display text-base font-extrabold text-[#1A1429] tabular-nums mt-0.5">
                      {sat.value}
                    </p>
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        sat.positive === false ? 'text-[#E11D48]' : 'text-[#10B981]'
                      }`}
                    >
                      {sat.delta}
                    </span>
                  </div>
                  <OriasSparkline
                    data={sat.sparkline}
                    tone={sat.tone}
                    width={64}
                    height={28}
                    ariaLabel={sat.label}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Wing (5 cols): Dark Astral Observatory Command Cockpit */}
        <div className="lg:col-span-5 relative rounded-[28px] bg-gradient-to-br from-[#190D3E] via-[#2D1674] to-[#1A3E8A] text-white border border-[#4D349E] shadow-[0_24px_60px_-28px_rgba(25,13,62,0.58)] overflow-hidden p-5 sm:p-6 flex flex-col justify-between gap-5">
          {/* Decorative Celestial Astrolabe Arcs in Backdrop */}
          <svg
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-16 -right-16 w-72 h-72 opacity-22"
          >
            <circle cx="200" cy="200" r="165" stroke="#93D2FF" strokeWidth="1.5" strokeDasharray="8 8" />
            <circle cx="200" cy="200" r="118" stroke="#FFD426" strokeWidth="1.5" />
            <polygon points="200,38 315,200 200,362 85,200" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
          </svg>

          {/* Cockpit Header */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <OriasBadge shape="cloud" tone="glass" size="sm" live>
              {statusLabel}
            </OriasBadge>

            <OriasButton
              variant="citrine"
              size="sm"
              iconId="plus-chamfer"
              onClick={() => setAddOpen(true)}
              data-testid={`${testId}-quick-add-btn`}
            >
              <span>{primaryActionLabel}</span>
            </OriasButton>
          </div>

          {/* Centerpiece: Glowing Orbital Progress Ring + Dual Glass Vitals */}
          <div className="relative z-10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-5 py-1">
            <div className="flex flex-col items-center gap-2.5 mx-auto sm:mx-0">
              <div className="rounded-full p-2.5 bg-white/95 border-2 border-[#FFD426]/70 shadow-[0_0_36px_rgba(255,212,38,0.28)]">
                <OriasProgressRing
                  value={activeData.ringPercent}
                  size={118}
                  strokeWidth={9}
                  tone="prism"
                />
              </div>
              <div className="text-center">
                <p className="font-display text-xs font-extrabold text-white">
                  {activeData.ringTitle}
                </p>
                <p className="font-mono text-[10.5px] text-[#BAE6FD]">
                  {activeData.ringSubValue}
                </p>
              </div>
            </div>

            <div className="flex-1 w-full space-y-3">
              {activeData.vitals.map((vital, idx) => (
                <div
                  key={vital.label}
                  className="rounded-[18px] bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase text-[#BAE6FD]">
                      {vital.label}
                    </p>
                    <p className="font-display text-xl font-extrabold text-white tabular-nums mt-0.5">
                      {vital.value}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-[11px] bg-white/12 border border-white/15 inline-flex items-center justify-center text-[#FFD426] font-mono text-xs font-bold">
                    {idx === 0 ? '✦' : '↗'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cockpit Footer: Active Team Stack & Live Indicator */}
          <div className="relative z-10 pt-4 border-t border-white/14 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <OriasAvatarGroup items={team} max={4} size="sm" />
              <div>
                <p className="font-display text-xs font-bold text-white">Tim Aktif</p>
                <p className="font-mono text-[10px] text-[#BAE6FD]">
                  {team.length} akun terhubung
                </p>
              </div>
            </div>

            <OriasBadge shape="crystal" tone="citrine" size="sm">
              Periode {range}
            </OriasBadge>
          </div>
        </div>
      </div>

      {/* =====================================================================
          ZONE 2: FLIPPED 5 / 7 MOMENTUM & ALLOCATION RIBBON
          Left (5): Donut Allocation Prism
          Right (7): Milestone Tracks + Live Pulse Ticker
          ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left (5 cols): Distribution Donut */}
        <div className="lg:col-span-5 rounded-[26px] bg-white border border-[#DCE5F5] shadow-[0_18px_46px_-32px_rgba(82,39,204,0.2)] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-[#1A1429]">
              Distribusi Kategori
            </h3>
            <span className="font-mono text-[10.5px] font-bold text-[#5227CC] px-2.5 py-0.5 rounded-full bg-[#F3EEFF] border border-[#E0D6FB]">
              {range}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center py-1">
            <OriasDonutChart
              slices={activeData.distribution}
              size={168}
              thickness={22}
              centerLabel="Porsi"
              valueSuffix="%"
              showLegend
            />
          </div>
        </div>

        {/* Right (7 cols): Split Milestone Tracks & Live Pulse Stream */}
        <div className="lg:col-span-7 rounded-[26px] bg-white border border-[#DCE5F5] shadow-[0_18px_46px_-32px_rgba(82,39,204,0.2)] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Target Progress Tracks (7/12) */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                Target Berjalan
              </h3>
              <OriasAnimatedIcon iconId="compass" size={17} variant="duotone-purple" compact />
            </div>

            <div className="space-y-3.5">
              {goals.map((goal) => (
                <div
                  key={goal.id}
                  className="rounded-[16px] bg-[#FAFBFD] border border-[#E6EDF8] px-3.5 py-3 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                      {goal.title}
                    </p>
                    <span className="font-mono text-[10.5px] font-bold text-[#5227CC] shrink-0">
                      {goal.meta}
                    </span>
                  </div>
                  <OriasTooltip placement="top" fullWidth content={`${goal.progress}%`}>
                    <OriasProgress
                      value={goal.progress}
                      size="sm"
                      tone="prism"
                      showValue={false}
                    />
                  </OriasTooltip>
                </div>
              ))}
            </div>
          </div>

          {/* Live Pulse Signal Feed (5/12) */}
          <div className="md:col-span-5 md:border-l md:border-[#EDF2FA] md:pl-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                  Sinyal Live
                </h3>
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              </div>

              <div className="space-y-3">
                {pulseEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start gap-2.5 rounded-[14px] bg-[#FAFBFD] border border-[#E8EFFA] px-3 py-2.5"
                  >
                    <span
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${PULSE_DOT_CLASS[ev.tone]}`}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1A1429] leading-snug">
                        {ev.title}
                      </p>
                      <p className="font-mono text-[10px] text-[#64748B] mt-0.5">{ev.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          ZONE 3: INTERACTIVE COMMAND LEDGER + BUILT-IN ROW INSPECTOR DRAWER
          ===================================================================== */}
      <OriasTable<OriasDashboardRecord>
        title="Aktivitas Terbaru"
        columns={columns}
        data={filteredRecords}
        rowKey={(row) => row.id}
        searchable
        searchPlaceholder="Cari ID, aktivitas, atau akun..."
        searchFields={(row) => [row.code, row.title, row.category, row.owner, row.status]}
        pageSize={5}
        onRowClick={(row) => setSelectedRecord(row)}
        testId={`${testId}-ledger-table`}
        headerAction={
          <div className="flex flex-wrap items-center gap-1.5">
            {(['Semua', 'Selesai', 'Proses', 'Tertunda'] as const).map((st) => (
              <OriasTag
                key={st}
                size="sm"
                variant="outline"
                selected={statusFilter === st}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </OriasTag>
            ))}
          </div>
        }
      />

      {/* Built-in Row Inspector Slide-Over Drawer */}
      <OriasDrawer
        open={Boolean(selectedRecord)}
        onClose={() => setSelectedRecord(null)}
        placement="right"
        size="sm"
        eyebrow={selectedRecord?.code}
        title={selectedRecord?.title ?? ''}
        subtitle={selectedRecord ? `${selectedRecord.category} · ${selectedRecord.date}` : undefined}
        testId={`${testId}-inspector-drawer`}
        footer={
          selectedRecord && (
            <div className="flex items-center justify-between gap-2 w-full">
              {selectedRecord.status !== 'Selesai' ? (
                <OriasButton
                  variant="ice"
                  size="sm"
                  onClick={() => handleMarkDone(selectedRecord.id)}
                >
                  <span>Tandai Selesai ✓</span>
                </OriasButton>
              ) : (
                <span className="font-mono text-xs font-bold text-[#10B981]">Sudah Selesai ✓</span>
              )}
              <OriasButton variant="primary" size="sm" onClick={() => setSelectedRecord(null)}>
                <span>Tutup</span>
              </OriasButton>
            </div>
          )
        }
      >
        {selectedRecord && (
          <div className="space-y-4">
            <div className="rounded-[18px] bg-[#FAF8FF] border border-[#E4DBFA] p-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase text-[#5227CC]">Nilai</p>
                <p className="font-display text-2xl font-extrabold text-[#1A1429] tabular-nums mt-0.5">
                  {selectedRecord.amount}
                </p>
              </div>
              <OriasTableBadge
                tone={STATUS_BADGE_TONE[selectedRecord.status]}
                sparkle={selectedRecord.status === 'Selesai'}
              >
                {selectedRecord.status}
              </OriasTableBadge>
            </div>

            <div className="rounded-[16px] border border-[#E4ECF8] bg-white p-3.5 flex items-center gap-3">
              <OriasAvatar name={selectedRecord.owner} size="md" ring status="online" />
              <div>
                <p className="font-display text-sm font-extrabold text-[#1A1429]">
                  {selectedRecord.owner}
                </p>
                <p className="font-mono text-[11px] text-[#64748B]">{selectedRecord.date}</p>
              </div>
            </div>
          </div>
        )}
      </OriasDrawer>

      {/* Built-in Quick Add Record Drawer (Official OriasInput) */}
      <OriasDrawer
        open={addOpen}
        onClose={() => setAddOpen(false)}
        placement="right"
        size="sm"
        eyebrow={workspace}
        title={primaryActionLabel}
        testId={`${testId}-add-drawer`}
        footer={
          <div className="flex justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setAddOpen(false)}>
              <span>Batal</span>
            </OriasButton>
            <OriasButton variant="primary" size="sm" onClick={handleQuickAdd}>
              <span>Simpan</span>
            </OriasButton>
          </div>
        }
      >
        <div className="space-y-4">
          <OriasInput
            label="Judul Aktivitas"
            placeholder="Misal: Langganan Pro Tim"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <OriasInput
            label="Kategori"
            placeholder={activeData.distribution[0]?.label ?? 'Kategori'}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <OriasInput
            label="Nilai"
            placeholder="Rp 500.000"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
          />
          <OriasInput
            label="Akun"
            value={newOwner}
            onChange={(e) => setNewOwner(e.target.value)}
          />
        </div>
      </OriasDrawer>
    </section>
  );
}
