import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasHistogramChart,
  OriasPlaygroundCard,
  OriasTabs,
  OriasToggle,
} from '@orias/ui';

type DistPreset = 'normal' | 'skewed' | 'bimodal';

const DISTRIBUTION_SAMPLES: Record<
  DistPreset,
  { label: string; unit: string; data: readonly number[] }
> = {
  normal: {
    label: 'Skor Ujian (Distribusi Normal)',
    unit: 'poin',
    data: [
      54, 58, 60, 62, 63, 65, 66, 67, 68, 68, 69, 70, 70, 71, 71, 72, 72, 72,
      73, 73, 74, 74, 74, 75, 75, 76, 76, 77, 78, 78, 79, 80, 81, 82, 83, 85,
      87, 90,
    ],
  },
  skewed: {
    label: 'Waktu Respon API (Miring Kanan)',
    unit: 'ms',
    data: [
      42, 46, 48, 50, 52, 53, 55, 56, 58, 60, 61, 63, 65, 67, 68, 71, 74, 78,
      82, 86, 92, 98, 105, 114, 126, 140, 158, 178, 205, 232,
    ],
  },
  bimodal: {
    label: 'Durasi Sesi (Bimodal Dua Puncak)',
    unit: 'mnt',
    data: [
      12, 14, 15, 16, 17, 17, 18, 19, 20, 21, 22, 24, 28, 34, 42, 46, 48, 49,
      50, 51, 52, 52, 53, 54, 55, 56, 58, 60, 63,
    ],
  },
};

const HISTOGRAM_CODE_TABS = [
  {
    id: 'basic',
    label: 'Histogram + Kurva Normal',
    title: 'OriasHistogramChart.tsx — Pilar Kristal & Kurva Lonceng Gaussian',
    code: `import { OriasHistogramChart } from '@bayuharlanpriangga/orias-ui';

export function ExamDistributionCard() {
  const scores = [54, 58, 62, 65, 68, 70, 72, 72, 74, 75, 76, 78, 81, 85, 90];

  return (
    <OriasHistogramChart
      data={scores}
      bins={8}
      tone="amethyst"
      unit="poin"
      showNormalCurve
      showStdBand
    />
  );
}`,
  },
] as const;

export function Histogram() {
  const [preset, setPreset] = useState<DistPreset>('normal');
  const [binCount, setBinCount] = useState<6 | 8 | 12>(8);
  const [showNormal, setShowNormal] = useState(true);
  const [showStdBand, setShowStdBand] = useState(true);

  const sample = DISTRIBUTION_SAMPLES[preset];

  return (
    <div className="space-y-10" data-testid="charts-subpage-histogram">
      <OriasPlaygroundCard
        title="01. Histogram Kristal & Kurva Normal Gaussian"
        description="Pilar frekuensi berkilau kristal dengan kurva lonceng komet Citrine, pita aurora ±1σ, dan telemetri Mean, Standar Deviasi, serta Skewness secara live."
        testId="charts-histogram-playground"
        headerAction={
          <OriasTabs<DistPreset>
            ariaLabel="Pilih bentuk distribusi sampel"
            value={preset}
            onChange={(next) => setPreset(next)}
            size="xs"
            tabs={[
              { id: 'normal', label: 'Normal' },
              { id: 'skewed', label: 'Miring' },
              { id: 'bimodal', label: 'Bimodal' },
            ]}
          />
        }
      >
        <div className="space-y-4">
          {/* Interactive Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#F7F9FF] border border-[#DCE6F7] px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#545A6E]">
                Jumlah Bin:
              </span>
              {([6, 8, 12] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBinCount(b)}
                  aria-pressed={binCount === b}
                  className={`px-2.5 py-1 rounded-[9px] font-mono text-[11px] font-bold border transition-all cursor-pointer ${
                    binCount === b
                      ? 'bg-[#EFEAFE] border-[#5227CC] text-[#5227CC]'
                      : 'bg-white border-[#D4DBE6] text-[#1A1429] hover:border-[#93D2FF]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 font-semibold text-[#1A1429]">
                <span>Kurva Normal</span>
                <OriasToggle
                  checked={showNormal}
                  onChange={setShowNormal}
                  ariaLabel="Tampilkan kurva normal Gaussian"
                />
              </label>
              <label className="inline-flex items-center gap-2 font-semibold text-[#1A1429]">
                <span>Pita ±1σ</span>
                <OriasToggle
                  checked={showStdBand}
                  onChange={setShowStdBand}
                  ariaLabel="Tampilkan pita standar deviasi"
                />
              </label>
            </div>
          </div>

          <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5">
            <OriasHistogramChart
              key={`${preset}-${binCount}`}
              data={sample.data}
              bins={binCount}
              tone={preset === 'normal' ? 'amethyst' : preset === 'skewed' ? 'ice' : 'citrine'}
              unit={sample.unit}
              showNormalCurve={showNormal}
              showStdBand={showStdBand}
              ariaLabel={sample.label}
              testId="demo-histogram-chart"
            />
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Histogram
        </h2>
        <CodeBlock tabs={HISTOGRAM_CODE_TABS} />
      </section>
    </div>
  );
}
