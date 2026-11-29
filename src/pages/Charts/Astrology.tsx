import { useMemo, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAstrologyIcon,
  OriasBirthChart,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  buildEqualHouseCusps,
  getAstrologyIconById,
  longitudeToSignDegree,
  resolveHouseNumber,
  type OriasAstrologyPlanetId,
  type OriasBirthChartPlacement,
} from '@orias/ui';

type BirthChartPresetId = 'orias' | 'harmony' | 'pioneer';

interface BirthChartPreset {
  id: BirthChartPresetId;
  label: string;
  caption: string;
  ascendant: number;
  midheaven: number;
  placements: readonly OriasBirthChartPlacement[];
}

const BIRTH_CHART_PRESETS: Record<BirthChartPresetId, BirthChartPreset> = {
  orias: {
    id: 'orias',
    label: 'Natal Orias',
    caption: 'Leo Rising · Matahari Pisces · Bulan Libra',
    ascendant: 132.4, // 12°24' Leo
    midheaven: 38.2, // 8°12' Taurus
    placements: [
      { id: 'sun', longitude: 344.6 },
      { id: 'moon', longitude: 196.2 },
      { id: 'mercury', longitude: 332.8, retrograde: true },
      { id: 'venus', longitude: 14.5 },
      { id: 'mars', longitude: 112.4 },
      { id: 'jupiter', longitude: 224.8 },
      { id: 'saturn', longitude: 311.5 },
      { id: 'uranus', longitude: 48.2 },
      { id: 'neptune', longitude: 356.1 },
      { id: 'pluto', longitude: 298.4, retrograde: true },
      { id: 'north-node', longitude: 22.7 },
      { id: 'chiron', longitude: 18.2 },
      { id: 'lilith', longitude: 148.9 },
      { id: 'fortune', longitude: 280.8 },
    ],
  },
  harmony: {
    id: 'harmony',
    label: 'Harmoni Udara',
    caption: 'Libra Rising · Grand Air Trine · Venus Aquarius',
    ascendant: 188.5, // 8°30' Libra
    midheaven: 102.0, // 12°00' Cancer
    placements: [
      { id: 'sun', longitude: 74.2 },
      { id: 'moon', longitude: 194.8 },
      { id: 'mercury', longitude: 82.6 },
      { id: 'venus', longitude: 314.5 },
      { id: 'mars', longitude: 158.3 },
      { id: 'jupiter', longitude: 274.1 },
      { id: 'saturn', longitude: 16.4, retrograde: true },
      { id: 'uranus', longitude: 38.9 },
      { id: 'neptune', longitude: 352.4 },
      { id: 'pluto', longitude: 301.2 },
      { id: 'north-node', longitude: 126.5 },
      { id: 'chiron', longitude: 11.4 },
      { id: 'lilith', longitude: 236.2 },
      { id: 'fortune', longitude: 309.1 },
    ],
  },
  pioneer: {
    id: 'pioneer',
    label: 'Pionir Api',
    caption: 'Aries Rising · Matahari Leo · Mars Sagittarius',
    ascendant: 11.2, // 11°12' Aries
    midheaven: 284.5, // 14°30' Capricorn
    placements: [
      { id: 'sun', longitude: 135.8 },
      { id: 'moon', longitude: 42.4 },
      { id: 'mercury', longitude: 124.2 },
      { id: 'venus', longitude: 168.5 },
      { id: 'mars', longitude: 256.1 },
      { id: 'jupiter', longitude: 18.4 },
      { id: 'saturn', longitude: 289.2, retrograde: true },
      { id: 'uranus', longitude: 318.6 },
      { id: 'neptune', longitude: 348.5 },
      { id: 'pluto', longitude: 252.8 },
      { id: 'north-node', longitude: 68.4 },
      { id: 'chiron', longitude: 214.2 },
      { id: 'lilith', longitude: 104.5 },
      { id: 'fortune', longitude: 277.8 },
    ],
  },
};

const PRESET_TABS: readonly { id: BirthChartPresetId; label: string }[] = [
  { id: 'orias', label: 'Natal Orias' },
  { id: 'harmony', label: 'Harmoni Udara' },
  { id: 'pioneer', label: 'Pionir Api' },
];

