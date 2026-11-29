import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasSparkline,
  type OriasChartTone,
} from '@orias/ui';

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

const SPARKLINE_CODE_TABS = [
  {
    id: 'sparkline',
    label: 'Komponen Sparkline',
    title: 'OriasSparkline.tsx — Kurva Tren Mini Metrik Dashboard',
    code: `import { OriasSparkline } from '@bayuharlanpriangga/orias-ui';

export function MetricRow() {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-xs font-medium text-[#545A6E]">Pendapatan Bulanan</p>
        <p className="font-mono text-lg font-bold text-[#1A1429]">Rp 246jt</p>
      </div>
      <OriasSparkline
        data={[120, 135, 148, 142, 176, 194, 218, 246]}
        tone="amethyst"
        ariaLabel="Tren Pendapatan Bulanan"
      />
    </div>
  );
}`,
  },
] as const;

export function Sparkline() {
  return (
    <div className="space-y-10" data-testid="charts-subpage-sparkline">
      <OriasPlaygroundCard
        title="01. Sparkline Metrik Dashboard"
        description="Kurva tren mini bebas gangguan untuk baris ringkasan KPI dan tabel analitik berkepadatan tinggi."
        testId="charts-sparkline-playground"
        padding="lg"
      >
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] px-6 py-2 divide-y divide-[#E9ECF2] max-w-2xl mx-auto">
          {KPI_SPARKLINES.map((item) => (
            <div
              key={item.id}
              className="py-4 flex items-center justify-between gap-4"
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
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Sparkline
        </h2>
        <CodeBlock tabs={SPARKLINE_CODE_TABS} />
      </section>
    </div>
  );
}
