import { useMemo, useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasAstrologyChart,
  OriasAstrologyIcon,
  OriasButton,
  OriasPlaygroundCard,
  OriasScrollArea,
  buildEqualHouseCusps,
  getAstrologyIconById,
  longitudeToSignDegree,
  resolveHouseNumber,
  type OriasAstrologyPlanetId,
  type OriasBirthChartPlacement,
} from '@orias/ui';

const DEFAULT_NATAL_CHART = {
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
  ] as readonly OriasBirthChartPlacement[],
};

const NATAL_CHART_CODE_TABS = [
  {
    id: 'component',
    label: 'Komponen Natal Chart',
    title: 'NatalWheelCard.tsx — Pemakaian OriasAstrologyChart',
    code: `import { OriasAstrologyChart } from '@bayuharlanpriangga/orias-ui';

export function NatalWheelCard() {
  return (
    <OriasAstrologyChart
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

export function Natal() {
  const [showAspects, setShowAspects] = useState(true);
  const [showHouses, setShowHouses] = useState(true);
  const [selectedPlanetId, setSelectedPlanetId] = useState<OriasAstrologyPlanetId | null>(null);

  const ascendant = DEFAULT_NATAL_CHART.ascendant;
  const midheaven = DEFAULT_NATAL_CHART.midheaven;
  const placements = DEFAULT_NATAL_CHART.placements;

  const cusps = useMemo(() => buildEqualHouseCusps(ascendant), [ascendant]);

  return (
    <div className="space-y-10 pb-12" data-testid="charts-subpage-astrology-natal">
      <OriasPlaygroundCard
        title="01. Natal Chart"
        testId="charts-astrology-playground"
        padding="lg"
        toolbar={
          <div className="flex flex-wrap items-center justify-end gap-2 w-full">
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
        }
        footer={`${DEFAULT_NATAL_CHART.caption} · Ascendant selalu sejajar di sisi kiri (jam 9) berlawanan arah jarum jam.`}
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Circular OriasAstrologyChart Wheel */}
          <div className="xl:col-span-7 flex justify-center">
            <OriasAstrologyChart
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

          {/* Right: Interactive Placement List (Synced with Circular Wheel) */}
          <div className="xl:col-span-5 space-y-3">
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

            <OriasScrollArea
              surface="inset"
              edgeInset={6}
              depKey={placements.length}
              viewportClassName="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-1.5 max-h-[470px]"
            >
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
            </OriasScrollArea>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Natal Chart
        </h2>
        <CodeBlock tabs={NATAL_CHART_CODE_TABS} />
      </section>
    </div>
  );
}