const ASTROLOGY_CHART_CODE_TABS = [
  {
    id: 'component',
    label: 'Komponen Birth Chart',
    title: 'NatalWheelCard.tsx — Pemakaian OriasBirthChart',
    code: `import { OriasBirthChart } from '@bayuharlanpriangga/orias-ui';

export function NatalWheelCard() {
  return (
    <OriasBirthChart
      ascendant={132.4}
      midheaven={38.2}
      showAspects
      showHouses
      placements={[
        { id: 'sun', longitude: 344.6 },
        { id: 'moon', longitude: 196.2 },
        { id: 'mercury', longitude: 332.8, retrograde: true },
        { id: 'venus', longitude: 14.5 },
        { id: 'mars', longitude: 112.4 },
        { id: 'jupiter', longitude: 224.8 },
        { id: 'saturn', longitude: 311.5 },
        { id: 'north-node', longitude: 22.7 },
        { id: 'chiron', longitude: 18.2 },
        { id: 'lilith', longitude: 148.9 },
        { id: 'fortune', longitude: 280.8 },
      ]}
    />
  );
}`,
  },
  {
    id: 'utils',
    label: 'Kalkulasi Aspek & Zodiak',
    title: 'birthChartMath.ts — Konversi Derajat & Deteksi Aspek Otomatis',
    code: `import {
  computeBirthChartAspects,
  longitudeToSignDegree,
} from '@bayuharlanpriangga/orias-ui';

// Konversi bujur ekliptika (0°–360°) ke Zodiak + Derajat
const sunPos = longitudeToSignDegree(135.8);
// => { signId: 'leo', degree: 15, minutes: 48, formatted: "15°48' Leo" }

// Hitung otomatis aspek Conjunction, Sextile, Square, Trine, Opposition
const aspects = computeBirthChartAspects([
  { id: 'sun', longitude: 135.8 },
  { id: 'mars', longitude: 256.1 }, // Trine 120.3°
]);`,
  },
] as const;

const SIMULATED_BODIES: readonly OriasAstrologyPlanetId[] = [
  'sun',
  'moon',
  'mercury',
  'venus',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
  'north-node',
  'chiron',
  'lilith',
  'fortune',
] as const;

