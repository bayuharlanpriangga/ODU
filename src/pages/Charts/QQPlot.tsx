import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasQQPlotChart,
  OriasTabs,
  OriasToggle,
} from '@orias/ui';

type QQSampleKind = 'normal' | 'heavy-tail' | 'skewed';

const QQ_DATASETS: Record<QQSampleKind, readonly number[]> = {
  normal: [
    41, 46, 49, 52, 54, 56, 57, 59, 60, 61, 62, 63, 64, 65, 66, 68, 70, 72,
    75, 79,
  ],
  'heavy-tail': [
    18, 25, 48, 52, 55, 57, 58, 59, 60, 60, 61, 62, 63, 64, 65, 68, 72, 94,
    106,
  ],
  skewed: [
    22, 24, 25, 27, 28, 30, 31, 33, 35, 38, 42, 46, 52, 59, 68, 79, 94, 114,
  ],
};

const QQ_CODE_TABS = [
  {
    id: 'qqplot',
    label: 'Normal Q-Q Plot',
    title: 'OriasQQPlotChart.tsx — Uji Visual Normalitas Kuantil SPSS',
    code: `import { OriasQQPlotChart } from '@bayuharlanpriangga/orias-ui';

export function NormalityDiagnosticCard() {
  const sample = [41, 46, 49, 52, 55, 57, 59, 60, 62, 64, 66, 68, 72, 75, 79];

  return (
    <OriasQQPlotChart
      data={sample}
      unit=" poin"
      showCorridor
    />
  );
}`,
  },
] as const;

export function QQPlot() {
  const [sampleKind, setSampleKind] = useState<QQSampleKind>('normal');
  const [showCorridor, setShowCorridor] = useState(true);

  return (
    <div className="space-y-10" data-testid="charts-subpage-qqplot">
      <OriasPlaygroundCard
        title="01. Normal Q-Q Plot (Diagnostik Normalitas Prisma)"
        description="Membandingkan kuantil teoritis distribusi normal (Blom, standar SPSS) melawan data observasi di atas sinar diagonal prisma — penyimpangan ekor langsung menyala menjadi bintang Citrine."
        testId="charts-qqplot-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <OriasTabs<QQSampleKind>
              ariaLabel="Pilih contoh sampel Q-Q Plot"
              value={sampleKind}
              onChange={(next) => setSampleKind(next)}
              size="xs"
              tabs={[
                { id: 'normal', label: 'Normal' },
                { id: 'heavy-tail', label: 'Ekor Berat' },
                { id: 'skewed', label: 'Miring' },
              ]}
            />
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#1A1429]">
              <span>Koridor</span>
              <OriasToggle
                checked={showCorridor}
                onChange={setShowCorridor}
                ariaLabel="Tampilkan koridor toleransi normalitas"
              />
            </label>
          </div>
        }
      >
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5">
          <OriasQQPlotChart
            data={QQ_DATASETS[sampleKind]}
            showCorridor={showCorridor}
            unit=" poin"
            ariaLabel="Normal Q-Q Plot uji normalitas sampel"
            testId="demo-qqplot-chart"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Q-Q Plot
        </h2>
        <CodeBlock tabs={QQ_CODE_TABS} />
      </section>
    </div>
  );
}
