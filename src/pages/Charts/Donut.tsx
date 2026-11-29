import { CodeBlock } from '../../components/CodeBlock';
import { OriasDonutChart, OriasPlaygroundCard } from '@orias/ui';

const DONUT_SLICES = [
  { id: 'web', label: 'Web Dashboard', value: 4820, tone: 'amethyst' as const },
  { id: 'mobile', label: 'Aplikasi Mobile', value: 3140, tone: 'ice' as const },
  { id: 'automation', label: 'Automasi API', value: 1680, tone: 'citrine' as const },
  { id: 'export', label: 'Ekspor Laporan', value: 960, tone: 'deepIce' as const },
];

const DONUT_CODE_TABS = [
  {
    id: 'donut',
    label: 'Komponen Donut',
    title: 'OriasDonutChart.tsx — Diagram Donat Distribusi Interaktif',
    code: `import { OriasDonutChart } from '@bayuharlanpriangga/orias-ui';

export function ChannelDonutCard() {
  return (
    <OriasDonutChart
      centerLabel="Total Sesi"
      slices={[
        { id: 'web', label: 'Web Dashboard', value: 4820, tone: 'amethyst' },
        { id: 'mobile', label: 'Aplikasi Mobile', value: 3140, tone: 'ice' },
        { id: 'automation', label: 'Automasi API', value: 1680, tone: 'citrine' },
        { id: 'export', label: 'Ekspor Laporan', value: 960, tone: 'deepIce' },
      ]}
      ariaLabel="Distribusi sesi per kanal produk"
    />
  );
}`,
  },
] as const;

export function Donut() {
  return (
    <div className="space-y-10" data-testid="charts-subpage-donut">
      <OriasPlaygroundCard
        title="01. Diagram Donat Distribusi"
        description="Arahkan atau klik segmen cincin maupun baris legenda untuk membaca porsi persentase dan nilai detail di pusat cincin."
        testId="charts-donut-playground"
        padding="lg"
      >
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-6 max-w-2xl mx-auto">
          <OriasDonutChart
            slices={DONUT_SLICES}
            centerLabel="Total Sesi"
            className="w-full"
            ariaLabel="Distribusi sesi per kanal produk"
            testId="demo-donut-chart"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Diagram Donat
        </h2>
        <CodeBlock tabs={DONUT_CODE_TABS} />
      </section>
    </div>
  );
}