export function Astrology() {
  const [presetId, setPresetId] = useState<BirthChartPresetId>('orias');
  const [customChart, setCustomChart] = useState<{
    ascendant: number;
    midheaven: number;
    placements: OriasBirthChartPlacement[];
  } | null>(null);
  const [showAspects, setShowAspects] = useState(true);
  const [showHouses, setShowHouses] = useState(true);
  const [selectedPlanetId, setSelectedPlanetId] = useState<OriasAstrologyPlanetId | null>('sun');

  const activePreset = BIRTH_CHART_PRESETS[presetId];
  const ascendant = customChart ? customChart.ascendant : activePreset.ascendant;
  const midheaven = customChart ? customChart.midheaven : activePreset.midheaven;
  const placements = customChart ? customChart.placements : activePreset.placements;

  const cusps = useMemo(() => buildEqualHouseCusps(ascendant), [ascendant]);

  const handleSelectPreset = (next: BirthChartPresetId) => {
    setPresetId(next);
    setCustomChart(null);
    setSelectedPlanetId('sun');
  };

  const handleRandomizeChart = () => {
    const nextAsc = Math.round(Math.random() * 3600) / 10;
    const nextMc = (nextAsc + 255 + Math.random() * 30) % 360;
    const nextPlacements: OriasBirthChartPlacement[] = SIMULATED_BODIES.map((id) => ({
      id,
      longitude: Math.round(Math.random() * 3600) / 10,
      retrograde:
        id !== 'sun' && id !== 'moon' && id !== 'fortune' && Math.random() < 0.18,
    }));
    setCustomChart({
      ascendant: nextAsc,
      midheaven: Math.round(nextMc * 10) / 10,
      placements: nextPlacements,
    });
    setSelectedPlanetId('sun');
  };

  return (
    <div className="space-y-10 pb-12" data-testid="charts-subpage-astrology">
      <OriasPlaygroundCard
        eyebrow="BIRTH CHART ASTROLOGI · 12 ZODIAK · 12 RUMAH · JARING ASPEK"
        title="01. Diagram Birth Chart Bulat Interaktif"
        description="Simulasi peta kelahiran astrologi bergaya kristal Orias menggunakan ikon Planet, North Node, Chiron, Lilith, Fortune, dan 12 Tanda Zodiak berwarna elemen. Klik planet di lingkaran atau di daftar kanan untuk menyorot aspeknya."
        testId="charts-astrology-playground"
        padding="lg"
        headerAction={
          <OriasButton
            variant="citrine"
            size="sm"
            iconId="spark-magic"
            data-testid="astrology-randomize-btn"
            onClick={handleRandomizeChart}
          >
            <span>Acak Simulasi</span>
          </OriasButton>
        }
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-3 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold text-[#545A6E]">
                Preset:
              </span>
              <OriasTabs<BirthChartPresetId>
                ariaLabel="Pilih preset simulasi birth chart"
                value={presetId}
                onChange={handleSelectPreset}
                size="xs"
                tabs={PRESET_TABS}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <OriasButton
                variant={showAspects ? 'ice' : 'outline'}
                size="sm"
                onClick={() => setShowAspects((prev) => !prev)}
              >
                <span>{showAspects ? 'Aspek: Aktif' : 'Aspek: Sembunyi'}</span>
              </OriasButton>
              <OriasButton
                variant={showHouses ? 'ice' : 'outline'}
                size="sm"
                onClick={() => setShowHouses((prev) => !prev)}
              >
                <span>{showHouses ? '12 Rumah: Aktif' : '12 Rumah: Sembunyi'}</span>
              </OriasButton>
            </div>
          </div>
        }
        footer={
          customChart
            ? 'Mode simulasi acak aktif — klik preset di atas kapan saja untuk kembali ke peta contoh.'
            : `${activePreset.caption} · Ascendant selalu sejajar di sisi kiri (jam 9) berlawanan arah jarum jam.`
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Circular OriasBirthChart Wheel */}
          <div className="xl:col-span-7 rounded-[18px] bg-white border border-[#D4DBE6] p-4 sm:p-6 shadow-[0_10px_28px_-18px_rgba(82,39,204,0.2)] flex justify-center">
            <OriasBirthChart
              placements={placements}
              ascendant={ascendant}
              midheaven={midheaven}
              showAspects={showAspects}
              showHouses={showHouses}
              selectedPlanetId={selectedPlanetId}
              onSelectPlanet={(pl) => setSelectedPlanetId(pl ? pl.id : null)}
              size={460}
              testId="demo-birth-chart"
              className="w-full"
            />
          </div>

          {/* Right: Interactive Placement List (Synced with Circular Wheel!) */}
          <div className="xl:col-span-5 rounded-[18px] bg-white border border-[#D4DBE6] p-4 sm:p-5 shadow-[0_10px_28px_-18px_rgba(82,39,204,0.16)] space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E8EEF7]">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                  PENEMPATAN PLANET &amp; TITIK
                </p>
                <p className="text-xs font-bold text-[#1A1429] mt-0.5">
                  {placements.length} Posisi Ekliptika
                </p>
              </div>
              {selectedPlanetId && (
                <button
                  type="button"
                  onClick={() => setSelectedPlanetId(null)}
                  className="font-mono text-[11px] font-semibold text-[#5227CC] hover:underline cursor-pointer"
                >
                  Reset pilihan
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-1.5 max-h-[470px] overflow-y-auto pr-1">
              {placements.map((pl) => {
                const planetMeta = getAstrologyIconById(pl.id);
                if (!planetMeta) return null;
                const signPos = longitudeToSignDegree(pl.longitude);
                const house = pl.house ?? resolveHouseNumber(pl.longitude, cusps);
                const isSelected = selectedPlanetId === pl.id;

                return (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() =>
                      setSelectedPlanetId((prev) => (prev === pl.id ? null : pl.id))
                    }
                    className={`w-full px-3 py-2 rounded-[12px] border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F5F1FF] border-[#7C5AF0] shadow-[0_2px_8px_rgba(82,39,204,0.14)]'
                        : 'bg-[#FAFBFD] border-[#E4EAF4] hover:border-[#93D2FF] hover:bg-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <OriasAstrologyIcon
                        id={pl.id}
                        size={19}
                        active={isSelected}
                        showSpark={false}
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-[#1A1429] truncate">
                          {planetMeta.label}
                          {pl.retrograde && (
                            <span className="ml-1 font-mono text-[10px] text-[#B43414]">Rx</span>
                          )}
                        </span>
                        <span className="block font-mono text-[10px] text-[#545A6E] truncate">
                          Rumah {house}
                        </span>
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 shrink-0 font-mono text-[11px] font-semibold text-[#1A1429]">
                      <OriasAstrologyIcon
                        id={signPos.signId}
                        size={17}
                        active={isSelected}
                        showSpark={false}
                      />
                      <span>{signPos.formatted}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          02. Spesifikasi Kode Birth Chart Astrologi
        </h2>
        <CodeBlock tabs={ASTROLOGY_CHART_CODE_TABS} />
      </section>
    </div>
  );
}
