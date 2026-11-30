import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBoxPlotChart,
  OriasPlaygroundCard,
  OriasToggle,
} from '@orias/ui';

const BOXPLOT_GROUPS = [
  {
    id: 'prisma',
    label: 'Metode Prisma',
    tone: 'amethyst' as const,
    values: [68, 72, 74, 76, 78, 79, 80, 82, 83, 85, 86, 89, 98],
  },
  {
    id: 'astral',
    label: 'Metode Astral',
    tone: 'ice' as const,
    values: [58, 62, 64, 66, 68, 70, 71, 72, 74, 76, 78, 95],
  },
  {
    id: 'komet',
    label: 'Metode Komet',
    tone: 'citrine' as const,
    values: [62, 65, 67, 70, 73, 74, 75, 76, 79, 81, 84, 42],
  },
  {
    id: 'kontrol',
    label: 'Kelompok Kontrol',
    tone: 'deepIce' as const,
    values: [48, 52, 55, 57, 59, 60, 61, 63, 65, 67, 70],
  },
];

const BOXPLOT_CODE_TABS = [
  {
    id: 'boxplot',
    label: 'Box Plot + Outlier',
    title: 'OriasBoxPlotChart.tsx — Lentera Kuartil & Bintang Outlier',
    code: `import { OriasBoxPlotChart } from '@bayuharlanpriangga/orias-ui';

export function ExperimentBoxPlot() {
  return (
    <OriasBoxPlotChart
      unit=" poin"
      showRawPoints
      showMean
      groups={[
        { id: 'prisma', label: 'Metode Prisma', tone: 'amethyst', values: [68, 72, 76, 79, 82, 86, 98] },
        { id: 'astral', label: 'Metode Astral', tone: 'ice', values: [58, 62, 66, 70, 74, 78, 95] },
        { id: 'kontrol', label: 'Kontrol', tone: 'deepIce', values: [48, 52, 57, 60, 63, 67, 70] },
      ]}
    />
  );
}`,
  },
] as const;

export function BoxPlot() {
  const [showRawPoints, setShowRawPoints] = useState(true);
  const [showMean, setShowMean] = useState(true);

  return (
    <div className="space-y-10" data-testid="charts-subpage-boxplot">
      <OriasPlaygroundCard
        title="01. Box Plot Lentera Kuartil & Bintang Outlier"
        description="Ringkasan 5-angka Tukey (Min, Q1, Median, Q3, Max) berbentuk lentera kristal 3D lengkap dengan berlian Mean, titik observasi, serta bintang Citrine berkilau untuk setiap outlier."
        testId="charts-boxplot-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#1A1429]">
              <span>Titik Data</span>
              <OriasToggle
                checked={showRawPoints}
                onChange={setShowRawPoints}
                ariaLabel="Tampilkan titik observasi mentah"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#1A1429]">
              <span>Mean</span>
              <OriasToggle
                checked={showMean}
                onChange={setShowMean}
                ariaLabel="Tampilkan berlian rata-rata"
              />
            </label>
          </div>
        }
      >
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5">
          <OriasBoxPlotChart
            groups={BOXPLOT_GROUPS}
            showRawPoints={showRawPoints}
            showMean={showMean}
            unit=" poin"
            ariaLabel="Perbandingan sebaran skor antar kelompok eksperimen"
            testId="demo-boxplot-chart"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Box Plot
        </h2>
        <CodeBlock tabs={BOXPLOT_CODE_TABS} />
      </section>
    </div>
  );
}
