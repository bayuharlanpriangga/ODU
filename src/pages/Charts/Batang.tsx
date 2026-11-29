import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasBarChart, OriasPlaygroundCard, OriasTabs } from '@orias/ui';

const BAR_LABELS = ['Q1', 'Q2', 'Q3', 'Q4', 'Proyeksi'];
const BAR_SERIES = [
  { id: 'web', label: 'Aplikasi Web', tone: 'amethyst' as const, data: [64, 78, 92, 118, 134] },
  { id: 'mobile', label: 'Mobile App', tone: 'ice' as const, data: [42, 54, 68, 84, 98] },
  { id: 'partner', label: 'API Mitra', tone: 'citrine' as const, data: [18, 24, 31, 42, 52] },
];

const BATANG_CODE_TABS = [
  {
    id: 'bar',
    label: 'Komponen Batang',
    title: 'OriasBarChart.tsx — Diagram Batang Grup & Tumpuk',
    code: `import { OriasBarChart } from '@bayuharlanpriangga/orias-ui';

export function ChannelBarCard() {
  return (
    <OriasBarChart
      mode="grouped" // atau "stacked"
      labels={['Q1', 'Q2', 'Q3', 'Q4', 'Proyeksi']}
      valueSuffix="rb"
      series={[
        { id: 'web', label: 'Aplikasi Web', tone: 'amethyst', data: [64, 78, 92, 118, 134] },
        { id: 'mobile', label: 'Mobile App', tone: 'ice', data: [42, 54, 68, 84, 98] },
        { id: 'partner', label: 'API Mitra', tone: 'citrine', data: [18, 24, 31, 42, 52] },
      ]}
    />
  );
}`,
  },
  {
    id: 'stacked',
    label: 'Mode Tumpuk',
    title: 'OriasBarChart.tsx — Komposisi Bertumpuk Per Kuartal',
    code: `import { OriasBarChart } from '@bayuharlanpriangga/orias-ui';

<OriasBarChart
  mode="stacked"
  labels={['Q1', 'Q2', 'Q3', 'Q4', 'Proyeksi']}
  valueSuffix="rb"
  series={BAR_SERIES}
  ariaLabel="Perbandingan trafik kanal per kuartal"
/>`,
  },
] as const;

export function Batang() {
  const [barMode, setBarMode] = useState<'grouped' | 'stacked'>('grouped');

  return (
    <div className="space-y-10" data-testid="charts-subpage-batang">
      <OriasPlaygroundCard
        title="01. Diagram Batang Kristal (Grup & Tumpuk)"
        description="Batang berkepala kristal dengan kilau tepi atas, animasi naik bertahap, serta sorotan kolom saat diarahkan kursor."
        testId="charts-bar-playground"
        headerAction={
          <OriasTabs<'grouped' | 'stacked'>
            ariaLabel="Mode tampilan diagram batang"
            value={barMode}
            onChange={(next) => setBarMode(next)}
            size="xs"
            tabs={[
              { id: 'grouped', label: 'Grup' },
              { id: 'stacked', label: 'Tumpuk' },
            ]}
          />
        }
      >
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
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Diagram Batang
        </h2>
        <CodeBlock tabs={BATANG_CODE_TABS} />
      </section>
    </div>
  );
}
