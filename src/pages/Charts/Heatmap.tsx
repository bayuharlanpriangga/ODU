import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasHeatmapChart,
  OriasPlaygroundCard,
  OriasTabs,
} from '@orias/ui';

const VARIABLES = [
  'Jam Belajar',
  'Kualitas Tidur',
  'Fokus Harian',
  'Skor Ujian',
  'Stres',
  'Layar Malam',
] as const;

const CORRELATION_MATRIX: readonly (readonly number[])[] = [
  [1.0, 0.34, 0.72, 0.86, -0.28, -0.41],
  [0.34, 1.0, 0.68, 0.54, -0.78, -0.82],
  [0.72, 0.68, 1.0, 0.81, -0.64, -0.58],
  [0.86, 0.54, 0.81, 1.0, -0.52, -0.46],
  [-0.28, -0.78, -0.64, -0.52, 1.0, 0.76],
  [-0.41, -0.82, -0.58, -0.46, 0.76, 1.0],
];

const HEATMAP_CODE_TABS = [
  {
    id: 'heatmap',
    label: 'Matriks Korelasi',
    title: 'OriasHeatmapChart.tsx — Ubin Permata Korelasi Pearson',
    code: `import { OriasHeatmapChart } from '@bayuharlanpriangga/orias-ui';

export function CorrelationMatrixCard() {
  return (
    <OriasHeatmapChart
      mode="lower" // atau "full"
      cellShape="tiles" // atau "gems"
      variables={['Jam Belajar', 'Tidur', 'Fokus', 'Skor']}
      matrix={[
        [1.0, 0.34, 0.72, 0.86],
        [0.34, 1.0, 0.68, 0.54],
        [0.72, 0.68, 1.0, 0.81],
        [0.86, 0.54, 0.81, 1.0],
      ]}
    />
  );
}`,
  },
] as const;

export function Heatmap() {
  const [mode, setMode] = useState<'full' | 'lower'>('full');
  const [cellShape, setCellShape] = useState<'tiles' | 'gems'>('tiles');

  return (
    <div className="space-y-10" data-testid="charts-subpage-heatmap">
      <OriasPlaygroundCard
        title="01. Correlation Heatmap (Ubin Permata 4 Warna)"
        description="Matriks korelasi Pearson dengan skala divergen Biru Ice (negatif) ↔ Putih Perak (netral) ↔ Ungu Royal (positif), kilau bintang Citrine untuk korelasi kuat, serta mode segitiga bawah khas SPSS."
        testId="charts-heatmap-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<'full' | 'lower'>
              ariaLabel="Mode matriks heatmap"
              value={mode}
              onChange={(next) => setMode(next)}
              size="xs"
              tabs={[
                { id: 'full', label: 'Penuh' },
                { id: 'lower', label: 'Segitiga' },
              ]}
            />
            <OriasTabs<'tiles' | 'gems'>
              ariaLabel="Bentuk sel heatmap"
              value={cellShape}
              onChange={(next) => setCellShape(next)}
              size="xs"
              tabs={[
                { id: 'tiles', label: 'Ubin' },
                { id: 'gems', label: 'Permata' },
              ]}
            />
          </div>
        }
      >
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5">
          <OriasHeatmapChart
            variables={VARIABLES}
            matrix={CORRELATION_MATRIX}
            mode={mode}
            cellShape={cellShape}
            ariaLabel="Matriks korelasi Pearson antar 6 variabel penelitian"
            testId="demo-heatmap-chart"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Correlation Heatmap
        </h2>
        <CodeBlock tabs={HEATMAP_CODE_TABS} />
      </section>
    </div>
  );
}
