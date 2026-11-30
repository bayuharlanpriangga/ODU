import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasRangeSlider,
  OriasSlider,
  type OriasSliderSize,
  type OriasSliderTone,
} from '@orias/ui';

const DURATION_MARKS = [
  { value: 1, label: '1d' },
  { value: 5, label: '5d' },
  { value: 10, label: '10d' },
  { value: 15, label: '15d' },
] as const;

const POWER_MARKS = [
  { value: 0, label: '0%' },
  { value: 25, label: '25%' },
  { value: 50, label: '50%' },
  { value: 75, label: '75%' },
  { value: 100, label: 'Max ✦' },
] as const;

const CODE_TABS = [
  {
    id: 'single-slider',
    label: 'OriasSlider (Tunggal)',
    title: 'OriasSlider — Penggeser Nilai Bintang Kristal dengan Milestone',
    code: `import { useState } from 'react';
import { OriasSlider } from '@bayuharlanpriangga/orias-ui';

export function EnergySliderDemo() {
  const [power, setPower] = useState(65);

  return (
    <OriasSlider
      label="Intensitas Cahaya Kristal"
      value={power}
      min={0}
      max={100}
      step={5}
      tone="prism"
      showTooltip="auto"
      marks={[
        { value: 0, label: '0%' },
        { value: 50, label: '50%' },
        { value: 100, label: 'Max ✦' },
      ]}
      formatValue={(v) => \`\${v}%\`}
      onChange={setPower}
    />
  );
}`,
  },
  {
    id: 'range-slider',
    label: 'OriasRangeSlider (Rentang)',
    title: 'OriasRangeSlider — Dual-Thumb Filter Harga & Rentang Nilai',
    code: `import { useState } from 'react';
import { OriasRangeSlider } from '@bayuharlanpriangga/orias-ui';

export function BudgetFilterDemo() {
  const [budget, setBudget] = useState<[number, number]>([150, 650]);

  return (
    <OriasRangeSlider
      label="Rentang Harga Produk"
      value={budget}
      min={50}
      max={1000}
      step={25}
      minGap={100}
      tone="royal"
      showMinMax
      formatValue={(v) => \`Rp \${v}rb\`}
      onChange={setBudget}
    />
  );
}`,
  },
] as const;

export function RangeSlider() {
  const [tone, setTone] = useState<OriasSliderTone>('prism');
  const [size, setSize] = useState<OriasSliderSize>('md');
  const [tooltipMode, setTooltipMode] = useState<'auto' | 'always' | 'never'>('auto');
  const [energy, setEnergy] = useState(65);
  const [duration, setDuration] = useState(6);
  const [priceRange, setPriceRange] = useState<[number, number]>([200, 725]);
  const [focusRange, setFocusRange] = useState<[number, number]>([25, 50]);

  return (
    <div className="space-y-10" data-testid="bars-subpage-range-slider">
      {/* 01. Interactive Magical Single Slider Playground */}
      <OriasPlaygroundCard
        title="01. OriasSlider (Penggeser Bintang Kristal)"
        description="Thumb bintang 4-sudut berputar mengikuti pergeseran nilai, rel gradien prisma berkilau dengan shimmer gelombang cahaya, ledakan partikel saat menyentuh milestone, dan gelembung nilai melayang!"
        testId="bars-range-slider-playground"
      >
        <div className="space-y-6">
          {/* Tone, Size & Tooltip Controls */}
          <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-[#E9ECF2]">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                Tone:
              </span>
              {(['prism', 'royal', 'ice', 'citrine'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                    tone === t
                      ? 'bg-[#5227CC] text-white shadow-xs'
                      : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                Ukuran:
              </span>
              {(['sm', 'md', 'lg'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase transition-all cursor-pointer ${
                    size === s
                      ? 'bg-[#49A6F2] text-white shadow-xs'
                      : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E]">
                Gelembung:
              </span>
              {(['auto', 'always', 'never'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTooltipMode(mode)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                    tooltipMode === mode
                      ? 'bg-[#FFD426] text-[#1A1429] shadow-xs'
                      : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
            <div className="rounded-[20px] border border-[#DCE6F7] bg-white/90 p-5">
              <OriasSlider
                label="Intensitas Energi Kristal"
                description="Geser atau klik titik berlian milestone untuk melompat cepat."
                value={energy}
                min={0}
                max={100}
                step={5}
                tone={tone}
                size={size}
                showTooltip={tooltipMode}
                marks={POWER_MARKS}
                formatValue={(v) => `${v}%`}
                onChange={setEnergy}
                testId="demo-slider-energy"
              />
            </div>

            <div className="rounded-[20px] border border-[#DCE6F7] bg-white/90 p-5">
              <OriasSlider
                label="Durasi Putaran Gacha / Timer"
                description="Mendukung step desimal (0.5 detik) dan label batas min/maks."
                value={duration}
                min={1}
                max={15}
                step={0.5}
                tone={tone}
                size={size}
                showTooltip={tooltipMode}
                showMinMax
                marks={DURATION_MARKS}
                formatValue={(v) => `${v}d`}
                onChange={setDuration}
                testId="demo-slider-duration"
              />
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Dual-Thumb Range Slider Showcase */}
      <OriasPlaygroundCard
        title="02. OriasRangeSlider (Dual-Thumb Rentang Nilai)"
        description="Dua thumb bintang kristal dengan jarak minimum (minGap) otomatis, cocok untuk filter harga e-commerce, rentang skor statistik, atau jendela waktu fokus."
        testId="bars-dual-range-slider-playground"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
          <div className="rounded-[20px] border border-[#DCE6F7] bg-white/90 p-5">
            <OriasRangeSlider
              label="Filter Harga Katalog"
              description="Jarak minimum antar batas diatur Rp 100rb."
              value={priceRange}
              min={50}
              max={1000}
              step={25}
              minGap={100}
              tone="prism"
              showMinMax
              formatValue={(v) => `Rp ${v}rb`}
              onChange={setPriceRange}
              testId="demo-range-slider-price"
            />
          </div>

          <div className="rounded-[20px] border border-[#DCE6F7] bg-white/90 p-5">
            <OriasRangeSlider
              label="Target Menit Fokus Harian"
              description="Rentang sesi Pomodoro yang direkomendasikan."
              value={focusRange}
              min={10}
              max={90}
              step={5}
              minGap={10}
              tone="ice"
              showMinMax
              showTooltip="always"
              formatValue={(v) => `${v} mnt`}
              onChange={setFocusRange}
              testId="demo-range-slider-focus"
            />
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Range Slider
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
