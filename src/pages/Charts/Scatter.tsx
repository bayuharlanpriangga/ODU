import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasScatterChart,
  OriasToggle,
  type ScatterDatum,
} from '@orias/ui';

const INITIAL_SCATTER_DATA: readonly ScatterDatum[] = [
  { id: 's1', x: 2.0, y: 54, label: 'Sampel #01', group: 'Kelas Pagi' },
  { id: 's2', x: 2.6, y: 58, label: 'Sampel #02', group: 'Kelas Pagi' },
  { id: 's3', x: 3.2, y: 63, label: 'Sampel #03', group: 'Kelas Pagi' },
  { id: 's4', x: 3.8, y: 66, label: 'Sampel #04', group: 'Kelas Pagi' },
  { id: 's5', x: 4.5, y: 71, label: 'Sampel #05', group: 'Kelas Pagi' },
  { id: 's6', x: 5.1, y: 74, label: 'Sampel #06', group: 'Kelas Pagi' },
  { id: 's7', x: 3.0, y: 57, label: 'Sampel #07', group: 'Kelas Sore' },
  { id: 's8', x: 4.1, y: 69, label: 'Sampel #08', group: 'Kelas Sore' },
  { id: 's9', x: 5.5, y: 79, label: 'Sampel #09', group: 'Kelas Sore' },
  { id: 's10', x: 6.2, y: 82, label: 'Sampel #10', group: 'Kelas Sore' },
  { id: 's11', x: 6.8, y: 88, label: 'Sampel #11', group: 'Kelas Sore' },
  { id: 's12', x: 7.4, y: 91, label: 'Sampel #12', group: 'Kelas Sore' },
  { id: 's13', x: 8.1, y: 95, label: 'Sampel #13', group: 'Kelas Sore' },
];

const SCATTER_CODE_TABS = [
  {
    id: 'scatter',
    label: 'Scatter + Regresi OLS',
    title: 'OriasScatterChart.tsx — Peta Konstelasi Regresi Linear',
    code: `import { OriasScatterChart } from '@bayuharlanpriangga/orias-ui';

export function StudyRegressionChart() {
  return (
    <OriasScatterChart
      xLabel="Jam Belajar / Minggu"
      yLabel="Skor Akhir"
      showRegression
      showConfidenceBand
      data={[
        { x: 2.0, y: 54, group: 'Kelas Pagi' },
        { x: 4.5, y: 71, group: 'Kelas Pagi' },
        { x: 6.8, y: 88, group: 'Kelas Sore' },
        { x: 8.1, y: 95, group: 'Kelas Sore' },
      ]}
    />
  );
}`,
  },
] as const;

export function Scatter() {
  const [points, setPoints] = useState<ScatterDatum[]>([...INITIAL_SCATTER_DATA]);
  const [showRegression, setShowRegression] = useState(true);
  const [showConfidenceBand, setShowConfidenceBand] = useState(true);

  const addedCount = points.length - INITIAL_SCATTER_DATA.length;

  const handleAddPoint = (pt: { x: number; y: number }) => {
    setPoints((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        x: pt.x,
        y: pt.y,
        label: `Bintang Baru #${prev.length - INITIAL_SCATTER_DATA.length + 1}`,
        group: 'Bintang Baru',
      },
    ]);
  };

  return (
    <div className="space-y-10" data-testid="charts-subpage-scatter">
      <OriasPlaygroundCard
        title="01. Scatter Plot Konstelasi & Garis Regresi OLS"
        description="Klik di mana saja pada kanvas untuk memunculkan bintang observasi baru — sinar komet regresi, pita Confidence Interval 95%, Pearson r, dan R² otomatis dihitung ulang secara live!"
        testId="charts-scatter-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#1A1429]">
              <span>Garis Tren</span>
              <OriasToggle
                checked={showRegression}
                onChange={setShowRegression}
                ariaLabel="Tampilkan garis regresi linear"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#1A1429]">
              <span>95% CI</span>
              <OriasToggle
                checked={showConfidenceBand}
                onChange={setShowConfidenceBand}
                ariaLabel="Tampilkan pita confidence interval 95 persen"
              />
            </label>
            {addedCount > 0 && (
              <OriasButton
                variant="outline"
                size="sm"
                iconId="reset"
                onClick={() => setPoints([...INITIAL_SCATTER_DATA])}
              >
                <span>Reset ({addedCount})</span>
              </OriasButton>
            )}
          </div>
        }
      >
        <div className="space-y-3">
          <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5">
            <OriasScatterChart
              data={points}
              xLabel="Jam Belajar / Minggu"
              yLabel="Skor Ujian Akhir"
              showRegression={showRegression}
              showConfidenceBand={showConfidenceBand}
              onAddPoint={handleAddPoint}
              ariaLabel="Hubungan jam belajar dengan skor ujian akhir"
              testId="demo-scatter-chart"
            />
          </div>
          <p className="text-center font-mono text-[11px] text-[#5227CC]/85">
            ✦ Tips interaktif: Klik area grafik di atas untuk menambahkan titik bintang baru &amp; lihat kemiringan regresi berubah seketika!
          </p>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Scatter Plot
        </h2>
        <CodeBlock tabs={SCATTER_CODE_TABS} />
      </section>
    </div>
  );
}
